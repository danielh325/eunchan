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

/** Opens and closes an award's story. */
function More({ award, open, onToggle, className }: { award: Honor; open: boolean; onToggle: () => void; className: string }) {
  return <button type="button" className={className} aria-pressed={open} aria-label={`${ui.details}: ${award.title}`} onClick={onToggle}><Plus aria-hidden size={20} /></button>;
}

function AwardStory({ award }: { award: Honor }) {
  return <>
    <p className="award-source">{sourceOf(award)}</p>
    <p className="award-about"><NumberedText text={award.description} /></p>
  </>;
}

/** A leading award: a block of colour with its medal standing in front. Its story takes the place of the result. */
function LeadingAward({ award }: { award: Honor }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="lead-award">
      <div className="lead-text">
        <h2 className="lead-title">{award.title}</h2>
        {open
          ? <div className="lead-story"><AwardStory award={award} /></div>
          : <div className="lead-result"><p className="lead-figure">{award.figure}</p><p className="lead-label">{award.figureLabel}</p></div>}
      </div>
      <StageSlot className="lead-medal" view={{ kind: "medal", image: award.logo }} fallback={<AssetImage src={award.logo} alt="" className="lead-flat" />} />
      <More award={award} open={open} onToggle={() => setOpen(!open)} className="lead-more" />
    </li>
  );
}

/** A result and a name. A click turns the tile over for the rest. */
function AwardTile({ award }: { award: Honor }) {
  const [turned, setTurned] = useState(false);
  return (
    <li className="award-tile" data-turned={turned || undefined}>
      <div className="award-card">
        <div className="award-face">
          <OrgLogo name="" src={award.logo} />
          <p className="award-figure">{award.figure}</p>
          <h3 className="award-name">{award.title}</h3>
        </div>
        <div className="award-face award-back">
          <AwardStory award={award} />
          <p className="award-label">{award.figure} {award.figureLabel}</p>
        </div>
      </div>
      <More award={award} open={turned} onToggle={() => setTurned(!turned)} className="award-turn" />
    </li>
  );
}

export default function AwardSections() {
  return <>
    <section id="honors" aria-label={ui.honors}>
      <ul className="lead-awards">{awards.slice(0, LEADING).map((award) => <LeadingAward key={award.title} award={award} />)}</ul>
    </section>
    <section aria-labelledby="more-honors" className="section">
      <h2 id="more-honors" className="section-title">{ui.moreHonors}</h2>
      <ul className="award-tiles">{awards.slice(LEADING).map((award) => <AwardTile key={award.title} award={award} />)}</ul>
    </section>
    <section id="certifications" className="section">
      <h2 className="section-title">{ui.certifications}</h2>
      <ul className="programs quarters">{programs.map((program) => (
        <li key={program.title}>
          <OrgLogo name="" src={program.logo} />
          <h3 className="row-title">{program.title}</h3>
        </li>
      ))}</ul>
    </section>
  </>;
}
