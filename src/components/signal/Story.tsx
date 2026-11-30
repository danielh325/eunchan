import { GraduationCap } from "lucide-react";
import { chapters, site, ui, type Chapter } from "@/data/content";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCopyEmail } from "./useCopyEmail";

export const btnPrimary =
  "inline-flex items-center gap-2 rounded-full bg-button-primary px-5 py-2.5 font-mono text-xs font-medium text-button-primary-foreground transition-colors hover:bg-button-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background";
export const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal";

export function ContactRow({ primaryWork = false }: { primaryWork?: boolean }) {
  const { copied, copy } = useCopyEmail();
  return (
    <div className="flex flex-wrap gap-2.5">
      {primaryWork && <Button asChild className="font-mono text-xs"><Link to="/work">{ui.viewWork}</Link></Button>}
      <Button asChild variant={primaryWork ? "outline" : "default"} className="font-mono text-xs"><a href={site.resume} target="_blank" rel="noopener noreferrer">{ui.resumePdf}</a></Button>
      <Button asChild variant="outline" className="font-mono text-xs"><a href={site.github} target="_blank" rel="noopener noreferrer">{ui.github}</a></Button>
      <Button asChild variant="outline" className="font-mono text-xs"><a href={site.linkedin} target="_blank" rel="noopener noreferrer">{ui.linkedin}</a></Button>
      <Button asChild variant="outline" className="font-mono text-xs"><a href={site.scholar} target="_blank" rel="noopener noreferrer"><GraduationCap aria-hidden />{ui.scholar}</a></Button>
      <Button onClick={copy} variant="outline" className="h-auto min-h-10 max-w-full whitespace-normal break-all font-mono text-xs" aria-live="polite">{copied ? ui.copied : `${ui.email} · ${site.email}`}</Button>
    </div>
  );
}

function Metrics({ c }: { c: Chapter }) {
  return (
    <dl className="mt-6 inline-grid grid-flow-col gap-6 rounded-md border border-border/70 bg-background/60 px-4 py-3">
      {c.metrics.map((m) => (
        <div key={m.label}>
          <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{m.label}</dt>
          <dd className="mt-1 font-mono text-lg text-signal">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ChapterPanel({ c, k }: { c: Chapter; k: number }) {
  const isHero = k === 0;
  const isLast = k === chapters.length - 1;
  return (
    <section aria-labelledby={`ch-${c.id}`} className="relative h-[200svh]">
      <div className="sticky top-28 flex min-h-[calc(100svh-112px)] items-end pt-[34svh] md:top-32 md:min-h-[calc(100svh-128px)] md:items-center md:pt-0">
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background via-background/75 to-transparent md:block md:w-[60%]" />
        <div className="relative z-10 mx-3 mb-10 w-full rounded-lg border border-border/60 bg-background/80 p-5 backdrop-blur-md md:mx-0 md:mb-0 md:w-[44%] md:rounded-none md:border-0 md:bg-transparent md:py-6 md:pl-12 md:pr-0 md:backdrop-blur-none lg:pl-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">{c.kicker}</p>
          {isHero ? (
            <>
              <h1 id={`ch-${c.id}`} className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
                {site.name}
              </h1>
              <p className="mt-5 max-w-md font-display text-2xl text-foreground md:text-3xl">{site.positioning}</p>
              <p className="mt-2 max-w-md text-base text-muted-foreground md:text-lg">{site.tagline}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{site.credentials}</p>
              <div className="mt-7"><ContactRow primaryWork /></div>
              <p className="mt-8 hidden font-mono text-[11px] text-muted-foreground md:block">scroll to denoise ↓</p>
            </>
          ) : (
            <>
              <h2 id={`ch-${c.id}`} className={`mt-3 font-display font-bold leading-tight tracking-tight ${isLast ? "text-4xl md:text-6xl lg:text-7xl" : "text-3xl md:text-5xl"}`}>{c.heading}</h2>
              <div className={`mt-4 max-w-md space-y-3 leading-relaxed ${isLast ? "text-lg text-foreground/85 md:text-xl" : "text-sm text-muted-foreground md:text-base"}`}>
                {c.body.map((b) => <p key={b}>{b}</p>)}
              </div>
              {c.thumbs && (
                <div className="mt-5 flex gap-2">
                  {c.thumbs.map((t, i) => (
                    <img key={t.alt} src={t.src} alt={t.alt} loading="lazy" className={`rounded-md border border-border/60 object-cover ${i === 0 ? "h-20 w-28 md:h-28 md:w-40" : "h-20 w-16 md:h-28 md:w-24"}`} />
                  ))}
                </div>
              )}
              {c.links && (
                <div className="mt-4 flex gap-4">
                  {c.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-signal underline-offset-4 hover:underline">{l.label}</a>
                  ))}
                </div>
              )}
              {c.narrative && <p className="mt-5 max-w-md text-[15px] italic leading-relaxed text-foreground/75 md:text-[17px]">{c.narrative}</p>}
              
              <div className="hidden md:block"><Metrics c={c} /></div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Story() {
  return (
    <div id="story" className="relative">
      {chapters.map((c, k) => <ChapterPanel key={c.id} c={c} k={k} />)}
    </div>
  );
}
