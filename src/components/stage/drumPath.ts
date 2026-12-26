/** Geometry of the project turntable, in units of one card's width. Pure, so it can be tested. */
export const CARD_H = 9 / 16;
const FILL = 0.9; // share of its slot a card takes, leaving a gap to the next

export function drumShape(count: number) {
  const step = (Math.PI * 2) / count, arc = step * FILL;
  return { step, arc, radius: 0.5 / Math.sin(arc / 2) };
}
export const wrap = (index: number, count: number) => ((index % count) + count) % count;

/** The position that brings card `index` to the front from `at` by the shorter way round. */
export function nearestTurn(at: number, index: number, count: number) {
  const ahead = wrap(index - at, count);
  return at + (ahead > count / 2 ? ahead - count : ahead);
}
