/** Target point clouds for each chapter. Each builder returns N points fit to radius ≈ 2.2. */
import { site, storyCities as CITIES, mutationLabels as MUTATIONS } from "@/data/content";
import { fitRadiograph } from "./framing";
import { particlePalette, type Shape } from "./speckle";
export { CITIES };
export type { Shape } from "./speckle";
export type Anchor = { chapter: number; pos: [number, number, number]; text: string; tone: "amber" | "blue" | "signal"; align?: "left" };

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const gauss = (r: R) => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());

function make(n: number) {
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const lum = new Float32Array(n);
  const colors = particlePalette();
  const put = (i: number, x: number, y: number, z: number, c = colors.base, b = 1) => {
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    lum[i] = Math.min(1, Math.max(0, b));
    for (let axis = 0; axis < 3; axis++) {
      const tint = c === colors.base ? c[axis] + (colors.light[axis] - c[axis]) * lum[i] : c[axis];
      col[i * 3 + axis] = tint * b;
    }
  };
  return { pos, col, lum, put };
}

export function noiseShape(n: number, seed = 1): Shape {
  const r = mulberry32(seed); const { pos, col, lum, put } = make(n);
  // A diffuse volume with denser, curling filaments, also used by the closing.
  const colors = particlePalette();
  for (let i = 0; i < n; i++) {
    if (r() < 0.46) {
      put(i, gauss(r), gauss(r), gauss(r), undefined, 0.3 + r() * 0.55);
      continue;
    }
    const a = r() * Math.PI * 2;
    const strand = Math.floor(r() * 4) * Math.PI / 2;
    const phase = 2 * a + strand + gauss(r) * 0.24;
    const radius = 1.22 + 0.48 * Math.cos(phase) + gauss(r) * 0.09;
    const x = radius * Math.cos(a), y = radius * Math.sin(a);
    const z = 0.76 * Math.sin(phase) + gauss(r) * 0.11;
    put(i, x, 0.68 * y + 0.73 * z, 0.73 * y - 0.68 * z,
      strand === 0 && r() < 0.46 ? colors.highlight : colors.base, 0.45 + r() * 0.55);
  }
  return { pos, col, lum };
}

// ── 1 · globe ────────────────────────────────────────────────
export const GLOBE_R = 1.9;
const ll = (lat: number, lon: number, R = GLOBE_R): [number, number, number] => {
  const a = (lat * Math.PI) / 180, o = (lon * Math.PI) / 180;
  return [R * Math.cos(a) * Math.cos(o), R * Math.sin(a), -R * Math.cos(a) * Math.sin(o)];
};
export function globeShape(n: number): Shape {
  const r = mulberry32(2); const { pos, col, lum, put } = make(n);
  const nLines = Math.floor(n * 0.55), nFill = Math.floor(n * 0.15), nArcs = Math.floor(n * 0.2);
  let i = 0;
  for (; i < nLines; i++) {
    let p: [number, number, number];
    if (r() < 0.5) p = ll([-60, -40, -20, 0, 20, 40, 60][Math.floor(r() * 7)], r() * 360);
    else p = ll(Math.asin(r() * 2 - 1) * (180 / Math.PI), Math.floor(r() * 12) * 30);
    put(i, p[0], p[1], p[2], undefined, 0.6);
  }
  for (let j = 0; j < nFill; j++, i++) {
    const y = 1 - (2 * (j + 0.5)) / nFill, rad = Math.sqrt(1 - y * y), th = j * 2.39996;
    put(i, GLOBE_R * rad * Math.cos(th), GLOBE_R * y, GLOBE_R * rad * Math.sin(th), undefined, 0.3);
  }
  const vecs = CITIES.map(([, la, lo]) => ll(la, lo, 1));
  for (let j = 0; j < nArcs; j++, i++) {
    const seg = j % (vecs.length - 1), s = r();
    const a = vecs[seg], b = vecs[seg + 1];
    const dot = Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), om = Math.acos(dot);
    const wa = Math.sin((1 - s) * om) / Math.sin(om), wb = Math.sin(s * om) / Math.sin(om);
    const lift = GLOBE_R * (1 + 0.22 * Math.sin(Math.PI * s));
    put(i, (a[0] * wa + b[0] * wb) * lift, (a[1] * wa + b[1] * wb) * lift, (a[2] * wa + b[2] * wb) * lift, undefined, 1.15);
  }
  for (let j = 0; i < n; i++, j++) {
    const c = vecs[j % vecs.length];
    put(i, c[0] * GLOBE_R * 1.01 + gauss(r) * 0.045, c[1] * GLOBE_R * 1.01 + gauss(r) * 0.045, c[2] * GLOBE_R * 1.01 + gauss(r) * 0.045, particlePalette().highlight, 1.6);
  }
  return { pos, col, lum };
}

// ── 2 · prosthetic hand ─────────────────────────────────────
type Seg = [number[], number[]];
function handSegments(): Seg[] {
  const segs: Seg[] = [];
  const fingers: [number, number[]][] = [[-0.6, [0.42, 0.3, 0.24]], [-0.2, [0.55, 0.36, 0.27]], [0.2, [0.58, 0.38, 0.28]], [0.6, [0.5, 0.33, 0.25]]];
  for (const [x0, lens] of fingers) {
    let p = [x0, 0.15, 0], ang = 0;
    for (const L of lens) {
      ang += 0.18;
      const q = [p[0] + x0 * 0.04, p[1] + L * Math.cos(ang), p[2] + L * Math.sin(ang)];
      segs.push([p, q]); p = q;
    }
  }
  let p = [0.82, -0.9, 0.05];
  for (const [L, a] of [[0.45, 0.75], [0.36, 0.5]] as const) {
    const q = [p[0] + L * Math.sin(a), p[1] + L * Math.cos(a), p[2] + 0.08];
    segs.push([p, q]); p = q;
  }
  return segs;
}
export function handShape(n: number): Shape {
  const r = mulberry32(3); const { pos, col, lum, put } = make(n);
  const nPalm = Math.floor(n * 0.36), segs = handSegments(), rad = 0.12;
  const lens = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
  const total = lens.reduce((x, y) => x + y, 0);
  for (let i = 0; i < n; i++) {
    let x: number, y: number, z: number;
    if (i < nPalm) {
      x = r() * 1.6 - 0.8; y = r() * 1.65 - 1.55; z = r() * 0.44 - 0.22;
      const face = r();
      if (face < 0.6) z = r() < 0.5 ? -0.22 : 0.22;
      else if (face < 0.8) x = r() < 0.5 ? -0.8 : 0.8;
      else y = r() < 0.5 ? -1.55 : 0.1;
    } else {
      let pick = r() * total, s = 0;
      while (pick > lens[s] && s < segs.length - 1) pick -= lens[s++];
      const [a, b] = segs[s], t = r();
      const u = [gauss(r), gauss(r), gauss(r)], m = Math.hypot(u[0], u[1], u[2]) || 1;
      const rr = (s % 3 === 0 && s < 12 ? 1.1 : 1) * rad;
      x = a[0] + (b[0] - a[0]) * t + (u[0] / m) * rr;
      y = a[1] + (b[1] - a[1]) * t + (u[1] / m) * rr;
      z = a[2] + (b[2] - a[2]) * t + (u[2] / m) * rr;
    }
    put(i, x * 1.15, (y + 0.25) * 1.15, z * 1.15, undefined, 0.95);
  }
  return { pos, col, lum };
}

// ── 3 · chest X-ray ─────────────────────────────────────────
export function xrayShape(n: number): Shape {
  const r = mulberry32(4); const { pos, col, lum, put } = make(n);
  const zj = () => gauss(r) * 0.05;
  const cut = [0.38, 0.66, 0.8, 0.88];
  for (let i = 0; i < n; i++) {
    const q = i / n;
    if (q < cut[0]) {
      const s = r() < 0.5 ? -1 : 1;
      let x = 0, y = 0;
      for (;;) { x = r() * 2 - 1; y = r() * 2 - 1; if (x * x + y * y < 1) break; }
      put(i, s * (0.78 + x * 0.52 + (y < 0 ? x * 0.08 : 0)), 0.12 + y * 1.05, zj(), undefined, 0.4);
    } else if (q < cut[1]) {
      const s = r() < 0.5 ? -1 : 1, rib = Math.floor(r() * 10), t = r();
      const y0 = 1.3 - rib * 0.27;
      put(i, s * (0.1 + 1.3 * Math.sin(t * Math.PI * 0.85)), y0 - 0.38 * t * t + 0.12 * Math.sin(t * Math.PI), zj(), undefined, 0.85);
    } else if (q < cut[2]) {
      const y = r() * 3.6 - 1.95;
      put(i, (r() - 0.5) * (0.14 + 0.06 * Math.abs(Math.sin(y * 9))), y, zj(), undefined, 1.1);
    } else if (q < cut[3]) {
      put(i, 0.78 + gauss(r) * 0.09, 0.72 + gauss(r) * 0.09, zj(), undefined, 1.5);
    } else {
      const x0 = 0.45, x1 = 1.12, y0 = 0.4, y1 = 1.06, per = 2 * (x1 - x0 + y1 - y0);
      let d = r() * per, x: number, y: number;
      if (d < x1 - x0) { x = x0 + d; y = y0; } else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y0 + d; }
      else if ((d -= y1 - y0) < x1 - x0) { x = x1 - d; y = y1; } else { d -= x1 - x0; x = x0; y = y1 - d; }
      put(i, x, y, 0.02, particlePalette().highlight, 1.4);
    }
  }
  return { pos, col, lum };
}

// ── 4 · DNA helix ───────────────────────────────────────────
export const helixAt = (y: number, strand: number): [number, number, number] => {
  const th = ((y + 2) / 4) * 2.5 * Math.PI * 2 + strand * Math.PI;
  return [0.85 * Math.cos(th), y, 0.85 * Math.sin(th)];
};
export function helixShape(n: number): Shape {
  const r = mulberry32(5); const { pos, col, lum, put } = make(n);
  for (let i = 0; i < n; i++) {
    const q = i / n;
    if (q < 0.6) {
      const p = helixAt(r() * 4 - 2, r() < 0.5 ? 0 : 1);
      put(i, p[0] + gauss(r) * 0.035, p[1] + gauss(r) * 0.035, p[2] + gauss(r) * 0.035, undefined, 0.9);
    } else if (q < 0.9) {
      const y = -2 + Math.floor(r() * 26) * 0.16, a = helixAt(y, 0), b = helixAt(y, 1), t = r();
      put(i, a[0] + (b[0] - a[0]) * t, y, a[2] + (b[2] - a[2]) * t, undefined, 0.45);
    } else {
      const [, y, s] = MUTATIONS[i % 3], p = helixAt(y, s);
      put(i, p[0] + gauss(r) * 0.06, p[1] + gauss(r) * 0.06, p[2] + gauss(r) * 0.06, particlePalette().emphasis, 1.6);
    }
  }
  return { pos, col, lum };
}

// ── 5 · CT slice stack ──────────────────────────────────────
const CT_TILT = 0.42;
const tilt = (x: number, y: number, z: number): [number, number, number] =>
  [x, y * Math.cos(CT_TILT) - z * Math.sin(CT_TILT), y * Math.sin(CT_TILT) + z * Math.cos(CT_TILT)];
export function ctShape(n: number): Shape {
  const r = mulberry32(6); const { pos, col, lum, put } = make(n);
  for (let i = 0; i < n; i++) {
    const s = i % 6, y = -1.5 + s * 0.6, kind = r(), a = r() * Math.PI * 2;
    let x: number, z: number, b: number;
    if (kind < 0.3) { x = 1.4 * Math.cos(a); z = 1.0 * Math.sin(a); b = 1; }
    else if (kind < 0.8) { const d = Math.sqrt(r()); x = 1.35 * d * Math.cos(a); z = 0.95 * d * Math.sin(a); b = 0.3; }
    else { const o = r() < 0.5 ? -0.55 : 0.55; x = o + gauss(r) * 0.18; z = gauss(r) * 0.25; b = 1.2; }
    const p = tilt(x, y, z);
    put(i, p[0], p[1], p[2], s === 3 ? particlePalette().emphasis : undefined, b);
  }
  return { pos, col, lum };
}

// ── 6 · name ────────────────────────────────────────────────
export function nameFont() {
  const face = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim();
  return `900 168px ${face || "sans-serif"}`;
}

export function nameShape(n: number): Shape {
  const r = mulberry32(7); const { pos, col, lum, put } = make(n);
  const W = 1024, H = 360;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  if (!g) return noiseShape(n, 7);
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = nameFont();
  site.name.toUpperCase().split(" ").forEach((line, index) => {
    g.fillText(line, W / 2, 100 + index * 165, W - 20);
  });
  const data = g.getImageData(0, 0, W, H).data, pts: number[] = [];
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
  const m = pts.length / 2, scale = 4.4 / W;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(r() * m) * 2;
    put(i, (pts[j] - W / 2 + r() * 2) * scale, -(pts[j + 1] - H / 2 + r() * 2) * scale, gauss(r) * 0.04, undefined, 0.75 + r() * 0.4);
  }
  return { pos, col, lum };
}

/** Procedural mouse silhouette used only when the packed atlas cannot load. */
export function mouseShape(n: number): Shape {
  const r = mulberry32(8); const { pos, col, lum, put } = make(n);
  for (let i = 0; i < n; i++) {
    const t = r() * Math.PI * 2, y = r() * 2 - 1;
    const radial = Math.sqrt(1 - y * y);
    if (i < n * 0.72) put(i, radial * Math.cos(t) * 0.68, y * 1.35, radial * Math.sin(t) * 0.52, undefined, 0.65);
    else if (i < n * 0.9) put(i, radial * Math.cos(t) * 0.42, 1.35 + y * 0.44, radial * Math.sin(t) * 0.34, undefined, 0.85);
    else { const u = r(); put(i, Math.sin(u * 4) * 0.38, -1.25 - u * 0.7, Math.cos(u * 4) * 0.12, undefined, 0.55); }
  }
  return { pos, col, lum };
}

export function buildShapes(n: number): Shape[] {
  return [noiseShape(n), globeShape(n), handShape(n), mouseShape(n), fitRadiograph(xrayShape(n)), helixShape(n), ctShape(n), nameShape(n)];
}

/** Reuse the opening cloud's exact extent, count, colors and luminance in the closing. */
export function closingNoiseShape(n: number): Shape {
  return noiseShape(n);
}

export const ANCHORS: Anchor[] = [
  ...CITIES.map(([name, la, lo]) => ({ chapter: 1, pos: ll(la, lo, GLOBE_R * 1.06), text: name, tone: "amber" as const })),
  ...MUTATIONS.map(([t, y, s]) => {
    const p = helixAt(y, s);
    return { chapter: 5, pos: [p[0] * 1.25, p[1], p[2] * 1.25] as [number, number, number], text: t, tone: "blue" as const };
  }),
];
