import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { chapters, ui } from "@/data/content";
import { computeState } from "./schedule";
import { scrollToChapter, signal, useActiveChapter, useInStory } from "./store";
import { Button } from "@/components/ui/button";

const hudBtn = "rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal transition-colors";

export default function Hud() {
  const tRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const active = useActiveChapter();
  const inStory = useInStory();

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
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-[59px] z-50 h-px print:hidden">
        <div ref={barRef} className="h-full origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
      </div>
      <div data-story-hud className="fixed right-[max(20px,calc((100vw-1180px)/2+20px))] top-[68px] z-40 flex items-center gap-3 whitespace-nowrap rounded-md bg-background/70 px-3 py-1.5 text-right font-mono text-[11px] text-muted-foreground backdrop-blur-sm md:right-[max(40px,calc((100vw-1180px)/2+40px))]">
        <span>t = <span ref={tRef} className="text-signal">1000</span> · σ = <span ref={sRef} className="text-foreground">0.00</span></span>
        {inStory && <Link to="/work" className={hudBtn}>{ui.skipStory}</Link>}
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

    </>
  );
}
