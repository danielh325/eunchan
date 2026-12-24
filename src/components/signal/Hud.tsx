import { useEffect, useRef } from "react";
import { chapters, ui } from "@/data/content";
import { computeState } from "./schedule";
import { onStoryFrame, scrollToChapter, signal, useActiveChapter, useInStory } from "./store";

/** Reading position: a hairline under the header and, on wide screens, a named chapter index. */
export default function Hud() {
  const time = useRef<HTMLSpanElement>(null);
  const noise = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const active = useActiveChapter();
  const inStory = useInStory();

  useEffect(() => onStoryFrame(() => {
    const state = computeState(signal.P);
    if (time.current) time.current.textContent = String(state.t);
    if (noise.current) noise.current.textContent = state.sigma.toFixed(2);
    if (bar.current) bar.current.style.transform = `scaleX(${signal.story})`;
  }), [inStory]);

  return <>
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] print:hidden"><div ref={bar} className="h-full origin-left bg-kicker" style={{ transform: "scaleX(0)" }} /></div>
    {inStory && <nav aria-label={ui.storyChapters} className="story-index">
      <ol>{chapters.map((chapter, k) => (
        <li key={chapter.id}><button type="button" onClick={() => scrollToChapter(k)} aria-label={`${ui.chapter} ${k + 1} · ${chapter.name}`} aria-current={active === k ? "step" : undefined}>{chapter.name}</button></li>
      ))}</ol>
      <p aria-hidden className="mt-3 font-mono text-[11px] text-muted-foreground">{ui.timeLabel} <span ref={time} /> · {ui.noiseLabel} <span ref={noise} /></p>
    </nav>}
  </>;
}
