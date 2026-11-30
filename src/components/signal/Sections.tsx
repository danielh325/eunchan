import { useState } from "react";
import { toast } from "sonner";
import { honors, presentations, projects, publications, skills, ui, toBibtex, work, workMore, type WorkItem } from "@/data/content";
import { copyText } from "./useCopyEmail";
import { Button } from "@/components/ui/button";

function SectionHead({ index, title, id }: { index: string; title: string; id: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-xs text-amber">{index}</span>
      <h2 id={`${id}-title`} className="font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

const chip = "rounded-sm border border-border/80 px-2 py-0.5 font-mono text-[11px] text-muted-foreground";

function WorkRow({ w }: { w: WorkItem }) {
  const [open, setOpen] = useState(false);
  const expandable = w.bullets.length > 0 || w.tags.length > 0;
  return (
    <li className="border-b border-border/60">
      <Button variant="ghost"
        onClick={() => expandable && setOpen(!open)}
        aria-expanded={expandable ? open : undefined}
        disabled={!expandable}
        className="h-auto whitespace-normal rounded-none hover:bg-card/40 grid w-full grid-cols-[44px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-0 py-4 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal md:grid-cols-[52px_1.2fr_1.6fr_auto]"
      >
        <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-md bg-foreground/95 p-1 md:h-12 md:w-12">
          {w.logo ? <img src={w.logo} alt={`${w.org} logo`} className="max-h-full max-w-full object-contain" /> : <span className="h-2 w-2 rounded-full bg-background" />}
        </span>
        <span>
          <span className="block font-medium text-foreground">{w.org}</span>
          <span className="block text-sm text-muted-foreground">{w.role}</span>
        </span>
        <span className="hidden text-sm text-muted-foreground md:block">{w.impact}{w.location && <span className="block font-mono text-[11px]">{w.location}</span>}</span>
        <span className="col-start-2 text-left font-mono text-[11px] text-muted-foreground md:col-start-auto md:text-right">
          {w.dates}{expandable && <span className={`ml-2 inline-block transition-transform ${open ? "rotate-45" : ""}`}>+</span>}
        </span>
      </Button>
      {open && expandable && (
        <div className="pb-5 pl-[60px] md:pl-[68px]">
          {w.impact && <p className="mb-2 text-sm text-foreground md:hidden">{w.impact}</p>}
          <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground marker:text-signal">
            {w.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="mt-3 flex flex-wrap gap-1.5">{w.tags.map((t) => <span key={t} className={chip}>{t}</span>)}</div>
        </div>
      )}
    </li>
  );
}

export function Work() {
  const [more, setMore] = useState(false);
  return (
    <section id="work" className="py-8">
      
      <ul className="border-t border-border/60">
        {work.map((w) => <WorkRow key={w.org} w={w} />)}
        {more && workMore.map((w) => <WorkRow key={w.org} w={w} />)}
      </ul>
      <Button variant="ghost" onClick={() => setMore(!more)} className="mt-5 px-0 font-mono text-xs text-signal hover:bg-transparent hover:underline">
        {more ? ui.showLess : `${ui.showMore} (${workMore.length})`}
      </Button>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="py-8">
      
      <div className="space-y-4">
        {publications.map((p) => (
          <article key={p.key} className="rounded-lg border border-border/70 bg-card/60 p-5 md:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-sm px-2 py-0.5 font-mono text-[11px] ${p.status === "published" ? "bg-signal/15 text-signal" : "bg-amber/15 text-amber"}`}>
                {p.status === "published" ? p.venue.split(" (")[0] : ui.inPreparation}
              </span>
              {p.chip && <span className="rounded-sm border border-signal/40 px-2 py-0.5 font-mono text-[11px] text-foreground">{p.chip}</span>}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {p.authors.length > 0 && (
                <>
                  {p.authors.map((a, i) => (
                    <span key={a}>{i > 0 && ", "}{a === "Hwang, E." ? <strong className="font-semibold text-foreground">{a}</strong> : a}</span>
                  ))}{" "}
                </>
              )}
              <span className="font-medium text-foreground">{p.title}</span>. {p.venue}
              {p.publisher ? `, ${p.publisher}` : ""}{p.series ? ` ${p.series}` : ""}{p.year && !p.venue.includes(String(p.year)) ? `, ${p.year}` : ""}.
            </p>
            {p.summary && <p className="mt-2 text-sm text-muted-foreground/90">{p.summary}</p>}
            {(p.note || p.citedBy) && (
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                {p.note}{p.note && p.citedBy ? " · " : ""}{p.citedBy ? `${ui.citedBy} ${p.citedBy}` : ""}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs">
              {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">[{l.label} ↗]</a>)}
              {(
                <Button variant="ghost" className="text-muted-foreground hover:text-signal" onClick={async () => { if (await copyText(toBibtex(p))) toast.success(ui.bibtexCopied); }}>
                  {ui.bibtex}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-muted-foreground"><span className="text-amber">{ui.presentations}</span> {presentations}</p>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-8">
      
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-lg border border-border/70 bg-card/60">
            <img src={p.image} alt={`${p.title} project image`} loading="lazy" className="h-48 w-full object-cover" />
            <div className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-amber">{p.tag}</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
              {p.summary && <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>}
              <dl className="mt-3 space-y-1.5 text-sm">
                {([["problem", p.problem], ["approach", p.approach], ["result", p.result]] as const).filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[72px_1fr] gap-2">
                    <dt className="font-mono text-[11px] leading-5 text-muted-foreground">{k}</dt>
                    <dd className={k === "result" ? "text-signal" : "text-muted-foreground"}>{v}</dd>
                  </div>
                ))}
              </dl>
              {p.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className={chip}>{t}</span>)}</div>}
              {p.links.length > 0 && (
                <div className="mt-4 flex gap-4">
                  {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-signal hover:underline">{l.label}</a>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-8">
      <SectionHead index="04" title={ui.skills} id="skills" />
      <div className="space-y-4">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-2 md:grid-cols-[140px_1fr]">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-amber">{g.group}</p>
            <div className="flex flex-wrap gap-1.5">{g.items.map((s) => <span key={s} className={chip}>{s}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Honors() {
  return (
    <section id="honors" className="py-8">
      
      <ul className="grid gap-x-10 md:grid-cols-2">
        {honors.map((h) => {
          const [name, detail] = h.split(" — ");
          return (
            <li key={h} className="flex justify-between gap-4 border-b border-border/60 py-3 text-sm">
              <span className="text-foreground">{name}</span>
              {detail && <span className="text-right font-mono text-xs text-muted-foreground">{detail}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

