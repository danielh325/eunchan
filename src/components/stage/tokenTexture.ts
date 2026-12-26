import * as THREE from "three";
import { avifSizes } from "@/data/avif";
import { imageDimensions } from "@/data/imageDimensions";

const SEAL_PX = 768;
const LOGO_SHARE = 0.68; // of the face, so a wide mark clears the round rim

function painted(width: number, height: number, paint: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const g = canvas.getContext("2d");
  if (g) paint(g);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

/** Choose the smallest published size that still looks sharp on a card. */
function smallSource(src: string) {
  const candidates = imageDimensions[src]?.srcSet?.split(",").map((entry) => entry.trim().split(/\s+/)) ?? [];
  return candidates.find(([, width]) => parseInt(width) >= 480)?.[0] ?? src;
}

/** Fill a face of the given aspect without stretching, keeping the top of tall screenshots. */
function cover(texture: THREE.Texture, aspect: number) {
  const image = texture.image as { width: number; height: number };
  const ratio = image.width / image.height / aspect;
  texture.repeat.set(ratio > 1 ? 1 / ratio : 1, ratio > 1 ? 1 : ratio);
  texture.offset.set((1 - texture.repeat.x) / 2, ratio > 1 ? 0 : (1 - texture.repeat.y) * 0.8);
}

/** A logo struck on a round face. Marks with their own background fill it; cut-outs sit on cream. */
export function loadSeal(src: string, ready: (texture: THREE.Texture) => void) {
  const image = new Image();
  image.onload = () => ready(painted(SEAL_PX, SEAL_PX, (g) => {
    g.drawImage(image, 0, 0, SEAL_PX, SEAL_PX);
    if (g.getImageData(1, 1, 1, 1).data[3] === 255) return;
    const size = SEAL_PX * LOGO_SHARE, edge = (SEAL_PX - size) / 2;
    g.fillStyle = "#fbf8f1"; g.fillRect(0, 0, SEAL_PX, SEAL_PX);
    g.drawImage(image, edge, edge, size, size);
  }));
  image.src = src;
}

/** Unpacked away from the page's own thread, so a picture arriving never interrupts a scroll. */
const unpacked = async (src: string) => createImageBitmap(await (await fetch(src)).blob());

/** Load a photo and hand it over when ready. A missing file leaves the plain face. */
export function loadPhoto(src: string, aspect: number, width: number, ready: (texture: THREE.Texture) => void) {
  const webp = smallSource(src), sizes = avifSizes(src);
  const avif = (sizes.find(([, size]) => size >= width) ?? sizes[sizes.length - 1])?.[0];
  // Painted onto a solid card first: some photos are cut-outs with transparent edges.
  const paint = (photo: ImageBitmap) => {
    const texture = painted(photo.width, photo.height, (g) => {
      g.fillStyle = "#0d2529"; g.fillRect(0, 0, photo.width, photo.height); g.drawImage(photo, 0, 0);
    });
    photo.close();
    cover(texture, aspect);
    ready(texture);
  };
  unpacked(avif ?? webp).catch(() => unpacked(webp)).then(paint, () => undefined);
}
