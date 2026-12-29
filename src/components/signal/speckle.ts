import { fitRadiograph } from "./framing";
/** Binary point-cloud atlas. Never resize, color-correct, or display this PNG. */
export type Shape = { pos: Float32Array; col: Float32Array; lum: Float32Array };
export type ParticlePalette = { base: number[]; light: number[]; highlight: number[]; emphasis: number[] };
export const SCAN_CHAPTERS = [2, 4, 6, 3] as const;
export const SCAN_POINTS = 12000;
export const PHONE_POINTS = 5000; // speckle-shapes-phone.webp holds the first 5,000 points of each shape
export const SCAN_SCALE = 2.1;

let palette: ParticlePalette | undefined;
export function particlePalette(): ParticlePalette {
  if (palette) return palette;
  const css = getComputedStyle(document.documentElement);
  const read = (token: string) => css.getPropertyValue(token).trim().split(/\s+/).map((v) => Number(v) / 255);
  palette = {
    base: read("--particle-signal"), light: read("--particle-light"),
    highlight: read("--particle-highlight"), emphasis: read("--particle-emphasis"),
  };
  return palette;
}

/** Pure RGBA decoder: first N shuffled points are a uniform subsample. */
export function decodeSpeckle(data: Uint8ClampedArray, count: number, colors: ParticlePalette): Shape[] {
  const points = data.length / 32; // 4 shapes, a position and a luminance pixel per point, 4 bytes each
  if ((points !== SCAN_POINTS && points !== PHONE_POINTS) || count < 1 || count > points || !Number.isInteger(count)) {
    throw new Error("Invalid packed point cloud dimensions or count");
  }
  return SCAN_CHAPTERS.map((_, s) => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const lum = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const pixel = (s * points + i) * 4;
      const luminance = data[((4 + s) * points + i) * 4] / 255;
      lum[i] = luminance;
      for (let axis = 0; axis < 3; axis++) {
        pos[i * 3 + axis] = (data[pixel + axis] / 127.5 - 1) * SCAN_SCALE;
        const tint = colors.base[axis] + (colors.light[axis] - colors.base[axis]) * luminance;
        col[i * 3 + axis] = tint * (0.08 + 0.92 * luminance);
      }
    }
    return { pos, col, lum };
  });
}

const atlases: Record<number, Promise<Shape[] | null>> = {};
export async function loadSpeckleShapes(count: number): Promise<Shape[] | null> {
  const points = count <= PHONE_POINTS ? PHONE_POINTS : SCAN_POINTS;
  const rows = points / 25;
  atlases[points] ??= (async () => {
    let bitmap: ImageBitmap | undefined;
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}speckle-shapes${points === PHONE_POINTS ? "-phone" : ""}.webp`);
      if (!response.ok) throw new Error("Point cloud unavailable");
      bitmap = await createImageBitmap(await response.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
      if (bitmap.width !== 200 || bitmap.height !== rows) throw new Error("Invalid point cloud dimensions");
      const canvas = document.createElement("canvas");
      canvas.width = 200; canvas.height = rows;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Point cloud decoder unavailable");
      ctx.drawImage(bitmap, 0, 0);
      return decodeSpeckle(ctx.getImageData(0, 0, 200, rows).data, points, particlePalette());
    } catch {
      return null; // Keep the immediately available procedural targets.
    } finally {
      bitmap?.close();
    }
  })();
  const scans = await atlases[points];
  if (!scans) return null;
  return scans.map((shape, i) => {
    const sampled = { pos: shape.pos.slice(0, count * 3), col: shape.col.slice(0, count * 3), lum: shape.lum.slice(0, count) };
    return SCAN_CHAPTERS[i] === 4 ? fitRadiograph(sampled) : sampled;
  });
}