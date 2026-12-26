import { describe, expect, it } from "vitest";
import { drumShape, nearestTurn, wrap } from "./drumPath";

describe("project turntable", () => {
  it("takes the shorter way round to a card", () => {
    expect(nearestTurn(0, 14, 15)).toBe(-1);
    expect(nearestTurn(-1, 1, 15)).toBe(1);
    expect(nearestTurn(29.6, 1, 15)).toBeCloseTo(31);
    for (const at of [-7.3, 0, 22.5]) for (let i = 0; i < 15; i++) {
      const to = nearestTurn(at, i, 15);
      expect(wrap(Math.round(to), 15)).toBe(i);
      expect(Math.abs(to - at)).toBeLessThanOrEqual(7.5);
    }
  });
  it("stands every card on the ring one unit wide, without touching its neighbours", () => {
    const { step, arc, radius } = drumShape(15);
    expect(2 * radius * Math.sin(arc / 2)).toBeCloseTo(1);
    expect(arc).toBeLessThan(step);
  });
});
