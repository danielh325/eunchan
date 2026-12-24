import { useEffect, useRef, useState } from "react";
import { buildShapes, nameFont, nameShape } from "./shapes";
import { loadSpeckleShapes, SCAN_CHAPTERS } from "./speckle";
import { CHAPTER_COUNT, closingState } from "./schedule";
import { onStoryFrame, signal, useActiveChapter } from "./store";

const N = 900;
let cache: ReturnType<typeof buildShapes> | null = null;

/** Lite-mode / fallback backdrop: a static SVG of each chapter shape, cross-faded. */
export default function StaticShape({ chapter }: { chapter?: number }) {
  const active = useActiveChapter();
  const current = chapter ?? active;
  const [shapes, setShapes] = useState(() => (cache ??= buildShapes(N)));
  const closingShape = shapes[0];
  const wrap = useRef<HTMLDivElement>(null);
  const last = useRef<SVGSVGElement>(null);
  const closing = useRef<SVGSVGElement>(null);
  useEffect(() => onStoryFrame(() => {
    const state = closingState(signal.fade);
    if (wrap.current) wrap.current.style.opacity = String(state.opacity);
    if (last.current) last.current.style.opacity = String(current === 7 ? 1 - state.mix : 0);
    if (closing.current) closing.current.style.opacity = String(state.mix);
  }), [current]);

  useEffect(() => {
    let alive = true;
    document.fonts?.load(nameFont()).then(() => {
      if (!alive) return;
      const name = nameShape(N);
      setShapes((previous) => {
        const next = [...previous];
        next[7] = name;
        cache = next;
        return next;
      });
    }).catch(() => { /* Keep the fallback face. */ });
    loadSpeckleShapes(N).then((scans) => {
      if (!alive || !scans) return;
      setShapes((previous) => {
        const next = [...previous];
        scans.forEach((shape, i) => { next[SCAN_CHAPTERS[i]] = shape; });
        cache = next;
        return next;
      });
    });
    return () => { alive = false; };
  }, []);
  return (
    <div ref={wrap} aria-hidden className="pointer-events-none fixed inset-0 z-0" data-static-scene>
      {Array.from({ length: CHAPTER_COUNT }, (_, k) => (
        <svg
          key={k}
          ref={k === 7 ? last : undefined}
          viewBox={k === 4 ? "-2.05 -2.05 4.1 4.1" : "-2.8 -2.6 5.6 5.2"}
          className={k === 4 ? "radiograph-lite absolute transition-opacity duration-300 motion-reduce:transition-none" : "absolute inset-y-0 right-0 h-full w-full md:w-[65%] transition-opacity duration-300 motion-reduce:transition-none"}
          style={{ opacity: k === current ? 1 : 0 }}
        >
          {k === current || Math.abs(k - current) === 1
            ? Array.from({ length: N }, (_, i) => {
                const p = shapes[k].pos, c = shapes[k].col;
                const rgb = `rgb(${Math.min(255, c[i * 3] * 255) | 0},${Math.min(255, c[i * 3 + 1] * 255) | 0},${Math.min(255, c[i * 3 + 2] * 255) | 0})`;
                return <circle key={i} cx={p[i * 3]} cy={-p[i * 3 + 1]} r={0.008 + shapes[k].lum[i] * 0.01} fill={rgb} opacity={0.85} />;
              })
            : null}
        </svg>
      ))}
      <svg ref={closing} viewBox="-2.8 -2.6 5.6 5.2" className="absolute inset-y-0 right-0 h-full w-full md:w-[65%]" opacity="0" data-closing-speckle>
        {Array.from({ length: N }, (_, i) => {
          const p = closingShape.pos, c = closingShape.col;
          return <circle key={i} cx={p[i * 3]} cy={-p[i * 3 + 1]} r={0.008 + closingShape.lum[i] * 0.01} fill={`rgb(${c[i * 3] * 255},${c[i * 3 + 1] * 255},${c[i * 3 + 2] * 255})`} opacity={0.85} />;
        })}
      </svg>
    </div>
  );
}
