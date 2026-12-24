import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { smooth } from "@/components/signal/schedule";
import { GLOBE_R } from "@/components/signal/shapes";
import { signal } from "@/components/signal/store";
import { whenIdle } from "@/lib/idle";
import Helix from "./Helix";
import StoryGlobe from "./StoryGlobe";
import type { PrintHead } from "./printed";
import { Warm } from "./studio";

export const CHAPTER = { globe: 1, hand: 2, mouse: 3, xray: 4, helix: 5, chest: 6 } as const;
const ramp = (from: number, to: number, at: number) => smooth(Math.min(1, Math.max(0, (at - from) / (to - from))));
/** 0..1: how far a chapter's solid object has been printed at scroll position P. */
export const presence = (chapter: number, P: number) => ramp(chapter - 0.5, chapter - 0.06, P) * (1 - ramp(chapter + 0.4, chapter + 0.8, P));

/** Where the particle cloud currently stands, so each solid can take its place exactly. */
export type Stand = { x: number; y: number; scale: number; yaw: number; /** the X-ray chapter's own size */ fit: number };

/** Objects that rise inside the turning cloud: the globe and the DNA helix. */
export function PrintedInCloud({ stand, built }: { stand: MutableRefObject<Stand>; built: number }) {
  const heads = useMemo<Record<"globe" | "helix", PrintHead>>(() => ({ globe: { value: -99 }, helix: { value: -99 } }), []);
  const globe = useRef<THREE.Group>(null), helix = useRef<THREE.Group>(null);
  useFrame(() => {
    for (const [name, node] of [["globe", globe.current], ["helix", helix.current]] as const) {
      const shown = signal.fade > 0 ? 0 : presence(CHAPTER[name], signal.P);
      if (node) node.visible = shown > 0.002;
      heads[name].value = shown > 0.995 ? 99 : stand.current.y + (-2.4 + 4.8 * shown) * stand.current.scale;
    }
  });
  return <>
    {built > 0 && <Warm><group ref={globe}><StoryGlobe head={heads.globe} radius={GLOBE_R * 0.985} /></group></Warm>}
    {built > 1 && <Warm><group ref={helix}><Helix head={heads.helix} /></group></Warm>}
  </>;
}

const PARTS = 2;
/** Build the later chapters' objects one per idle moment, so neither the first paint nor a scroll pays for both. */
export function useBuiltParts() {
  const [built, setBuilt] = useState(0);
  useEffect(() => built < PARTS ? whenIdle(() => setBuilt(built + 1)) : undefined, [built]);
  return built;
}
