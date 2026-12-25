import { describe, expect, it } from "vitest";
import { fitRadiograph, isStacked, objectZone, radiographLayout } from "./framing";

describe("radiograph framing", () => {
  it("centers the complete scan and removes perspective clipping depth", () => {
    const shape = { pos: new Float32Array([-2.1, -2.1, -2.1, 2.1, 2.1, 2.1]), col: new Float32Array(6), lum: new Float32Array(2) };
    const fitted = fitRadiograph(shape);
    expect(fitted.pos[0]).toBeCloseTo(-1.8);
    expect(fitted.pos[4]).toBeCloseTo(1.8);
    expect(Math.abs(fitted.pos[2])).toBeLessThan(0.05);
    expect(shape.pos[0]).toBeCloseTo(-2.1);
  });
  it.each([[1272, 763], [1024, 768], [390, 844], [820, 1180], [1024, 1366]])("keeps all scan corners within six-percent margins at %ix%i", (width, height) => {
    const fit = radiographLayout(width, height);
    const unit = 12 * Math.tan(Math.PI / 8) / height;
    const stacked = isStacked(width, height);
    const left = stacked ? 0 : width * 0.44;
    const right = width - (stacked ? 0 : 36);
    const { top, bottom } = stacked ? objectZone(width, height) : { top: 112, bottom: height - 24 };
    for (const x of [-1.8, 1.8]) for (const y of [-1.8, 1.8]) for (const z of [-0.05, 0.05]) {
      const depth = 6 / (6 - z * fit.scale);
      const px = width / 2 + (x * fit.scale + fit.x) / unit * depth;
      const py = height / 2 - (y * fit.scale + fit.y) / unit * depth;
      expect(px).toBeGreaterThanOrEqual(left + (right - left) * 0.06);
      expect(px).toBeLessThanOrEqual(right - (right - left) * 0.06);
      expect(py).toBeGreaterThanOrEqual(top + (bottom - top) * 0.06);
      expect(py).toBeLessThanOrEqual(bottom - (bottom - top) * 0.06);
    }
  });
  it("stacks phones and upright tablets, and keeps landscape side by side", () => {
    expect([[390, 844], [768, 1024], [820, 1180], [1024, 1366]].every(([w, h]) => isStacked(w, h))).toBe(true);
    expect([[844, 390], [1024, 768], [1180, 820], [1440, 900]].some(([w, h]) => isStacked(w, h))).toBe(false);
  });
});
