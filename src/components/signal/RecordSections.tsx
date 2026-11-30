import { Award, FlaskConical, Globe, GraduationCap, Medal, Trophy, type LucideIcon } from "lucide-react";
import { awards, education, experienceGroups, programs, skills, ui, type WorkItem } from "@/data/content";
import OrgLogo from "./OrgLogo";
import { numberSegments } from "./numbers";

export function RecordHeading({ kicker, title }: { kicker: string; title: string }) {
  return <div className="mb-8"><p className="mb-3 font-mono text-sm uppercase text-kicker">{kicker}</p><h2 className="text-3xl md:text-4xl">{title}</h2></div>;
}

export function Education() {
  return <section id="education" className="record-section"><RecordHeading kicker={ui.educationKicker} title={ui.education} />
    <div className="divide-y divide-border bg-card px-5 md:px-8">{education.map((e) => <article key={e.institution} className="grid gap-3 py-6 md:grid-cols-[170px_minmax(0,1fr)]">
      <p className="font-mono text-sm text-muted-foreground">{e.dates}</p><div className="flex items-start gap-4"><OrgLogo name={e.institution} src={e.logo} /><div className="min-w-0"><h3 className="text-lg font-semibold">{e.institution}</h3><p className="mt-1">{e.degree}</p>{e.detail && <p className="mt-2 text-muted-foreground">{e.detail}</p>}
        {e.activities && <p className="mt-3 text-muted-foreground"><span className="text-foreground">{ui.activities}: </span>{e.activities.join(" · ")}</p>}</div></div>
    </article>)}</div></section>;
}

function TimelineRow({ item, compact }: { item: WorkItem; compact?: boolean }) {
  const current = item.dates.endsWith("Present");
  const visibleBullets = item.bullets.filter((b) => b.trim() !== item.impact?.trim());
  return <li className={`grid gap-3 border-b border-border last:border-0 md:grid-cols-[170px_minmax(0,1fr)] ${compact ? "py-5" : "py-7"}`}>
    <div className="font-mono text-sm text-muted-foreground"><p>{item.dates}</p>{current && <span className="mt-2 inline-flex items-center gap-2 text-signal"><span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />{ui.current}</span>}</div>
    <div className="min-w-0">
      <div className="flex items-start gap-4">
        <OrgLogo name={item.org} src={item.logo} />
        <div className="min-w-0"><h3 className="font-sans text-lg font-semibold">{item.role}<span className="font-normal text-muted-foreground"> · {item.org}</span></h3>
          {(item.location || item.employment || item.pi) && <p className="mt-1 text-muted-foreground">{[item.location, item.employment, item.pi ? `${ui.pi} ${item.pi}` : undefined].filter(Boolean).join(" · ")}</p>}</div>
      </div>
      {item.impact && <p className="mt-3 text-muted-foreground">{item.impact}</p>}
      {visibleBullets.length > 0 && <ul className="mt-2 space-y-1.5 leading-relaxed text-muted-foreground">{visibleBullets.map((b) => <li key={b} className="flex gap-2"><span aria-hidden className="shrink-0">–</span><span className="min-w-0">{b}</span></li>)}</ul>}
    </div>
  </li>;
}

export function Experience() {
  return <>{experienceGroups.map((group) => <section key={group.id} id={group.id} className="record-section scroll-mt-36"><RecordHeading kicker={group.kicker} title={group.title} />
    <ul className="bg-card px-5 md:px-8">{group.items.map((item) => <TimelineRow key={`${item.org}-${item.role}`} item={item} compact={group.compact} />)}</ul>
  </section>)}</>;
}

export function Toolkit() {
  return <section id="skills" className="record-section"><RecordHeading kicker={ui.toolkitKicker} title={ui.toolkit} /><div className="space-y-7">{skills.map((g) => <div key={g.group} className="grid gap-3 md:grid-cols-[170px_minmax(0,1fr)]"><h3 className="font-sans text-base font-semibold">{g.group}</h3><div className="flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="rounded-sm border border-border bg-card px-3 py-1 font-mono text-sm text-muted-foreground">{s}</span>)}</div></div>)}</div></section>;
}

function awardIcon(title: string): LucideIcon {
  if (/Olympiad|Medal|Gold/.test(title)) return Medal;
  if (/Scholar|Fellowship|Accelerator|Deep Learning|Probability|Neuromatch/.test(title)) return GraduationCap;
  if (/Planet|Global|World|Conference|Delegate|Symposium/.test(title)) return Globe;
  if (/Challenge|Tournament|Place|Top/.test(title)) return Trophy;
  if (/Presenter|Panel/.test(title)) return FlaskConical;
  return Award;
}

function NumberedText({ text }: { text: string }) {
  return <>{numberSegments(text).map((segment, index) => segment.stat
    ? <span key={index} className="text-foreground">{segment.text}</span>
    : segment.text)}</>;
}

const featuredAwards = ["Karsh International Scholarship", "Diana Award", "RSNA", "Conrad Challenge", "Millennium Fellowship"];

function AwardCard({ award }: { award: (typeof awards)[number] }) {
  const featured = featuredAwards.some((title) => award.title.includes(title));
  return (
    <li className={`rounded-xl border border-border bg-card p-5 md:p-6 ${featured ? "md:col-span-2 lg:col-span-3" : "lg:col-span-2"}`}>
      <div className="flex items-start justify-between gap-4">
        <OrgLogo name={award.issuer ?? award.title} src={award.logo} icon={awardIcon(award.title)} />
        <p className="font-mono text-sm text-muted-foreground">{award.year}</p>
      </div>
      <h3 className={`mt-6 leading-tight ${featured ? "text-2xl" : "text-xl"}`}>{award.title}</h3>
      {award.issuer && <p className="mt-2 text-signal">{award.issuer}</p>}
      {award.description && <p className="mt-3 leading-relaxed text-muted-foreground"><NumberedText text={award.description} /></p>}
      {award.note && <p className="mt-3 font-mono text-sm text-muted-foreground"><NumberedText text={award.note} /></p>}
    </li>
  );
}

export function AwardSections() {
  return <>
    <section id="honors" className="record-section scroll-mt-36">
      <RecordHeading kicker={ui.honorsKicker} title={ui.honors} />
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">{awards.map((award) => <AwardCard key={award.title} award={award} />)}</ol>
    </section>
    <section id="certifications" className="record-section scroll-mt-36">
      <RecordHeading kicker={ui.programsKicker} title={ui.certifications} />
      <ul className="grid gap-4 md:grid-cols-2">{programs.map((program) => <li key={program.title} className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-start justify-between gap-4">
          <OrgLogo name={program.issuer ?? program.title} src={program.logo} icon={awardIcon(program.title)} />
          <p className="font-mono text-sm text-muted-foreground">{program.year}</p>
        </div>
        <h3 className="mt-4 text-lg font-semibold">{program.title}</h3>
        {program.issuer && <p className="mt-1 text-signal">{program.issuer}</p>}
        {program.description && <p className="mt-3 leading-relaxed text-muted-foreground"><NumberedText text={program.description} /></p>}
      </li>)}</ul>
    </section>
  </>;
}
