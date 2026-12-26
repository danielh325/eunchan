import { useState } from "react";
import { projectModels } from "@/data/content";
import { armBand } from "./math";
import { Dial, ModelFrame } from "./parts";

const text = projectModels["malnutrition-screening"];
const CM = 84, WINDOW = 400; // px per cm of tape, and where the reading window sits
const MIN = 9, MAX = 16;
const COLOURS = { severe: "#e5484d", moderate: "#f5b942", none: "#3fb97f" };
const bands = [{ from: 0, to: 11.5, band: "severe" }, { from: 11.5, to: 12.5, band: "moderate" }, { from: 12.5, to: 26, band: "none" }] as const;

export default function TapeModel() {
  const [cm, setCm] = useState(13.4);
  const band = armBand(cm), radius = (cm * 13) / (2 * Math.PI) * 2.6;
  return (
    <ModelFrame hint={text.hint} view={
      <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMax" aria-hidden>
        <g transform={`translate(${WINDOW - cm * CM} 0)`}>
          {bands.map(({ from, to, band: name }) => <rect key={name} x={from * CM} y={126} width={(to - from) * CM} height={100} fill={COLOURS[name]} />)}
          {Array.from({ length: 141 }, (_, i) => 6 + i / 10).map((at) => {
            const whole = Math.abs(at - Math.round(at)) < 0.01;
            return <g key={at}><line x1={at * CM} x2={at * CM} y1={226} y2={whole ? 190 : 210} stroke="#0b1517" strokeWidth={whole ? 3 : 1.5} />{whole && <text x={at * CM} y={178} textAnchor="middle" className="model-tick">{Math.round(at)}</text>}</g>;
          })}
        </g>
        <rect x={0} y={100} width={250} height={150} className="model-mask" />
        <circle cx={140} cy={176} r={radius} fill="#c98f6b" />
        <circle cx={140} cy={176} r={radius * 0.24} fill="#f4ecdf" />
        <circle cx={140} cy={176} r={radius + 7} fill="none" stroke={COLOURS[band]} strokeWidth={14} />
        <path d={`M${WINDOW} 112 l-11 -20 h22 z M${WINDOW} 240 l-11 20 h22 z`} fill="#f4ecdf" />
      </svg>
    }>
      <Dial label={text.arm} value={cm} min={MIN} max={MAX} step={0.1} show={`${cm.toFixed(1)} cm`} onChange={setCm} />
      <p className="model-verdict" aria-live="polite"><i style={{ background: COLOURS[band] }} />{text.bands[band]}</p>
    </ModelFrame>
  );
}
