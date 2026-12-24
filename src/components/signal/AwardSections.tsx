import { Award, FlaskConical, Globe, GraduationCap, Medal, Trophy, type LucideIcon } from "lucide-react";
import StageSlot from "@/components/stage/StageSlot";
import { awardKinds, awards, programs, slug, ui, type AwardKind } from "@/data/content";
import { useLite } from "./lite";
import { numberSegments } from "./numbers";
import OrgLogo from "./OrgLogo";
import Row from "./Row";
import Segmented from "./Segmented";
import { useFilter } from "./useFilter";

const ALL = "all";
const CLOSED = "none";
type Kind = AwardKind | typeof ALL;
const kinds = Object.keys(awardKinds) as AwardKind[];
const kindOptions: { id: Kind; label: string; count: number }[] = [
  { id: ALL, label: ui.all, count: awards.length },
  ...kinds.map((id) => ({ id, label: awardKinds[id], count: awards.filter((award) => award.kind === id).length })),
];
const awardIds = [...awards.map((award) => slug(award.title)), CLOSED];

function awardIcon(title: string): LucideIcon {
  if (/Olympiad|Medal|Gold/.test(title)) return Medal;
  if (/Scholar|Fellowship|Accelerator|Deep Learning|Probability|Neuromatch/.test(title)) return GraduationCap;
  if (/Planet|Global|World|Conference|Delegate|Symposium/.test(title)) return Globe;
  if (/Challenge|Tournament|Place|Top/.test(title)) return Trophy;
  if (/Presenter|Panel/.test(title)) return FlaskConical;
  return Award;
}

function NumberedText({ text }: { text: string }) {
  return <>{numberSegments(text).map((segment, index) => segment.stat ? <span key={index} className="font-semibold text-foreground">{segment.text}</span> : segment.text)}</>;
}

export default function AwardSections() {
  const { lite } = useLite();
  const [kind, setKind] = useFilter<Kind>("kind", [ALL, ...kinds], ALL);
  const [open, setOpen] = useFilter("award", awardIds, CLOSED);
  const matches = (award: (typeof awards)[number]) => kind === ALL || award.kind === kind;
  const toggle = (id: string) => setOpen(open === id ? CLOSED : id);

  return <>
    <div className={lite ? "" : "split split-wide"}>
      <section id="honors" className="split-list">
        <Segmented<Kind> label={ui.honors} options={kindOptions} value={kind} onChange={setKind} className="mb-5" />
        <ol className="rows">{awards.filter(matches).map((award) => {
          const id = slug(award.title);
          return (
            <Row key={id} id={id} open={open === id} onToggle={() => toggle(id)}
              lead={<OrgLogo name={award.issuer ?? award.title} src={award.logo} icon={awardIcon(award.title)} />}
              title={award.title} sub={[award.issuer, award.note].filter(Boolean).join(" · ") || awardKinds[award.kind]} end={award.year}>
              {award.description && <p className="max-w-[64ch]"><NumberedText text={award.description} /></p>}
            </Row>
          );
        })}</ol>
      </section>
      <aside className="split-stage">
        <StageSlot className="aspect-square w-full"
          view={{
            kind: "tokens", layout: "coins", selected: open === CLOSED ? null : open,
            items: awards.map((award) => ({ id: slug(award.title), label: award.issuer ?? award.title, image: award.logo, faceDown: !matches(award) })),
            onPick: (id) => { if (awards.some((award) => slug(award.title) === id && matches(award))) toggle(id); },
          }} />
      </aside>
    </div>
    <section id="certifications" className="band">
      <h2 className="group-title">{ui.certifications}</h2>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">{programs.map((program) => (
        <li key={program.title} className="flex items-start gap-3.5">
          <OrgLogo name={program.issuer ?? program.title} src={program.logo} icon={awardIcon(program.title)} />
          <div className="min-w-0">
            <h3 className="row-title">{program.title}</h3>
            <p className="row-sub">{[program.issuer, program.year].filter(Boolean).join(" · ")}</p>
            {program.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><NumberedText text={program.description} /></p>}
          </div>
        </li>
      ))}</ul>
    </section>
  </>;
}
