import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { chapters, navSections, site } from "@/data/content";
import { computeState } from "./schedule";
import { scrollToChapter, scrollToId, signal, useActiveChapter, useInStory } from "./store";
import { useLite } from "./lite";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const hudBtn = "rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal transition-colors";

export default function Hud({ onOpenPalette }: { onOpenPalette: () => void }) {
  const tRef = useRef<HTMLSpanElement>(null);
  const tMobRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const active = useActiveChapter();
  const inStory = useInStory();
  const { lite, toggle } = useLite();
  const [howOpen, setHowOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const s = computeState(signal.P);
      const t = String(s.t).padStart(4, " ");
      if (tRef.current) tRef.current.textContent = t;
      if (tMobRef.current) tMobRef.current.textContent = String(s.t);
      if (sRef.current) sRef.current.textContent = s.sigma.toFixed(2);
      if (barRef.current) barRef.current.style.transform = `scaleX(${signal.story})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-start justify-between gap-4 bg-gradient-to-b from-background via-background/85 to-transparent px-4 pb-8 pt-4 md:px-6">
          <div className="space-y-1.5">
            <p className="hidden whitespace-pre md:block">
              sampler · DDIM · 1000 steps   t = <span ref={tRef} className="text-signal">1000</span>   σ = <span ref={sRef} className="text-foreground">0.00</span>
            </p>
            <p className="md:hidden">t = <span ref={tMobRef} className="text-signal">1000</span></p>
            <p className="hidden flex-wrap gap-x-3 gap-y-1 md:flex">
              <button className={hudBtn} onClick={() => setHowOpen(true)}>how this works ↗</button>
              <Link className={hudBtn} to="/cv">text version</Link>
              <button className={hudBtn} onClick={toggle} aria-pressed={lite}>lite mode: {lite ? "on" : "off"}</button>
              <button className={hudBtn} onClick={onOpenPalette}>⌘K</button>
            </p>
          </div>
          <nav aria-label="Primary" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 md:gap-x-4">
            {navSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); scrollToId(s.id); }} className={hudBtn}>
                {s.label}
              </a>
            ))}
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className={`${hudBtn} text-signal`}>Résumé ↗</a>
            <button className={`${hudBtn} md:hidden`} onClick={toggle} aria-pressed={lite}>lite: {lite ? "on" : "off"}</button>
          </nav>
        </div>
      </header>

      {/* Chapter rail */}
      <nav aria-label="Story chapters" className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 transition-opacity md:flex ${inStory ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        {chapters.map((c, k) => (
          <button
            key={c.id}
            onClick={() => scrollToChapter(k)}
            aria-label={`Chapter ${k + 1}: ${c.name}`}
            aria-current={active === k ? "step" : undefined}
            className="group flex items-center justify-end gap-3 rounded-sm py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal"
          >
            <span className="font-mono text-[11px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              t={c.t} · {c.name}
            </span>
            <span className={`block h-px transition-all ${active === k ? "w-6 bg-signal" : "w-3 bg-muted-foreground/60 group-hover:w-5"}`} />
          </button>
        ))}
      </nav>

      {inStory && (
        <a
          href="#work"
          onClick={(e) => { e.preventDefault(); scrollToId("work"); }}
          className="fixed bottom-5 left-4 z-40 font-mono text-[11px] text-muted-foreground hover:text-foreground md:left-6"
        >
          Skip story →
        </a>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 h-px bg-border/40">
        <div ref={barRef} className="h-full origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
      </div>

      <Dialog open={howOpen} onOpenChange={setHowOpen}>
        <DialogContent className="max-w-lg border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">How this works</DialogTitle>
            <DialogDescription className="sr-only">Explanation of the particle animation</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              There is one particle cloud: a single <code className="font-mono text-foreground">THREE.Points</code> with 12,000 points (5,000 on phones).
              Each chapter has a precomputed target point cloud — globe, hand, X-ray, helix, abdominal CT, mouse micro-CT, name — built once on load.
            </p>
            <p>
              Scroll position maps linearly to a timestep t from 1000 to 0. Between chapters k and k+1, the vertex shader receives both
              targets as attributes and interpolates <code className="font-mono text-foreground">mix(from, to, ease(f))</code>, then adds
              per-particle Gaussian noise scaled by σ(f) = 0.75·sin(πf)^0.7 — so every transition visibly re-noises and then denoises.
            </p>
            <p>No per-frame JavaScript loops over particles: the CPU only updates a few uniforms. It's DDIM-flavoured, not a trained model.</p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
