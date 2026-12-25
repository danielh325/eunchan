import type { Shape } from "./speckle";

/** Fit once at load time, never in the particle render loop. */
export function fitRadiograph(shape: Shape): Shape {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < shape.pos.length; i++) {
    const axis = i % 3;
    min[axis] = Math.min(min[axis], shape.pos[i]);
    max[axis] = Math.max(max[axis], shape.pos[i]);
  }
  const center = min.map((v, axis) => (v + max[axis]) / 2);
  const scale = 3.6 / Math.max(max[0] - min[0], max[1] - min[1], 0.001);
  const pos = shape.pos.map((v, i) => (v - center[i % 3]) * scale * (i % 3 === 2 ? 0.025 : 1));
  return { ...shape, pos };
}

/** Phones and upright tablets put the object above the text. Keep in step with the "stacked" media query in index.css. */
export const STACKED = "(max-width: 768px), (max-width: 1100px) and (orientation: portrait)";
export const isStacked = (width: number, height: number) => width <= 768 || (width <= 1100 && height > width);

/** The clear band above the text card in the stacked layout, in pixels. It ends just above --object-zone in index.css. */
export function objectZone(width: number, height: number) {
  const top = 72;
  return { top, bottom: Math.max(top + 80, height * (width >= 600 ? 0.5 : 0.44)) };
}

/** The radiograph stays within a six-percent inset of the available canvas. */
export function radiographLayout(width: number, height: number) {
  const stacked = isStacked(width, height);
  const left = stacked ? 0 : width * 0.44;
  const right = width - (stacked ? 0 : 36);
  const { top, bottom } = stacked ? objectZone(width, height) : { top: 112, bottom: height - 24 };
  const worldPerPixel = (12 * Math.tan(Math.PI / 8)) / height;
  const scale = Math.min((right - left) * 0.88, (bottom - top) * 0.88) * worldPerPixel / 3.7;
  return {
    scale,
    x: ((left + right) / 2 - width / 2) * worldPerPixel,
    y: (height / 2 - (top + bottom) / 2) * worldPerPixel,
  };
}