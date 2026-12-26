/** The maths behind the small project models. Pure, so each can be tested. */

/* Thompson sampling: draw a guess for each option from what has been seen, then act on the best guess. */
type Seen = { yes: number; no: number };
/** A draw from Beta(a, b) for whole a and b, as a ratio of sums of exponentials. */
function betaDraw(a: number, b: number, random: () => number) {
  const sum = (n: number) => { let total = 0; for (let i = 0; i < n; i++) total -= Math.log(1 - random()); return total; };
  const x = sum(a), y = sum(b);
  return x / (x + y);
}
export function thompsonPick(seen: readonly Seen[], random = Math.random) {
  const guesses = seen.map(({ yes, no }) => betaDraw(yes + 1, no + 1, random));
  return guesses.indexOf(Math.max(...guesses));
}

/* Elo ratings. */
export const eloExpected = (a: number, b: number) => 1 / (1 + 10 ** ((b - a) / 400));
/** New ratings after one game; the winner takes exactly what the loser gives. */
export function eloPlay([a, b]: readonly [number, number], aWins: boolean, k = 32): [number, number] {
  const change = k * ((aWins ? 1 : 0) - eloExpected(a, b));
  return [a + change, b - change];
}

/* One tendon over the wrist and three finger joints: what the wrist takes up, the finger gives. */
const WRIST_RADIUS = 1.7;
export const JOINT_RADII = [1, 0.75, 0.55] as const;
export function fingerCurl(wrist: number) {
  const square = JOINT_RADII.reduce((sum, r) => sum + r * r, 0);
  return JOINT_RADII.map((r) => (WRIST_RADIUS * wrist * r) / square);
}
export const tendonTravel = (wrist: number) => WRIST_RADIUS * wrist;

/* Wigner function of a cat state: two blobs at ±alpha, and stripes as deep as the coherence that is left. */
export function catWigner(x: number, p: number, alpha: number, coherence: number) {
  const blob = (at: number) => Math.exp(-2 * ((x - at) ** 2 + p * p));
  const stripes = 2 * coherence * Math.exp(-2 * (x * x + p * p)) * Math.cos(4 * alpha * p);
  return (blob(alpha) + blob(-alpha) + stripes) / (Math.PI * (1 + coherence * Math.exp(-2 * alpha * alpha)));
}

/* Spring-loaded inverted pendulum, in leg lengths and seconds. */
const G = 9.81, SPEED = 3.4, DROP = 0.045, TICK = 1 / 2000;
export type StepFrame = { x: number; y: number; foot: number | null };
type State = { x: number; y: number; vx: number; vy: number };
const landing = (angle: number): State => ({ x: -Math.cos(angle), y: Math.sin(angle), vx: SPEED, vy: -Math.sqrt(2 * G * DROP) });
/** One tick on the ground, foot at the origin; the leg pushes along itself as it shortens. */
function press({ x, y, vx, vy }: State, stiffness: number): State {
  const length = Math.hypot(x, y), push = (stiffness * (1 - length)) / length;
  const nvx = vx + push * x * TICK, nvy = vy + (push * y - G) * TICK;
  return { x: x + nvx * TICK, y: y + nvy * TICK, vx: nvx, vy: nvy };
}
/** Where the hip is when the leg is shortest; zero means the step is symmetric and repeats. */
function middleOffset(angle: number, stiffness: number) {
  let state = landing(angle);
  while (state.x * state.vx + state.y * state.vy < 0 && state.y > 0.2) state = press(state, stiffness);
  return state.x;
}
/** One repeating running step for a leg of this stiffness (per unit of body mass): the landing angle is solved, not chosen. */
export function runningStep(stiffness: number, frames = 90) {
  let low = 0.9, high = Math.PI / 2;
  for (let i = 0; i < 40; i++) { const middle = (low + high) / 2; if (middleOffset(middle, stiffness) < 0) low = middle; else high = middle; }
  const angle = (low + high) / 2;
  const path: StepFrame[] = [];
  let state = landing(angle), shortest = 1, ground = 0;
  do {
    path.push({ x: state.x, y: state.y, foot: 0 });
    state = press(state, stiffness);
    shortest = Math.min(shortest, Math.hypot(state.x, state.y));
    ground += TICK;
  } while (Math.hypot(state.x, state.y) < 1 && ground < 1);
  const lift = state, air = (2 * lift.vy) / G;
  for (let t = 0; t < air; t += TICK) path.push({ x: lift.x + lift.vx * t, y: lift.y + lift.vy * t - (G * t * t) / 2, foot: null });
  const every = path.length / frames;
  return {
    angle, ground, air, stride: lift.x + lift.vx * air + Math.cos(angle), takeoff: { vx: lift.vx, vy: lift.vy }, landed: landing(angle),
    squash: 1 - shortest, load: (stiffness * (1 - shortest)) / G,
    path: Array.from({ length: frames }, (_, i) => path[Math.floor(i * every)]),
  };
}

/* WHO arm-circumference cut-offs, in cm, for children aged 6 to 59 months. */
export const armBand = (cm: number) => cm < 11.5 ? "severe" : cm < 12.5 ? "moderate" : "none";
