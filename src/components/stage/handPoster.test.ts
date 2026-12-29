import { describe, expect, it } from "vitest";
import { handStand, POSTER, posterStand, storyStand } from "./handPoster";
import { WORLD_H } from "./studio";

const edge = (width: number, height: number, unit: number, opening = 1) => {
  const hand = handStand(storyStand(width, height), opening);
  return height * (0.5 - (hand.y + unit * hand.scale) / WORLD_H);
};

describe("the opening hand on phones", () => {
  it("is 1.6 times the size of the later shapes and shrinks back to theirs", () => {
    expect(posterStand(390, 844).scale / storyStand(390, 844).scale).toBeCloseTo(1.6, 1);
    expect(handStand(storyStand(390, 844), 0).scale).toBe(storyStand(390, 844).scale);
  });

  it("keeps its fingertips in place while it grows", () => {
    expect(edge(390, 844, POSTER.top, 1)).toBeCloseTo(edge(390, 844, POSTER.top, 0));
  });

  it("ends by the bottom of the name, 306px above the bottom edge", () => {
    for (const [width, height] of [[390, 844], [430, 932], [390, 664], [375, 667], [360, 640], [768, 1024]]) {
      expect(edge(width, height, POSTER.bottom)).toBeLessThan(height - 306 + 12);
    }
  });
});
