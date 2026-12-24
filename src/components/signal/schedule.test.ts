import { describe, it, expect } from "vitest";
import { CHAPTER_COUNT, CHAPTER_TIMESTEPS, computeState, closingState, weightOf, particleCountForDevice } from "./schedule";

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
  it("settles the silhouette before fine detail and reverses symmetrically", () => {
    const at = (fraction: number) => computeState(6.3 + 0.7 * fraction);
    expect(at(0.89).mix).toBe(1);
    expect(at(0.89).detail).toBeGreaterThan(0);
    expect(at(0.89).sigma).toBeCloseTo(0.12 * at(0.89).detail);
    let previous = at(0.5);
    for (let i = 51; i <= 100; i++) {
      const state = at(i / 100);
      const reverse = at(1 - i / 100);
      expect(state.mix).toBeGreaterThanOrEqual(previous.mix);
      expect(state.sigma).toBeLessThanOrEqual(previous.sigma);
      expect(state.sigma).toBeCloseTo(reverse.sigma);
      expect(state.mix + reverse.mix).toBeCloseTo(1);
      previous = state;
    }
    expect(previous.detail).toBe(0);
  });
  it("shape weights always sum to 1", () => {
    const s = computeState(4.8);
    expect(weightOf(4, s) + weightOf(5, s)).toBeCloseTo(1, 6);
  });
  it("smoothly dissolves into the full opening cloud at 65% brightness", () => {
    expect(closingState(0)).toEqual({ mix: 0, sigma: 0, opacity: 1, density: 1 });
    const halfway = closingState(0.5);
    expect(halfway.mix).toBe(0.5);
    expect(halfway.sigma).toBeCloseTo(0.18);
    expect(halfway.opacity).toBeCloseTo(0.825);
    expect(closingState(1).opacity).toBeCloseTo(0.65);
    expect(closingState(1).density).toBe(1);
    expect(closingState(2)).toEqual(closingState(1));
    expect(closingState(0.001).mix).toBeLessThan(0.00001);
  });
  it("reverses the dissolve from scroll alone and holds the cloud through the footer", () => {
    const forward = [0, 0.25, 0.5, 0.75, 1].map(closingState);
    const backward = [1, 0.75, 0.5, 0.25, 0].map(closingState).reverse();
    expect(backward).toEqual(forward);
    expect(closingState(10)).toMatchObject({ mix: 1, opacity: 0.65, density: 1 });
    expect(closingState(10).sigma).toBeCloseTo(0);
  });
});
