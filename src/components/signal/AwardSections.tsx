import { useRef, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import StageSlot from "@/components/stage/StageSlot";
import { awardKinds, awards, programs, slug, ui, type AwardKind, type Honor } from "@/data/content";
import { useLite } from "./lite";
import { numberSegments } from "./numbers";
import OrgLogo from "./OrgLogo";
import Segmented from "./Segmented";
import { useFilter } from "./useFilter";

const ALL = "all";
type Kind = AwardKind | typeof ALL;
const kinds = Object.keys(awardKinds) as AwardKind[];
const kindOptions: { id: Kind; label: string; count: number }[] = [
  { id: ALL, label: ui.all, count: awards.length },
  ...kinds.map((id) => ({ id, label: awardKinds[id], count: awards.filter((award) => award.kind === id).length })),
];
const idOf = (award: Honor) => slug(award.title);
const awardIds = awards.map(idOf);
const sourceOf = (award: Honor) => [award.issuer ?? awardKinds[award.kind], award.year].join(" · ");

function NumberedText({ text }: { text: string }) {
  return <>{numberSegments(text).map((segment, index) => segment.stat ? <span key={index} className="font-semibold text-foreground">{segment.text}</span> : segment.text)}</>;
}

export default function AwardSections() {
  const { lite } = useLite();
  const [kind, setKind] = useFilter<Kind>("kind", [ALL, ...kinds], ALL);
  const [chosen, setChosen] = useFilter("award", awardIds, awardIds[0]);
  const list = useRef<HTMLOListElement>(null);
  const shown = kind === ALL ? awards : awards.filter((award) => award.kind === kind);
  const current = shown.find((award) => idOf(award) === chosen) ?? shown[0];
  const at = shown.indexOf(current);
  const neighbour = (by: number) => idOf(shown[(at + by + shown.length) % shown.length]);

  function onArrow(event: KeyboardEvent) {
    const by = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!by) return;
    event.preventDefault();
    const next = neighbour(by);
    setChosen(next);
    list.current?.querySelector<HTMLButtonElement>(`[data-award="${next}"]`)?.focus({ preventScroll: true });
  }

  return <>
    <section id="honors" aria-label={ui.honors}>
      <Segmented<Kind> label={ui.honors} options={kindOptions} value={kind} onChange={setKind} />
      <div className="honors">
        <div className="honor-view">
          <StageSlot className="honor-stage" view={{ kind: "medals", selected: idOf(current), onPick: setChosen, items: shown.map((award) => ({ id: idOf(award), image: award.logo })) }}
            fallback={<AssetImage src={current.logo} alt="" className="honor-flat" />} />
          <div className="honor-steps">
            <button type="button" className="icon-link" aria-label={ui.previousAward} onClick={() => setChosen(neighbour(-1))}><ChevronLeft aria-hidden size={22} /></button>
            <span>{at + 1} / {shown.length}{!lite && <span className="honor-hint"> · {ui.medalHint}</span>}</span>
            <button type="button" className="icon-link" aria-label={ui.nextAward} onClick={() => setChosen(neighbour(1))}><ChevronRight aria-hidden size={22} /></button>
          </div>
          <article key={idOf(current)} className="honor-story" aria-live="polite">
            <p><strong className="honor-figure">{current.figure}</strong> <span className="honor-label">{current.figureLabel}</span></p>
            <h2 className="honor-title">{current.title}</h2>
            <p className="text-muted-foreground">{sourceOf(current)}</p>
            <p className="honor-about"><NumberedText text={current.description} /></p>
          </article>
        </div>
        <ol ref={list} className="honor-list" onKeyDown={onArrow}>{shown.map((award) => {
          const on = award === current;
          return (
            <li key={award.title}>
              <button type="button" data-award={idOf(award)} aria-current={on || undefined} onClick={() => setChosen(idOf(award))}>
                <OrgLogo name="" src={award.logo} />
                <span className="row-main"><span className="row-title">{award.title}</span><span className="row-sub">{sourceOf(award)}</span></span>
                <span className="honor-result">{award.figure}</span>
              </button>
              {on && <p className="honor-inline"><NumberedText text={award.description} /></p>}
            </li>
          );
        })}</ol>
      </div>
    </section>
    <section id="certifications" className="band">
      <h2 className="group-title">{ui.certifications}</h2>
      <ul className="programs">{programs.map((program) => (
        <li key={program.title}>
          <OrgLogo name={program.issuer ?? program.title} src={program.logo} />
          <div className="row-main">
            <h3 className="row-title">{program.title}</h3>
            {program.issuer && <p className="row-sub">{program.issuer}</p>}
            {program.description && <p className="row-sub"><NumberedText text={program.description} /></p>}
          </div>
          <span className="row-end">{program.year}</span>
        </li>
      ))}</ul>
    </section>
  </>;
}
