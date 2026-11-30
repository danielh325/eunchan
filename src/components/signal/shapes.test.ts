import { describe, expect, it } from "vitest";
import { ANCHORS, CITIES } from "./shapes";

describe("origins globe", () => {
  it("includes Tanzania at the Dar es Salaam coordinates among five places", () => {
    expect(CITIES).toHaveLength(5);
    expect(CITIES.find(([name]) => name === "Tanzania")).toEqual(["Tanzania", -6.79, 39.21]);
    const pin = ANCHORS.find((a) => a.text === "Tanzania");
    expect(pin?.chapter).toBe(1);
    expect(pin?.pos[1]).toBeCloseTo(1.9 * 1.06 * Math.sin(-6.79 * Math.PI / 180));
  });
});