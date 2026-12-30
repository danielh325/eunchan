import { describe, expect, it } from "vitest";
import { DPR_CAPS, mobileQuality, nextQuality, startingQuality, type Quality } from "./quality";

/** Run windows against a device whose frame time depends on the chosen level. */
const settle = (cost: (level: number) => number) => {
  let state: Quality = startingQuality;
  for (let i = 0; i < 12; i++) state = nextQuality(state, cost(state.level));
  return state;
};

describe("resolution governor", () => {
  it("starts a phone at CSS-pixel resolution and can step down from there", () => {
    expect(DPR_CAPS[mobileQuality.level]).toBe(1);
    expect(DPR_CAPS[nextQuality(mobileQuality, 28).level]).toBe(0.75);
  });
  it("leaves a fast device alone", () => expect(settle(() => 16.7).level).toBe(0));
  it("steps down only as far as a slow GPU needs", () => expect(settle((level) => [40, 28, 17, 12][level]).level).toBe(2));
  it("keeps full sharpness when the browser caps the frame rate", () => expect(settle(() => 33.3)).toMatchObject({ level: 0, settled: true }));
  it("stops at the lowest step", () => expect(settle((level) => [200, 150, 110, 80][level])).toMatchObject({ level: DPR_CAPS.length - 1, settled: true }));
});
