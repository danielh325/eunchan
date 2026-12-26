import type { ReactNode } from "react";
import { ui } from "@/data/content";

/** The shell every small model shares: a picture, its controls, and one line on what to try. */
export function ModelFrame({ view, hint, children }: { view: ReactNode; hint: string; children: ReactNode }) {
  return (
    <div className="model">
      <div className="model-view">{view}</div>
      <div className="model-controls">{children}</div>
      <p className="model-hint">{hint} <span>{ui.modelNote}</span></p>
    </div>
  );
}

type DialProps = { label: string; value: number; min: number; max: number; step: number; show: string; onChange: (value: number) => void };
export function Dial({ label, value, min, max, step, show, onChange }: DialProps) {
  return (
    <label className="dial">
      <span>{label}</span>
      <input type="range" className="slider" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(event) => onChange(Number(event.target.value))} />
      <output>{show}</output>
    </label>
  );
}

export function Readings({ items }: { items: readonly (readonly [label: string, value: string])[] }) {
  return <dl className="readings">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
