import { useEffect, useRef, useState } from "react";
import { projectModels } from "@/data/content";
import { catWigner } from "./math";
import { Dial, ModelFrame, Readings } from "./parts";

const text = projectModels["cat-qubit-simulation"];
const W = 256, H = 144, SPAN = 9; // pixels, and how much of phase space they cover across
const LOSS = 0.12; // photons lost per photon over the whole time slider
const ZERO = [9, 27, 31], UP = [255, 122, 85], DOWN = [47, 214, 191];

export default function CatModel() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [photons, setPhotons] = useState(4);
  const [time, setTime] = useState(0);
  const coherence = Math.exp(-2 * photons * LOSS * time);
  useEffect(() => {
    const g = canvas.current?.getContext("2d");
    if (!g) return;
    const image = g.createImageData(W, H), alpha = Math.sqrt(photons);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const w = catWigner(((i + 0.5) / W - 0.5) * SPAN, (0.5 - (j + 0.5) / H) * SPAN * (H / W), alpha, coherence) * Math.PI / 2;
      const deep = Math.min(1, Math.abs(w)) ** 0.75, ink = w > 0 ? UP : DOWN, at = (j * W + i) * 4;
      for (let c = 0; c < 3; c++) image.data[at + c] = ZERO[c] + (ink[c] - ZERO[c]) * deep;
      image.data[at + 3] = 255;
    }
    g.putImageData(image, 0, 0);
  }, [photons, coherence]);
  return (
    <ModelFrame hint={text.hint} view={<canvas ref={canvas} width={W} height={H} aria-hidden />}>
      <Dial label={text.photons} value={photons} min={0} max={6} step={0.1} show={photons.toFixed(1)} onChange={setPhotons} />
      <Dial label={text.time} value={time} min={0} max={1} step={0.01} show={`${Math.round(time * 100)}%`} onChange={setTime} />
      <Readings items={[[text.phase, `${(50 * (1 - coherence)).toFixed(0)}%`], [text.bit, `÷ ${Math.round(Math.exp(2 * photons)).toLocaleString("en-US")}`]]} />
    </ModelFrame>
  );
}
