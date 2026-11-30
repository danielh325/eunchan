import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { chapters, ui } from "@/data/content";
import { computeState } from "./schedule";
import { scrollToChapter, signal, useActiveChapter, useInStory } from "./store";
import { useLite } from "./lite";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const hudBtn = "rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal transition-colors";

export default function Hud({ onOpenPalette }: { onOpenPalette: () => void }) {
  const tRef = useRef<HTMLSpanElement>(null);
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
      if (sRef.current) sRef.current.textContent = s.sigma.toFixed(2);
      if (barRef.current) barRef.current.style.transform = `scaleX(${signal.story})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <div data-story-hud className="fixed right-[max(20px,calc((100vw-1180px)/2+20px))] top-[68px] z-40 flex w-[240px] max-w-[calc(100vw-40px)] flex-col items-end gap-1 text-right font-mono text-[11px] text-muted-foreground md:right-[max(40px,calc((100vw-1180px)/2+40px))] md:w-[480px]">
        <div className="rounded-md bg-background/70 px-3 py-2 backdrop-blur-sm">
          <div className="space-y-1.5">
            <p className="flex flex-wrap justify-end gap-x-3 gap-y-1">
              <span>sampler · DDIM · 1000 steps</span>
              <span className="whitespace-nowrap">t = <span ref={tRef} className="text-signal">1000</span></span>
              <span className="whitespace-nowrap">σ = <span ref={sRef} className="text-foreground">0.00</span></span>
            </p>
            <p className="flex flex-wrap justify-end gap-x-3 gap-y-1">
              <Button variant="ghost" className={`${hudBtn} h-auto p-0 text-[11px] hover:bg-transparent`} onClick={() => setHowOpen(true)}>how this works ↗</Button>
              <Link className={`${hudBtn} h-auto p-0 text-[11px] hover:bg-transparent`} to="/cv">text version</Link>
              <Button variant="ghost" className={`${hudBtn} h-auto p-0 text-[11px] hover:bg-transparent`} onClick={toggle} aria-pressed={lite}>lite mode: {lite ? "on" : "off"}</Button>
              <Button variant="ghost" className={`${hudBtn} h-auto p-0 text-[11px] hover:bg-transparent`} onClick={onOpenPalette}>⌘K</Button>
            </p>
          </div>
        </div>
        {inStory && (
          <Link to="/work" className="rounded-sm bg-background/70 px-3 py-1 hover:text-foreground">{ui.skipStory}</Link>
        )}
        <div className="h-px w-full overflow-hidden bg-border/40" aria-hidden>
          <div ref={barRef} className="h-full origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>

      {/* Chapter rail */}
      <nav aria-label="Story chapters" className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 transition-opacity md:flex ${inStory ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        {chapters.map((c, k) => (
          <Button variant="ghost"
            key={c.id}
            onClick={() => scrollToChapter(k)}
            aria-label={`Chapter ${k + 1}: ${c.name}`}
            aria-current={active === k ? "step" : undefined}
            className="group h-auto hover:bg-transparent flex items-center justify-end gap-3 rounded-sm py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal"
          >
            <span className="font-mono text-[11px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              t={c.t} · {c.name}
            </span>
            <span className={`block h-px transition-all ${active === k ? "w-6 bg-signal" : "w-3 bg-muted-foreground/60 group-hover:w-5"}`} />
          </Button>
        ))}
      </nav>

      <Dialog open={howOpen} onOpenChange={setHowOpen}>
        <DialogContent className="max-w-lg border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-sans text-2xl">How this works</DialogTitle>
            <DialogDescription className="sr-only">Explanation of the particle animation</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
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
