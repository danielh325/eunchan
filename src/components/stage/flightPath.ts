/** Geometry of the photo flight, in units of the slot's height. Pure, so it can be tested. */
export const GAP = 0.8; // depth between two photos
export const AHEAD = 7; // photos visible in the distance
export const BEHIND = 1; // photos still leaving past the camera
const AREA = 0.36; // every photo gets the same area, whatever its shape
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Width and height for a photo's own proportions inside a room of the given aspect. */
export function photoSize(aspect: number, room: number): [number, number] {
  const width = Math.sqrt(AREA * aspect), height = width / aspect;
  const fit = Math.min(1, (room * 0.84) / width, 0.64 / height);
  return [width * fit, height * fit];
}

/** Scroll position (0..1) to photo position. Each photo dwells in front before the next one arrives. */
export function photoAt(progress: number, count: number) {
  const linear = clamp(progress, 0, 1) * (count - 1), whole = Math.floor(linear), part = linear - whole;
  return whole + part - (Math.sin(part * Math.PI * 2) / (Math.PI * 2)) * 0.85;
}

/** Where a photo hangs when it is `ahead` photos in front of the reader (negative: already passed). */
export function photoPose(index: number, ahead: number, room: number) {
  const side = index % 2 ? 1 : -1, away = smooth(Math.min(1, Math.abs(ahead)));
  const reach = Math.min(0.62, room * 0.36);
  return {
    x: side * reach * away * (ahead < 0 ? 1.15 : 1),
    y: 0.05 + Math.sin(index * 2.4) * 0.13 * away,
    z: -ahead * GAP,
    turn: -side * 0.42 * away,
    alpha: ahead < 0 ? 1 - smooth(clamp((-ahead - 0.3) / 0.45, 0, 1)) : 1 - smooth(clamp((ahead - 2) / (AHEAD - 2), 0, 1)),
  };
}
