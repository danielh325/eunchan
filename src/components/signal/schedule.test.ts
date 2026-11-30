import { describe, it, expect } from "vitest";
import { CHAPTER_COUNT, CHAPTER_TIMESTEPS, computeState, weightOf, particleCountForDevice } from "./schedule";

describe("diffusion schedule", () => {
  it("has eight chapters with the requested kicker timesteps", () => {
    expect(CHAPTER_COUNT).toBe(8);
    expect(CHAPTER_TIMESTEPS).toEqual([1000, 860, 715, 570, 430, 285, 140, 0]);
  });
  it("uses 12000 desktop points and 5000 mobile or low-core points", () => {
    expect(particleCountForDevice(1280, 8)).toBe(12000);
    expect(particleCountForDevice(768, 8)).toBe(5000);
    expect(particleCountForDevice(1280, 4)).toBe(5000);
  });
  it("starts at t = 1000 and ends at t = 0, linear in story progress", () => {
    expect(computeState(0).t).toBe(1000);
    expect(computeState(3.5).t).toBe(500);
    expect(computeState(7).t).toBe(0);
  });
  it("is noise-free when a chapter shape is formed", () => {
    expect(computeState(2).sigma).toBe(0);
    expect(computeState(7).sigma).toBeCloseTo(0, 6);
  });
  it("goes noisy mid-transition, peaking at 0.75", () => {
    const mid = computeState(2 + 0.3 + 0.35);
    expect(mid.sigma).toBeCloseTo(0.75, 5);
    expect(mid.mix).toBeCloseTo(0.5, 5);
  });
  it("shape weights always sum to 1", () => {
    const s = computeState(4.8);
    expect(weightOf(4, s) + weightOf(5, s)).toBeCloseTo(1, 6);
  });
});
