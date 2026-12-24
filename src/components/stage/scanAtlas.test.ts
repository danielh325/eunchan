import { describe, expect, it } from "vitest";
import { unpackScan } from "./scanAtlas";

describe("scan atlas", () => {
  const size = { slices: 14, rows: 2, cols: 2 };
  it("puts every slice and guide slice back in order", () => {
    const width = 24, height = 2 * 2 + 1;
    const rgba = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < 4; y++) for (let x = 0; x < width; x++) rgba[(y * width + x) * 4] = Math.floor(y / 2) * 12 + Math.floor(x / 2);
    for (let x = 0; x < width; x++) rgba[(4 * width + x) * 4] = 100 + x;
    const { density, guide } = unpackScan(rgba, width, size);
    expect([...density]).toEqual(Array.from({ length: 56 }, (_, i) => Math.floor(i / 4)));
    expect([...guide]).toEqual([100, 101, 102, 103, 104, 105, 106]);
  });
  it("rejects a file that does not match the declared size", () => {
    expect(() => unpackScan(new Uint8ClampedArray(16), 2, size)).toThrow();
  });
});
