/**
 * The parts of a printed prosthetic hand, meshed with surface nets: the palm and
 * cuff are a thin shell cut into a Voronoi lattice. Pure and deterministic.
 */
type Triple = readonly [number, number, number];
/** Distances to a surface, sampled on a grid. Negative is inside. */
type Grid = { field: Float32Array; size: Triple; min: Triple; cell: number };
export type HandMesh = { positions: Float32Array; indices: Uint32Array };
/** `light` is how open each vertex is to its surroundings, 0 to 255: crevices and the inside stay dark. */
export type PartMesh = HandMesh & { normals: Float32Array; light: Uint8Array };

const SHELL = 0.05;
const STRUT = 0.056;
const SEED_GAP = 0.3;
const CUFF_BOTTOM = -2.05;
export const KNUCKLE_Y = 0.66;
const MIN = [-1.02, -2.16, -0.72] as const;
const MAX = [1.02, 1, 0.72] as const;

export type Digit = { base: Triple; tilt: number; turn: number; lengths: number[]; width: number; curl: number };
/** Index finger to little finger, then the thumb. */
export const DIGITS: Digit[] = [
  { base: [-0.5, KNUCKLE_Y + 0.05, 0], tilt: 0.09, turn: 0, lengths: [0.44, 0.31, 0.25], width: 0.29, curl: 1 },
  { base: [-0.17, KNUCKLE_Y + 0.08, 0], tilt: 0.025, turn: 0, lengths: [0.5, 0.35, 0.27], width: 0.3, curl: 1 },
  { base: [0.17, KNUCKLE_Y + 0.08, 0], tilt: -0.025, turn: 0, lengths: [0.47, 0.33, 0.26], width: 0.29, curl: 1 },
  { base: [0.49, KNUCKLE_Y + 0.04, 0], tilt: -0.1, turn: 0, lengths: [0.37, 0.25, 0.22], width: 0.26, curl: 1 },
  { base: [-0.72, -0.22, 0.05], tilt: 0.86, turn: 0.5, lengths: [0.45, 0.31], width: 0.3, curl: 0.62 },
];
/** Each segment is a little narrower than the one before it. */
export const segmentWidth = (digit: Digit, i: number) => digit.width * (1 - i * 0.07);

const smoothstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

function body(x: number, y: number, z: number) {
  const px = x / (0.84 + 0.16 * smoothstep(-0.7, 0.6, y));
  const qx = Math.abs(px) - 0.5, qy = Math.abs(y) - 0.46, qz = Math.abs(z) - 0.03;
  const palm = Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - 0.2;
  const t = smoothstep(-0.5, -2.1, y);
  const rx = 0.44 + 0.3 * t, rz = 0.27 + 0.27 * t;
  const cuff = Math.max((Math.hypot(x / rx, z / rz) - 1) * Math.min(rx, rz) * 1.15, y + 0.45, -2.3 - y);
  return smin(palm, cuff, 0.34);
}

function random(seed: number) {
  let state = seed;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}

function latticeSeeds() {
  const next = random(11);
  const seeds: number[][] = [];
  for (let tries = 0; tries < 9000; tries++) {
    const p = MIN.map((low, axis) => low + next() * (MAX[axis] - low));
    if (Math.abs(body(p[0], p[1], p[2])) > 0.04) continue;
    if (seeds.every((s) => Math.hypot(s[0] - p[0], s[1] - p[1], s[2] - p[2]) > SEED_GAP)) seeds.push(p);
  }
  return seeds;
}

const HINGE = 0.58; // knuckle radius, as a share of half the finger's width

const roundBox = (x: number, y: number, z: number, hx: number, hy: number, hz: number, r: number) => {
  const qx = Math.abs(x) - hx + r, qy = Math.abs(y) - hy + r, qz = Math.abs(z) - hz + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
/** A short barrel around a hinge pin, which runs along x. */
const barrel = (x: number, y: number, z: number, half: number, radius: number) => {
  const qx = Math.abs(x) - half + 0.018, qr = Math.hypot(y, z) - radius + 0.018;
  return Math.hypot(Math.max(qx, 0), Math.max(qr, 0)) + Math.min(Math.max(qx, qr), 0) - 0.018;
};

/** The gap between two ears: just enough for the next tongue to swing through. */
const fork = (x: number, y: number, z: number, half: number) => roundBox(x, y - half, z, half * 0.46, half * (1 + HINGE * 1.16), half * 2, 0.02);

/** The palm's half of every first joint: two ears around the pin, with room between them for the finger. */
function withMounts(solid: number, x: number, y: number, z: number) {
  for (const { base, tilt, turn, width } of DIGITS) {
    const wx = x - base[0], ly = y - base[1], wz = z - base[2];
    if (wx * wx + ly * ly + wz * wz > 0.25) continue;
    const ax = wx * Math.cos(turn) - wz * Math.sin(turn), pz = wx * Math.sin(turn) + wz * Math.cos(turn);
    const px = ax * Math.cos(tilt) + ly * Math.sin(tilt), py = ly * Math.cos(tilt) - ax * Math.sin(tilt);
    const half = width / 2, hinge = half * HINGE;
    const ears = smin(barrel(px, py, pz, half, hinge), roundBox(px, py + hinge * 1.5, pz, half, hinge, half * 0.85, 0.04), 0.05);
    solid = smax(smin(solid, ears, 0.06), -fork(px, py, pz, half), 0.012);
  }
  return solid;
}

function shellGrid(cell: number): Grid {
  const seeds = latticeSeeds();
  const size = MIN.map((low, axis) => Math.ceil((MAX[axis] - low) / cell) + 1) as unknown as Triple;
  const [nx, ny, nz] = size;
  const field = new Float32Array(nx * ny * nz);
  for (let k = 0, at = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, at++) {
    const x = MIN[0] + i * cell, y = MIN[1] + j * cell, z = MIN[2] + k * cell;
    const shell = smax(Math.abs(body(x, y, z) + SHELL) - SHELL, CUFF_BOTTOM - y, 0.05);
    if (shell > cell * 3) { field[at] = withMounts(shell, x, y, z); continue; }
    let first = 81, second = 81; // squared distances to the two nearest seeds
    for (const s of seeds) {
      const dx = s[0] - x, dy = s[1] - y, dz = s[2] - z, d = dx * dx + dy * dy + dz * dz;
      if (d < first) { second = first; first = d; } else if (d < second) second = d;
    }
    // Solid collars where the fingers mount and around the open end of the cuff.
    const collar = smoothstep(0.38, 0.5, y) + smoothstep(CUFF_BOTTOM + 0.16, CUFF_BOTTOM + 0.08, y);
    field[at] = withMounts(smax(shell, (Math.sqrt(second) - Math.sqrt(first)) * 0.5 - STRUT - collar * 0.4, 0.045), x, y, z);
  }
  return { field, size, min: MIN, cell };
}

export const buildHandMesh = (cell = 0.024) => surfaceNets(shellGrid(cell));
/** The palm and cuff, ready to draw. */
export const buildShell = (cell: number) => finish(shellGrid(cell));

/**
 * One finger segment. A tongue swings on the pin at y = 0; the far end is a fork
 * that holds the next segment's tongue, or a ridged fingertip on the last one.
 */
function segment(x: number, y: number, z: number, length: number, width: number, last: boolean) {
  const half = width / 2, depth = half * 0.9, hinge = half * HINGE, start = hinge * 1.14;
  const along = Math.min(1, Math.max(0, y / length));
  const slim = 1 - (last ? 0.1 : 0.07) * Math.sin(along * Math.PI);
  const top = last ? length + depth * 0.45 : length - hinge * 0.35;
  const tongue = Math.min(barrel(x, y, z, half * 0.4, hinge * 0.94), roundBox(x, y - start * 0.6, z, half * 0.4, start * 0.75, hinge * 0.9, 0.02));
  let solid = roundBox(x / slim, y - (start + top) / 2, z / slim, half, (top - start) / 2, depth, half * (last ? 0.34 + 0.52 * smoothstep(start + 0.02, top, y) : 0.36)) * 0.94;
  if (last) {
    const pad = smoothstep(0.2, 0.75, z / depth) * smoothstep(start, start + 0.05, y);
    solid += pad * 0.007 * Math.cos(y * 88);
  } else {
    solid = smin(solid, barrel(x, y - length, z, half * 0.97, hinge), 0.05);
    solid = smax(solid, -fork(x, y - length, z, half), 0.012);
  }
  // A groove down the back for the cord that pulls the finger shut.
  solid = smax(solid, 0.026 - Math.hypot(x, z + depth * 1.02), 0.012);
  return Math.min(solid, tongue);
}

export function buildSegment(length: number, width: number, last: boolean, cell: number): PartMesh {
  const half = width / 2 + cell * 3;
  const min: Triple = [-half, -half, -half];
  const size: Triple = [Math.ceil((half * 2) / cell) + 1, Math.ceil((length + half * 2) / cell) + 1, Math.ceil((half * 2) / cell) + 1];
  const field = new Float32Array(size[0] * size[1] * size[2]);
  for (let k = 0, at = 0; k < size[2]; k++) for (let j = 0; j < size[1]; j++) for (let i = 0; i < size[0]; i++, at++) {
    field[at] = segment(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell, length, width, last);
  }
  return finish({ field, size, min, cell });
}

/** Naive surface nets: one vertex per crossed cell, one quad per crossed edge. */
export function surfaceNets({ field, size: [nx, ny, nz], min, cell }: Grid): HandMesh {
  const positions: number[] = [];
  const indices: number[] = [];
  const vertexAt = new Int32Array(nx * ny * nz).fill(-1);
  const step = [1, nx, nx * ny];
  const corner = Array.from({ length: 8 }, (_, c) => [c & 1, (c >> 1) & 1, (c >> 2) & 1]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const at = i + j * step[1] + k * step[2];
    if (Math.abs(field[at]) > cell * 4) continue; // too far from the surface to cross this cell
    const value = corner.map(([a, b, c]) => field[at + a + b * step[1] + c * step[2]]);
    const inside = value.filter((v) => v < 0).length;
    if (inside === 0 || inside === 8) continue;
    let sx = 0, sy = 0, sz = 0, crossings = 0;
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) {
      const b = a | bit;
      if (b === a || value[a] < 0 === value[b] < 0) continue;
      const t = value[a] / (value[a] - value[b]);
      sx += corner[a][0] + t * (corner[b][0] - corner[a][0]);
      sy += corner[a][1] + t * (corner[b][1] - corner[a][1]);
      sz += corner[a][2] + t * (corner[b][2] - corner[a][2]);
      crossings++;
    }
    vertexAt[at] = positions.length / 3;
    positions.push(min[0] + (i + sx / crossings) * cell, min[1] + (j + sy / crossings) * cell, min[2] + (k + sz / crossings) * cell);
    const ijk = [i, j, k];
    for (let axis = 0; axis < 3; axis++) {
      const u = (axis + 1) % 3, v = (axis + 2) % 3;
      if (ijk[u] === 0 || ijk[v] === 0) continue;
      const here = field[at] < 0;
      if (here === field[at + step[axis]] < 0) continue;
      const a = vertexAt[at], b = vertexAt[at - step[u]], c = vertexAt[at - step[u] - step[v]], d = vertexAt[at - step[v]];
      if (here) indices.push(a, b, c, a, c, d);
      else indices.push(a, c, b, a, d, c);
    }
  }
  return { positions: new Float32Array(positions), indices: new Uint32Array(indices) };
}

/** Area-weighted vertex normals, computed here so the main thread never has to. */
export function smoothNormals({ positions: p, indices }: HandMesh) {
  const normals = new Float32Array(p.length);
  for (let i = 0; i < indices.length; i += 3) {
    const corners = [indices[i] * 3, indices[i + 1] * 3, indices[i + 2] * 3], [a, b, c] = corners;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (const at of corners) for (let axis = 0; axis < 3; axis++) normals[at + axis] += n[axis];
  }
  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= length; normals[i + 1] /= length; normals[i + 2] /= length;
  }
  return normals;
}

const FEELERS = [0.04, 0.09, 0.17, 0.28]; // how far out each vertex looks for something in its way
function openness({ field, size: [nx, ny, nz], min, cell }: Grid, p: Float32Array, normals: Float32Array) {
  const light = new Uint8Array(p.length / 3);
  const near = (value: number, axis: number) => Math.round((value - min[axis]) / cell);
  for (let v = 0, at = 0; at < light.length; v += 3, at++) {
    let blocked = 0;
    FEELERS.forEach((reach, i) => {
      const x = near(p[v] + normals[v] * reach, 0), y = near(p[v + 1] + normals[v + 1] * reach, 1), z = near(p[v + 2] + normals[v + 2] * reach, 2);
      if (Math.min(x, y, z) < 0 || x >= nx || y >= ny || z >= nz) return; // past the grid there is only open air
      blocked += Math.max(0, 1 - field[x + y * nx + z * nx * ny] / reach) / (i + 1.4);
    });
    light[at] = 255 * Math.max(0.06, 1 - blocked * 0.62);
  }
  return light;
}

function finish(grid: Grid): PartMesh {
  const mesh = surfaceNets(grid);
  const normals = smoothNormals(mesh);
  return { ...mesh, normals, light: openness(grid, mesh.positions, normals) };
}
