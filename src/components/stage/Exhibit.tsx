import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Hand, { type HandPose } from "./Hand";
import Helix from "./Helix";
import type { PrintHead } from "./printed";
import { onTap, pointer, takeDrag } from "./stageStore";
import { WORLD_H, ease, fitToSlot, frameTime } from "./studio";

const PRINT_SECONDS = 1.8;
const HEIGHT = { hand: 4.5, helix: 4.5 };
const WIDTH = { hand: 2.7, helix: 2.4 };

/** One object standing in its slot: it prints itself in, turns with a drag, and the hand closes on a click. */
export default function Exhibit({ el, object, motion }: { el: HTMLElement; object: "hand" | "helix"; motion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const { size } = useThree();
  const head = useMemo<PrintHead>(() => ({ value: -99 }), []);
  const pose = useRef<HandPose>({ grip: false, near: 9, motion });
  const turn = useRef({ yaw: -0.45, pitch: 0.08, speed: 0, printed: 0 });
  useEffect(() => onTap(el, () => { pose.current.grip = !pose.current.grip; }), [el]);

  useFrame(({ clock }, delta) => {
    const group = root.current;
    if (!group) return;
    const dt = frameTime(delta), t = turn.current;
    const box = fitToSlot(group, el, size);
    const scale = Math.min(box.height / HEIGHT[object], box.width / WIDTH[object]);
    const { dx, dy } = takeDrag(el);
    if (dx) t.speed = (dx * 0.008) / Math.max(dt, 0.008);
    t.speed = ease(t.speed, 0, dx ? 0 : 3, dt);
    t.yaw += dx ? dx * 0.008 : t.speed * dt;
    if (motion && object === "helix") t.yaw += 0.22 * dt;
    t.pitch = Math.max(-0.5, Math.min(0.6, t.pitch + dy * 0.004));
    const sway = motion && object === "hand" ? Math.sin(clock.elapsedTime * 0.7) : 0;
    group.scale.setScalar(scale);
    group.rotation.set(t.pitch, t.yaw + sway * 0.16, -0.08 + sway * 0.05);
    if (object === "helix" || pose.current.ready) t.printed = motion ? Math.min(1, t.printed + dt / PRINT_SECONDS) : 1;
    head.value = t.printed === 1 ? 99 : group.position.y + (t.printed - 0.5) * HEIGHT[object] * 1.1 * scale;
    pose.current.motion = motion;
    pose.current.near = pointer.over === el ? ((pointer.x - size.width / 2) * (WORLD_H / size.height) - group.position.x) / (0.8 * scale) * Math.sign(Math.cos(t.yaw) || 1) : 9;
  });

  return <group ref={root}>{object === "hand" ? <group position={[0, 0.1, 0]}><Hand head={head} pose={pose} /></group> : <Helix head={head} />}</group>;
}
