import { useEffect, useState } from "react";
import { buildShapes } from "./shapes";
import { loadSpeckleShapes, SCAN_CHAPTERS } from "./speckle";
import { CHAPTER_COUNT } from "./schedule";
import { useActiveChapter, useInStory } from "./store";

const N = 900;
let cache: ReturnType<typeof buildShapes> | null = null;

/** Lite-mode / fallback backdrop: a static SVG of each chapter shape, cross-faded. */
export default function StaticShape({ chapter }: { chapter?: number }) {
  const active = useActiveChapter();
  const current = chapter ?? active;
  const [shapes, setShapes] = useState(() => (cache ??= buildShapes(N)));
  useEffect(() => {
    let alive = true;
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
  const faded = !useInStory();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700" style={{ opacity: faded ? 0.15 : 1 }}>
      {Array.from({ length: CHAPTER_COUNT }, (_, k) => (
        <svg
          key={k}
          viewBox={k === 3 ? "-2.05 -2.05 4.1 4.1" : "-2.8 -2.6 5.6 5.2"}
          className={k === 3 ? "radiograph-lite absolute transition-opacity duration-700" : "absolute inset-y-0 right-0 h-full w-full md:w-[65%] transition-opacity duration-700"}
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
    </div>
  );
}
