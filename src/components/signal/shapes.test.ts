import { describe, expect, it } from "vitest";
import { ANCHORS, CITIES, closingNoiseShape, noiseShape } from "./shapes";

describe("closing cloud", () => {
  it.each([900, 5000, 12000])("matches every opening particle at count %i", (count) => {
    const opening = noiseShape(count);
    const closing = closingNoiseShape(count);
    expect(closing.pos).toHaveLength(count * 3);
    expect(closing.pos).toEqual(opening.pos);
    expect(closing.col).toEqual(opening.col);
    expect(closing.lum).toEqual(opening.lum);
  });
});

describe("origins globe", () => {
  it("includes Tanzania at the Dar es Salaam coordinates among six places", () => {
    expect(CITIES).toHaveLength(6);
    expect(CITIES.find(([name]) => name === "Tanzania")).toEqual(["Tanzania", -6.79, 39.21]);
    const pin = ANCHORS.find((a) => a.text === "Tanzania");
    expect(pin?.chapter).toBe(1);
    expect(pin?.pos[1]).toBeCloseTo(1.9 * 1.06 * Math.sin(-6.79 * Math.PI / 180));
  });
  it("includes Sri Lanka at Colombo with the same marker style as Tanzania", () => {
    expect(CITIES.find(([name]) => name === "Sri Lanka")).toEqual(["Sri Lanka", 6.93, 79.86]);
    const pin = ANCHORS.find((a) => a.text === "Sri Lanka");
    expect(pin?.chapter).toBe(1);
    expect(pin?.tone).toBe(ANCHORS.find((a) => a.text === "Tanzania")?.tone);
    expect(pin?.pos).toEqual([
      1.9 * 1.06 * Math.cos(6.93 * Math.PI / 180) * Math.cos(79.86 * Math.PI / 180),
      1.9 * 1.06 * Math.sin(6.93 * Math.PI / 180),
      -1.9 * 1.06 * Math.cos(6.93 * Math.PI / 180) * Math.sin(79.86 * Math.PI / 180),
    ]);
  });
});