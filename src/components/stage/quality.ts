/** Pixel-ratio caps, sharpest first. */
export const DPR_CAPS = [2, 1.5, 1, 0.75] as const;
/** A 4K screen's worth. Larger windows are drawn a little softer rather than slower. */
export const MAX_PIXELS = 3840 * 2160;
const SLOW_MS = 21; // under about 48 frames a second
const WORTH_IT = 0.88; // a step down has to cut frame time by at least 12%

export type Quality = { level: number; settled: boolean; before: number | null };
export const startingQuality: Quality = { level: 0, settled: false, before: null };
// Start phones at CSS-pixel resolution even on a high-density screen.
export const mobileQuality: Quality = { ...startingQuality, level: 2 };

/**
 * One decision per measured window of frames. Resolution only stays lowered if
 * that made frames faster, so a browser capped at 30 fps keeps full sharpness.
 */
export function nextQuality(state: Quality, frameMs: number): Quality {
  if (state.settled) return state;
  if (state.before !== null) {
    if (frameMs > state.before * WORTH_IT) return { level: state.level - 1, settled: true, before: null };
    return nextQuality({ ...state, before: null }, frameMs);
  }
  if (frameMs <= SLOW_MS) return state;
  if (state.level === DPR_CAPS.length - 1) return { ...state, settled: true };
  return { level: state.level + 1, settled: false, before: frameMs };
}

export const median = (values: number[]) => [...values].sort((a, b) => a - b)[values.length >> 1];
