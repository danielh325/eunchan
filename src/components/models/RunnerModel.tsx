import { useEffect, useMemo, useRef, useState } from "react";
import { useLite } from "@/components/signal/lite";
import { projectModels } from "@/data/content";
import { runningStep } from "./math";
import { Dial, ModelFrame, Readings } from "./parts";

const text = projectModels["below-knee-prosthetic-fem-slip"];
const W = 640, H = 360, UNIT = 168, GROUND = 316, AT = 270; // px per leg length, floor, and where the runner stays
const SLOW = 0.45; // of real time, so the spring can be seen
const BONE = "#f4ecdf", FAR = "#6f9a97", BLADE = "#ff7a55", MARK = "rgba(47, 214, 191, 0.5)";
type Point = [x: number, y: number];

/** Where the knee goes for a hip and a foot this far apart, bending forward. */
function knee([hx, hy]: Point, [fx, fy]: Point): Point {
  const dx = fx - hx, dy = fy - hy, reach = Math.min(Math.hypot(dx, dy), 1.03), bow = Math.sqrt(Math.max(0, 0.52 ** 2 - (reach / 2) ** 2));
  return [hx + dx / 2 - (dy / reach) * bow, hy + dy / 2 + (dx / reach) * bow];
}

function draw(g: CanvasRenderingContext2D, step: ReturnType<typeof runningStep>, time: number) {
  const { ground, air, stride, path, angle } = step, period = ground + air;
  const count = Math.floor(time / period), phase = (time / period) % 1;
  const now = path[Math.min(path.length - 1, Math.floor(phase * path.length))], hip: Point = [now.x, now.y];
  const px = ([x, y]: Point): Point => [AT + (x - now.x) * UNIT, GROUND - y * UNIT];
  const stroke = (points: Point[], width: number, colour: string) => {
    g.beginPath(); points.map(px).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.lineWidth = width; g.strokeStyle = colour; g.stroke();
  };
  g.clearRect(0, 0, W, H);
  g.lineCap = g.lineJoin = "round";
  stroke([[now.x - 3, -0.05], [now.x + 3, -0.05]], 3, "rgba(244, 236, 223, 0.25)");
  // The hip's path over the last and next steps, and each footfall.
  for (let k = -2; k < 3; k++) {
    stroke(path.map(({ x, y }): Point => [x + k * stride, y]), 2.5, MARK);
    stroke([[k * stride - 0.07, -0.05], [k * stride + 0.07, -0.05]], 7, MARK);
  }
  /** Feet take turns: one stands while the other swings through to where it will land. */
  const foot = (turn: number): Point => {
    const since = ((((count - turn) % 2) + 2) % 2) * period + phase * period;
    if (since < ground) return [0, 0];
    const s = (since - ground) / (2 * period - ground), across = s * s * (3 - 2 * s), back = Math.cos(angle);
    return [hip[0] - back + 2 * back * across, Math.max(0, hip[1] - Math.sin(angle) + Math.sin(Math.PI * s) * 0.44)];
  };
  const swing = Math.sin((time / period) * Math.PI) * 0.34, shoulder: Point = [hip[0] + 0.1, hip[1] + 0.56];
  const arm = (way: number): Point[] => [shoulder, [shoulder[0] + way * swing * 0.7 - 0.06, shoulder[1] - 0.27], [shoulder[0] + way * swing * 1.1 + 0.16, shoulder[1] - 0.27 + Math.abs(swing) * 0.3]];
  const leg = (at: Point, blade: boolean) => {
    const bend = knee(hip, at);
    stroke([hip, bend], 19, blade ? BONE : FAR);
    if (!blade) { stroke([bend, at, [at[0] + 0.13, at[1]]], 14, FAR); return; }
    stroke([bend, [bend[0] * 0.72 + at[0] * 0.28 - 0.01, bend[1] * 0.72 + at[1] * 0.28]], 17, BLADE);
    stroke([bend, [at[0] - 0.05, at[1] + (bend[1] - at[1]) * 0.34], [at[0] - 0.01, at[1] + 0.03], [at[0] + 0.12, at[1]]], 8, BLADE);
  };
  stroke(arm(-1), 11, FAR);
  leg(foot(1), false);
  stroke([hip, shoulder], 30, BONE);
  leg(foot(0), true);
  stroke(arm(1), 11, BONE);
  const [hx, hy] = px([shoulder[0] + 0.05, shoulder[1] + 0.22]);
  g.beginPath(); g.arc(hx, hy, 19, 0, Math.PI * 2); g.fillStyle = BONE; g.fill();
}

export default function RunnerModel() {
  const { motionEnabled } = useLite();
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const [stiffness, setStiffness] = useState(200);
  const step = useMemo(() => runningStep(stiffness), [stiffness]);
  useEffect(() => {
    const g = canvas.current?.getContext("2d");
    if (!g) return;
    const sharp = Math.min(2, window.devicePixelRatio || 1);
    canvas.current!.width = W * sharp; canvas.current!.height = H * sharp;
    g.scale(sharp, sharp);
    if (!motionEnabled) { draw(g, step, step.ground / 2); return; }
    let last = performance.now(), frame = requestAnimationFrame(function run(now) {
      clock.current += Math.min(0.05, Math.max(0, now - last) / 1000) * SLOW; // the first frame can carry an earlier time
      last = now;
      draw(g, step, clock.current);
      frame = requestAnimationFrame(run);
    });
    return () => cancelAnimationFrame(frame);
  }, [step, motionEnabled]);
  return (
    <ModelFrame hint={text.hint} view={<canvas ref={canvas} data-whole aria-hidden />}>
      <Dial label={text.stiffness} value={stiffness} min={130} max={480} step={10} show={`${((stiffness * 70) / 1000).toFixed(0)} kN/m`} onChange={setStiffness} />
      <Readings items={[[text.squash, `${(step.squash * 100).toFixed(0)}%`], [text.ground, `${step.ground.toFixed(2)} s`], [text.load, `${step.load.toFixed(1)}×`]]} />
    </ModelFrame>
  );
}
