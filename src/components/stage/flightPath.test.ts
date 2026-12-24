import { describe, expect, it } from "vitest";
import { AHEAD, photoAt, photoPose, photoSize } from "./flightPath";

describe("photo flight", () => {
  it("starts on the first photo, ends on the last, and never goes backwards", () => {
    const stops = Array.from({ length: 401 }, (_, i) => photoAt(i / 400, 29));
    expect(stops[0]).toBeCloseTo(0);
    expect(stops[400]).toBeCloseTo(28);
    expect(stops.every((stop, i) => i === 0 || stop >= stops[i - 1])).toBe(true);
    expect(photoAt(0.7, 1)).toBeCloseTo(0);
  });
  it("shows the photo in front centred, flat and solid, and hides the far and passed ones", () => {
    expect(photoPose(3, 0, 1.6)).toMatchObject({ z: -0, alpha: 1 });
    expect(photoPose(3, 0, 1.6).x).toBeCloseTo(0);
    expect(photoPose(3, AHEAD, 1.6).alpha).toBe(0);
    expect(photoPose(3, -0.8, 1.6).alpha).toBe(0);
  });
  it("keeps each photo's proportions and fits a narrow phone", () => {
    for (const aspect of [0.46, 1, 3.3]) {
      const [width, height] = photoSize(aspect, 0.5);
      expect(width / height).toBeCloseTo(aspect);
      expect(width).toBeLessThanOrEqual(0.4201);
      expect(height).toBeLessThanOrEqual(0.6401);
    }
  });
});
