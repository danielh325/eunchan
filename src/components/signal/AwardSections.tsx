import { useState } from "react";
import { Plus } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import StageSlot from "@/components/stage/StageSlot";
import { awardKinds, awards, programs, ui, type Honor } from "@/data/content";
import { numberSegments } from "./numbers";
import OrgLogo from "./OrgLogo";

const LEADING = 3;
const sourceOf = (award: Honor) => [award.issuer ?? awardKinds[award.kind], award.year].join(" · ");

function NumberedText({ text }: { text: string }) {
  return <>{numberSegments(text).map((segment, index) => segment.stat ? <strong key={index} className="font-bold">{segment.text}</strong> : segment.text)}</>;
}

/** A leading award: a block of colour with its medal standing in front. */
function LeadingAward({ award }: { award: Honor }) {
  return (
    <li className="lead-award">
      <div className="lead-text">
        <h2 className="lead-title">{award.title}</h2>
        <p className="lead-source">{sourceOf(award)}</p>
        <p className="lead-figure">{award.figure}</p>
        <p className="lead-label">{award.figureLabel}</p>
        <p className="lead-about"><NumberedText text={award.description} /></p>
      </div>
      <StageSlot className="lead-medal" view={{ kind: "medal", image: award.logo }} fallback={<AssetImage src={award.logo} alt="" className="lead-flat" />} />
    </li>
  );
}

/** Result first. A click turns the tile over to say what the award is. */
function AwardTile({ award }: { award: Honor }) {
  const [turned, setTurned] = useState(false);
  return (
    <li className="award-tile" data-turned={turned || undefined}>
      <div className="award-card">
        <div className="award-face">
          <div className="award-top"><OrgLogo name="" src={award.logo} />{award.year}</div>
          <p className="award-figure">{award.figure}</p>
          <p className="award-label">{award.figureLabel}</p>
          <h3 className="award-name">{award.title}</h3>
        </div>
        <div className="award-face award-back">
          <p className="award-source">{sourceOf(award)}</p>
          <p className="award-about"><NumberedText text={award.description} /></p>
        </div>
      </div>
      <button type="button" className="award-turn" aria-pressed={turned} aria-label={`${ui.details}: ${award.title}`} onClick={() => setTurned(!turned)}><Plus aria-hidden size={18} /></button>
    </li>
  );
}

export default function AwardSections() {
  return <>
    <section id="honors" aria-label={ui.honors}>
      <ul className="lead-awards">{awards.slice(0, LEADING).map((award) => <LeadingAward key={award.title} award={award} />)}</ul>
      <ul className="award-tiles">{awards.slice(LEADING).map((award) => <AwardTile key={award.title} award={award} />)}</ul>
    </section>
    <section id="certifications" className="band">
      <h2 className="group-title">{ui.certifications}</h2>
      <ul className="programs">{programs.map((program) => (
        <li key={program.title}>
          <OrgLogo name={program.issuer ?? program.title} src={program.logo} />
          <div className="row-main">
            <h3 className="row-title">{program.title}</h3>
            <p className="row-sub">{[program.issuer, program.year].filter(Boolean).join(" · ")}</p>
          </div>
        </li>
      ))}</ul>
    </section>
  </>;
}
