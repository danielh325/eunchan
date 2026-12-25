import { describe, expect, it } from "vitest";
import { chapterPosition } from "./store";

describe("chapterPosition", () => {
  const at = (scroll: number, heights = [900, 700, 1100]) => {
    let top = -scroll;
    return chapterPosition(heights.map((height) => { const box = { top, height }; top += height; return box; }));
  };
  it("reaches each chapter exactly when its own section reaches the top", () => {
    expect([0, 900, 1600].map((y) => at(y))).toEqual([0, 1, 2]);
    expect(at(1250)).toBeCloseTo(1.5);
  });
  it("stays inside the story when overscrolled", () => {
    expect(at(-200)).toBe(0);
    expect(at(9999)).toBe(2);
    expect(chapterPosition([])).toBeLessThanOrEqual(0);
  });
});
