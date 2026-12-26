import { describe, expect, it } from "vitest";
import { armBand, catWigner, eloExpected, eloPlay, fingerCurl, JOINT_RADII, runningStep, tendonTravel, thompsonPick } from "./math";

/** Repeatable random numbers. */
function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

describe("small project models", () => {
  it("sends most calls to the best time", () => {
    const random = seeded(11), chance = [0.1, 0.15, 0.85, 0.1, 0.1], seen = chance.map(() => ({ yes: 0, no: 0 }));
    for (let i = 0; i < 200; i++) { const slot = thompsonPick(seen, random); if (random() < chance[slot]) seen[slot].yes++; else seen[slot].no++; }
    expect(seen[2].yes + seen[2].no).toBeGreaterThan(150);
  });
  it("trades Elo points without making any", () => {
    expect(eloExpected(1500, 1500)).toBe(0.5);
    expect(eloExpected(1900, 1500)).toBeCloseTo(10 / 11);
    const [a, b] = eloPlay([1450, 1550], true);
    expect(a + b).toBeCloseTo(3000);
    expect(a - 1450).toBeGreaterThan(16); // an upset is worth more than an even win
  });
  it("gives the finger joints exactly the string the wrist takes up", () => {
    const given = fingerCurl(0.6).reduce((sum, turn, i) => sum + turn * JOINT_RADII[i], 0);
    expect(given).toBeCloseTo(tendonTravel(0.6));
  });
  it("draws a proper Wigner function: it adds up to one, and only a coherent cat goes negative", () => {
    const total = (coherence: number) => {
      let sum = 0, lowest = 0;
      for (let x = -5; x < 5; x += 0.05) for (let p = -5; p < 5; p += 0.05) { const w = catWigner(x, p, 2, coherence); sum += w * 0.0025; lowest = Math.min(lowest, w); }
      return { sum, lowest };
    };
    expect(total(1).sum).toBeCloseTo(1, 2);
    expect(total(1).lowest).toBeLessThan(-0.2);
    expect(total(0).lowest).toBeGreaterThanOrEqual(0);
  });
  it.each([130, 250, 480])("finds a running step that repeats at stiffness %i", (stiffness) => {
    const step = runningStep(stiffness);
    expect(step.takeoff.vx).toBeCloseTo(step.landed.vx, 1);
    expect(step.takeoff.vy).toBeCloseTo(-step.landed.vy, 1);
    expect(step.squash).toBeGreaterThan(0);
    expect(step.path.every((frame) => frame.y > 0.5 && frame.y < 1.1)).toBe(true);
  });
  it("shortens a softer leg more and keeps it on the ground longer", () => {
    const soft = runningStep(130), stiff = runningStep(480);
    expect(soft.squash).toBeGreaterThan(stiff.squash);
    expect(soft.ground).toBeGreaterThan(stiff.ground);
  });
  it("reads the arm tape at the WHO cut-offs", () => {
    expect([11.4, 11.5, 12.4, 12.5].map(armBand)).toEqual(["severe", "moderate", "moderate", "none"]);
  });
});
