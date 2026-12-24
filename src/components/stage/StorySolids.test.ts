import { describe, expect, it } from "vitest";
import { CHAPTER, presence } from "./StorySolids";

describe("solid objects in the story", () => {
  it("are whole at their own chapter and gone at the neighbouring ones", () => {
    for (const chapter of Object.values(CHAPTER)) {
      expect(presence(chapter, chapter)).toBe(1);
      expect(presence(chapter, chapter - 1)).toBe(0);
      expect(presence(chapter, chapter + 1)).toBe(0);
    }
  });
});
