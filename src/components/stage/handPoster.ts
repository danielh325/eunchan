import { isStacked, objectZone } from "@/components/signal/framing";
import { WORLD_H } from "./studio";

/**
 * The still picture of the opening hand that shows before the 3D is ready.
 * Its edges are in the hand's own units around its centre; .hero-poster in index.css uses the same four numbers.
 */
export const POSTER = { left: -1.5, right: 1.35, top: 2.15, bottom: -2.4, rotation: [0.1, -0.5, -0.1] as [number, number, number] };

const PHONE_HAND = 1.6; // on phones the opening hand grows down behind the name, its fingertips staying put
const BELOW_NAME = 371; // px a phone keeps for the header and the lines under the name, so the hand stops before the tagline
const HERO_SHIFT = 0.3; // the opening hand stands a little right of the later shapes; .hero-grip moves with it

/** Where the story's object stands for a window size, in world units. */
export function storyStand(width: number, height: number) {
  const stacked = isStacked(width, height), zone = objectZone(width, height);
  const worldW = WORLD_H * (width / height);
  const area = stacked ? 0.92 : 0.56;
  const tall = stacked ? (zone.bottom - zone.top) / height : Math.min(0.9, 1 - 110 / height);
  const drop = stacked ? 0 : (Math.min(30, Math.max(0, 90 - height * 0.1)) / height) * WORLD_H; // on short screens the header takes a real share of the height
  const scale = Math.min(0.9, (worldW * area) / 4.6, (WORLD_H * tall) / 4.6);
  const room = (WORLD_H * (1 - BELOW_NAME / height)) / (POSTER.top - POSTER.bottom);
  return {
    stacked, drop, scale, grow: Math.min(PHONE_HAND, Math.max(1, room / scale)),
    x: stacked ? 0 : worldW * (0.47 - area / 2),
    y: stacked ? WORLD_H * (0.5 - (zone.top + zone.bottom) / 2 / height) : -drop,
  };
}

/** Where the hand stands inside that; `opening` is 1 at the top of the story and 0 in its own chapter. */
export function handStand({ stacked, drop, scale, grow, x, y }: ReturnType<typeof storyStand>, opening: number) {
  const size = stacked ? scale * (1 + (grow - 1) * opening) : scale * 1.08;
  const centre = stacked ? y - (POSTER.top + 0.14) * (size - scale) : 0.13 - drop;
  return { x: x + (stacked ? 0 : HERO_SHIFT * opening), y: centre + 0.14 * size, scale: size, centre };
}
export const posterStand = (width: number, height: number) => handStand(storyStand(width, height), 1);
