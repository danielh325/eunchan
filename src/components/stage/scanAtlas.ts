/** Sizes printed by scripts/bake-scans.py. `half` is the volume's half extent in scene units: x, up, z. */
export const SCANS = {
  chest: { slices: 96, rows: 150, cols: 214, half: [1, 0.6559, 0.7029] },
  mouse: { slices: 76, rows: 124, cols: 332, half: [1, 0.2266, 0.375] },
} as const;
export type ScanName = keyof typeof SCANS;
export type ScanGrids = { density: Uint8Array; guide: Uint8Array };
export type Size = { slices: number; rows: number; cols: number };

const TILES = 12;
export const halved = ({ slices, rows, cols }: Size): Size => ({ slices: slices / 2, rows: rows / 2, cols: cols / 2 });

function untile(rgba: Uint8ClampedArray, width: number, top: number, tiles: number, { slices, rows, cols }: Size) {
  const out = new Uint8Array(slices * rows * cols);
  let to = 0;
  for (let slice = 0; slice < slices; slice++) for (let row = 0; row < rows; row++) {
    let from = ((top + Math.floor(slice / tiles) * rows + row) * width + (slice % tiles) * cols) * 4;
    for (let col = 0; col < cols; col++, from += 4) out[to++] = rgba[from];
  }
  return out;
}

/** The atlas holds the density slices in 12 columns, then the half-size guide slices in 24. */
export function unpackScan(rgba: Uint8ClampedArray, width: number, size: Size): ScanGrids {
  const small = halved(size);
  const top = Math.ceil(size.slices / TILES) * size.rows;
  const height = top + Math.ceil(small.slices / (TILES * 2)) * small.rows;
  if (width !== size.cols * TILES || rgba.length !== width * height * 4) throw new Error("Unexpected scan atlas size");
  return { density: untile(rgba, width, 0, TILES, size), guide: untile(rgba, width, top, TILES * 2, small) };
}
