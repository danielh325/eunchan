import { useEffect, useState } from "react";
import { useLite } from "@/components/signal/lite";
import { projectModels, ui } from "@/data/content";
import { thompsonPick } from "./math";
import { ModelFrame } from "./parts";

const text = projectModels.kairos;
const FREE = 0.85, BUSY = 0.1; // how often a call is answered
const MEMORY = 60; // older calls are forgotten, so it adapts when the family's day changes
const BATCH = 10;
const PACE = 110; // ms between calls
const ACROSS = 4, COLUMN = 640 / text.times.length, DOT = 18;
type Call = { id: number; slot: number; answered: boolean };

function place(calls: Call[], free: boolean[]): Call[] {
  const seen = free.map((_, slot) => {
    const here = calls.filter((call) => call.slot === slot), yes = here.filter((call) => call.answered).length;
    return { yes, no: here.length - yes };
  });
  const slot = thompsonPick(seen);
  return [...calls, { id: (calls[calls.length - 1]?.id ?? 0) + 1, slot, answered: Math.random() < (free[slot] ? FREE : BUSY) }].slice(-MEMORY);
}

export default function CallModel() {
  const { motionEnabled } = useLite();
  const [free, setFree] = useState(() => text.times.map((_, slot) => slot === 4));
  const [calls, setCalls] = useState<Call[]>([]);
  const [waiting, setWaiting] = useState(BATCH);
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => { setCalls((before) => place(before, free)); setWaiting(waiting - 1); }, motionEnabled ? PACE : 0);
    return () => clearTimeout(timer);
  }, [waiting, free, motionEnabled]);

  const answered = calls.filter((call) => call.answered).length;
  return (
    <ModelFrame hint={text.hint} view={
      <svg viewBox="6 0 628 360" preserveAspectRatio="xMidYMax" aria-hidden>
        {free.map((open, slot) => <rect key={slot} x={slot * COLUMN + 6} y={62} width={COLUMN - 12} height={284} rx={16} className={open ? "model-lane-on" : "model-lane"} />)}
        {free.map((_, slot) => calls.filter((call) => call.slot === slot).map((call, i) => (
          <circle key={call.id} cx={slot * COLUMN + COLUMN / 2 + ((i % ACROSS) - (ACROSS - 1) / 2) * DOT} cy={328 - Math.floor(i / ACROSS) * DOT} r={6.5} className={call.answered ? "model-yes" : "model-no"} />
        )))}
      </svg>
    }>
      <div className="model-times" role="group" aria-label={text.free}>
        {text.times.map((time, slot) => <button key={time} type="button" aria-pressed={free[slot]} onClick={() => setFree(free.map((open, i) => i === slot ? !open : open))}>{time}</button>)}
      </div>
      <div className="model-row">
        <button type="button" className="action action-primary" disabled={waiting > 0} onClick={() => setWaiting(BATCH)}>{text.run}</button>
        <button type="button" className="action" onClick={() => { setCalls([]); setWaiting(0); }}>{ui.startOver}</button>
        <output className="model-count">{answered} / {calls.length} {text.result}</output>
      </div>
    </ModelFrame>
  );
}
