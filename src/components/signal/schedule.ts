/** Diffusion-style schedule shared by the canvas, the HUD and the static fallback. */
export const CHAPTER_COUNT = 8;
export const TOTAL_STEPS = 1000;
export const CHAPTER_TIMESTEPS = [1000, 860, 715, 570, 430, 285, 140, 0] as const;
export const particleCountForDevice = (width: number, cores: number) => width <= 768 || cores <= 4 ? 5000 : 12000;
/** Fraction of each chapter's scroll span that holds the formed shape before re-noising. */
export const HOLD = 0.3;

export type SamplerState = {
  /** chapter we are leaving */ k: number;
  /** raw fraction through the span k → k+1 */ f: number;
  /** eased interpolation weight from shape k to shape k+1 */ mix: number;
  /** large-scale scatter, followed by a lower-amplitude detail pass */ sigma: number;
  /** residual noise after the silhouette has settled */ detail: number;
  /** DDIM timestep, linear in story progress: 1000 → 0 */ t: number;
  /** chapter whose shape currently dominates */ active: number;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => x * x * (3 - 2 * x);

// Quintic ramps have zero velocity and acceleration at both ends. The targets
// exchange while hidden in noise, leaving time at either end for fine detail.
function ramp(start: number, end: number, value: number) {
  const x = clamp01((value - start) / (end - start));
  return clamp01(x * x * x * (x * (x * 6 - 15) + 10));
}

export function computeState(P: number): SamplerState {
  const max = CHAPTER_COUNT - 1;
  const p = Math.min(max, Math.max(0, P));
  const k = Math.min(Math.floor(p), max - 1);
  const f = p - k;
  const tf = clamp01((f - HOLD) / (1 - HOLD));
  const mix = ramp(0.16, 0.84, tf);
  const distance = Math.abs(tf - 0.5) * 2;
  const scatter = 1 - ramp(0, 0.76, distance);
  const detail = 1 - ramp(0.38, 1, distance);
  const sigma = 0.63 * scatter + 0.12 * detail;
  const t = Math.round(TOTAL_STEPS * (1 - p / max));
  return { k, f, mix, sigma, detail, t, active: mix < 0.5 ? k : k + 1 };
}

/** How strongly chapter c's shape is present in state s (0..1). */
export function weightOf(c: number, s: SamplerState) {
  return (c === s.k ? 1 - s.mix : 0) + (c === s.k + 1 ? s.mix : 0);
}

/** Closing returns to the full opening cloud at 65% brightness without changing the story. */
export function closingState(progress: number) {
  const mix = smooth(clamp01(progress));
  return { mix, sigma: 0.18 * Math.sin(Math.PI * mix), opacity: 1 - 0.35 * mix, density: 1 };
}
