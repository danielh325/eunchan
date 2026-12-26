import { useState } from "react";
import { projectModels } from "@/data/content";
import { fingerCurl } from "./math";
import { Dial, ModelFrame } from "./parts";

const text = projectModels["prosthetic-hand-kinematics"];
const RAD = Math.PI / 180, MAX_WRIST = 45, GRIP_AT = 34; // degrees
const WRIST = { x: 250, y: 132 }, PALM = 118;
const BONES = [70, 48, 36] as const, WIDTHS = [34, 30, 26] as const;
type Point = { x: number; y: number };
const walk = (from: Point, length: number, angle: number): Point => ({ x: from.x + Math.cos(angle) * length, y: from.y + Math.sin(angle) * length });
/** A point given along the palm and away from its back, in page units. */
const onPalm = (along: number, below: number, bend: number) => walk(walk(WRIST, along, bend), below, bend + Math.PI / 2);
const line = (points: Point[]) => points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export default function HandModel() {
  const [wrist, setWrist] = useState(12);
  const bend = wrist * RAD, curl = fingerCurl(bend), knuckle = walk(WRIST, PALM, bend);
  let angle = bend, joint = knuckle;
  const finger = BONES.map((length, i) => { const from = joint; angle += curl[i]; joint = walk(from, length, angle); return { from, to: joint, angle }; });
  const string = finger.map((bone, i) => walk(walk(bone.from, BONES[i] * 0.55, bone.angle), WIDTHS[i] / 2 - 5, bone.angle + Math.PI / 2));
  const thumb = [onPalm(52, 20, bend), onPalm(66, 74, bend), onPalm(98, 112, bend)];
  const ball = onPalm(150, 62, bend), gripped = wrist >= GRIP_AT;
  return (
    <ModelFrame hint={text.hint} view={
      <svg viewBox="-24 6 744 418" preserveAspectRatio="xMidYMax" aria-hidden strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points={line([{ x: -400, y: WRIST.y }, { x: WRIST.x - 34, y: WRIST.y }])} className="model-bone" strokeWidth={76} />
        <polyline points={line(thumb)} className="model-bone-far" strokeWidth={30} />
        <circle cx={ball.x} cy={ball.y} r={33} className={gripped ? "model-ball-held" : "model-ball"} />
        <polyline points={line([walk(WRIST, 14, bend), knuckle])} className="model-bone" strokeWidth={62} />
        {finger.map(({ from, to }, i) => <polyline key={i} points={line([from, to])} className="model-bone" strokeWidth={WIDTHS[i]} />)}
        <polyline points={line([{ x: 120, y: WRIST.y - 38 }, { x: WRIST.x - 26, y: WRIST.y - 38 }, onPalm(24, -33, bend), onPalm(PALM - 12, -22, bend), ...string])} className="model-string" strokeWidth={3.5} />
        {[WRIST, knuckle, finger[1].from, finger[2].from].map((pin, i) => <circle key={i} cx={pin.x} cy={pin.y} r={6} className="model-pin" />)}
      </svg>
    }>
      <Dial label={text.wrist} value={wrist} min={0} max={MAX_WRIST} step={1} show={`${wrist}°`} onChange={setWrist} />
    </ModelFrame>
  );
}
