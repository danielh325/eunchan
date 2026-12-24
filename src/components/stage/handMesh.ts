/**
 * The palm and forearm cuff of a printed prosthetic hand: a thin shell cut into
 * a Voronoi lattice, meshed with surface nets. Pure and deterministic.
 */
export type HandMesh = { positions: Float32Array; indices: Uint32Array };

const SHELL = 0.05;
const STRUT = 0.056;
const SEED_GAP = 0.3;
const CUFF_BOTTOM = -2.05;
export const KNUCKLE_Y = 0.66;
const MIN = [-1.02, -2.16, -0.72] as const;
const MAX = [1.02, 0.84, 0.72] as const;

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

export function buildHandMesh(cell = 0.024): HandMesh {
  const seeds = latticeSeeds();
  const n = MIN.map((low, axis) => Math.ceil((MAX[axis] - low) / cell) + 1);
  const [nx, ny, nz] = n;
  const field = new Float32Array(nx * ny * nz);
  for (let k = 0, at = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, at++) {
    const x = MIN[0] + i * cell, y = MIN[1] + j * cell, z = MIN[2] + k * cell;
    const shell = Math.max(Math.abs(body(x, y, z) + SHELL) - SHELL, CUFF_BOTTOM - y);
    if (shell > cell * 3) { field[at] = shell; continue; }
    let first = 81, second = 81; // squared distances to the two nearest seeds
    for (const s of seeds) {
      const dx = s[0] - x, dy = s[1] - y, dz = s[2] - z, d = dx * dx + dy * dy + dz * dz;
      if (d < first) { second = first; first = d; } else if (d < second) second = d;
    }
    // Solid collars where the fingers mount and around the open end of the cuff.
    const collar = smoothstep(0.38, 0.5, y) + smoothstep(CUFF_BOTTOM + 0.16, CUFF_BOTTOM + 0.08, y);
    field[at] = smax(shell, (Math.sqrt(second) - Math.sqrt(first)) * 0.5 - STRUT - collar * 0.4, 0.045);
  }
  return surfaceNets(field, nx, ny, nz, cell);
}

/** Naive surface nets: one vertex per crossed cell, one quad per crossed edge. */
export function surfaceNets(field: Float32Array, nx: number, ny: number, nz: number, cell: number): HandMesh {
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
    positions.push(MIN[0] + (i + sx / crossings) * cell, MIN[1] + (j + sy / crossings) * cell, MIN[2] + (k + sz / crossings) * cell);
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
