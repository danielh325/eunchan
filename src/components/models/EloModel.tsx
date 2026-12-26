import { useState } from "react";
import { projectModels, ui } from "@/data/content";
import { eloExpected, eloPlay } from "./math";
import { Dial, ModelFrame } from "./parts";

const text = projectModels["college-basketball-prediction"];
const START: [number, number] = [1560, 1440];
const HISTORY = 14;

export default function EloModel() {
  const [ratings, setRatings] = useState(START);
  const [wins, setWins] = useState<boolean[]>([]);
  const chance = eloExpected(ratings[0], ratings[1]), middle = (ratings[0] + ratings[1]) / 2;
  const play = () => {
    const aWins = Math.random() < chance;
    setRatings(eloPlay(ratings, aWins));
    setWins([...wins, aWins].slice(-HISTORY));
  };
  return (
    <ModelFrame hint={text.hint} view={
      <div className="elo" style={{ gridTemplateColumns: `${chance}fr ${1 - chance}fr` }}>
        {text.teams.map((team, i) => <div key={team}>
          <span>{team}</span>
          <strong>{Math.round((i ? 1 - chance : chance) * 100)}%</strong>
          <span>{Math.round(ratings[i])}</span>
        </div>)}
      </div>
    }>
      <Dial label={text.gap} value={Math.round(ratings[0] - ratings[1])} min={-500} max={500} step={10} show={`${ratings[0] >= ratings[1] ? "+" : "−"}${Math.abs(Math.round(ratings[0] - ratings[1]))}`} onChange={(gap) => setRatings([middle + gap / 2, middle - gap / 2])} />
      <div className="model-row">
        <button type="button" className="action action-primary" onClick={play}>{text.play}</button>
        <button type="button" className="action" onClick={() => { setRatings(START); setWins([]); }}>{ui.startOver}</button>
        <span className="elo-history" role="img" aria-label={`${text.teams[0]}: ${wins.filter(Boolean).length} / ${wins.length}`}>{wins.map((won, i) => <i key={i} data-won={won || undefined} />)}</span>
      </div>
    </ModelFrame>
  );
}
