import { toast } from "sonner";
import { presentations, projects, publications, ui, toBibtex } from "@/data/content";
import { copyText } from "./useCopyEmail";
import { Button } from "@/components/ui/button";

const chip = "rounded-sm border border-border px-2 py-1 text-sm text-muted-foreground";

export function Research() {
  return (
    <section id="research" className="record-section">
      
      <div className="space-y-4">
        {publications.map((p) => (
          <article key={p.key} className="rounded-lg border border-border bg-card p-5 md:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-sm px-2 py-0.5 font-mono text-sm ${p.status === "published" ? "bg-signal/15 text-signal" : "bg-amber/15 text-amber"}`}>
                {p.status === "published" ? p.venue.split(" (")[0] : ui.inPreparation}
              </span>
              {p.chip && <span className="rounded-sm border border-signal/40 px-2 py-0.5 font-mono text-sm text-foreground">{p.chip}</span>}
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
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
            {p.summary && <p className="mt-2 text-base text-muted-foreground">{p.summary}</p>}
            {(p.note || p.citedBy) && (
              <p className="mt-2 font-mono text-sm text-muted-foreground">
                {p.note}{p.note && p.citedBy ? " · " : ""}{p.citedBy ? `${ui.citedBy} ${p.citedBy}` : ""}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-sm">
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
      <p className="mt-6 font-mono text-sm text-muted-foreground"><span className="text-amber">{ui.presentations}</span> {presentations}</p>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="record-section">
      
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={p.image} alt={`${p.title} project image`} loading="lazy" className="h-48 w-full object-cover" />
            <div className="p-5">
              <p className="font-mono text-sm uppercase tracking-[0.15em] text-amber">{p.tag}</p>
              <h3 className="mt-1 font-serif text-3xl">{p.title}</h3>
              {p.summary && <p className="mt-3 text-base text-muted-foreground">{p.summary}</p>}
              <dl className="mt-3 space-y-1.5 text-base">
                {([["problem", p.problem], ["approach", p.approach], ["result", p.result]] as const).filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[85px_minmax(0,1fr)] gap-2">
                    <dt className="font-mono text-sm leading-5 text-muted-foreground">{k}</dt>
                    <dd className={k === "result" ? "text-signal" : "text-muted-foreground"}>{v}</dd>
                  </div>
                ))}
              </dl>
              {p.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className={chip}>{t}</span>)}</div>}
              {p.links.length > 0 && (
                <div className="mt-4 flex gap-4">
                  {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-signal hover:underline">{l.label}</a>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

