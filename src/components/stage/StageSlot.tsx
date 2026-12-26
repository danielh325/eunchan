import { useEffect, useLayoutEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useLite } from "@/components/signal/lite";
import { clearStage, dragBy, pointer, setHeld, setOnScreen, showOnStage, tapAt, type StageView } from "./stageStore";

const TAP_SLOP = 6; // px of travel that still counts as a click

type Props = { view: StageView; className?: string; fallback?: ReactNode };

/**
 * An empty box in the page that the persistent canvas draws into. It carries the
 * drag and click input; every action it offers also exists as an HTML control.
 */
export default function StageSlot({ view, className = "", fallback }: Props) {
  const { lite } = useLite();
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<{ x: number; y: number; travel: number } | null>(null);

  useLayoutEffect(() => { if (!lite && ref.current) showOnStage(ref.current, view); }, [lite, view]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The story's slot is fixed to the screen, so its section decides whether it can be seen.
    const watched = new IntersectionObserver((seen) => setOnScreen(el, seen[seen.length - 1].isIntersecting), { rootMargin: "120px 0px" });
    watched.observe(el.closest("#story") ?? el);
    return () => { watched.disconnect(); clearStage(el); setHeld(el, false); if (pointer.over === el) pointer.over = null; };
  }, [lite]);

  if (lite) return fallback ? <div className={className} data-stage-fallback>{fallback}</div> : null;

  function move(event: PointerEvent<HTMLElement>) {
    const from = last.current;
    if (!from) return;
    const dx = event.clientX - from.x, dy = event.clientY - from.y;
    last.current = { x: event.clientX, y: event.clientY, travel: from.travel + Math.abs(dx) + Math.abs(dy) };
    dragBy(event.currentTarget, dx, dy);
  }
  function release(event: PointerEvent<HTMLElement>, tapped: boolean) {
    const from = last.current;
    last.current = null;
    setHeld(event.currentTarget, false);
    if (tapped && from && from.travel < TAP_SLOP) tapAt(event.currentTarget, event.clientX, event.clientY);
  }

  return (
    <div
      ref={ref} aria-hidden data-stage-slot={view.kind}
      className={`cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        last.current = { x: event.clientX, y: event.clientY, travel: 0 };
        setHeld(event.currentTarget, true);
      }}
      onPointerMove={move}
      onPointerUp={(event) => release(event, true)}
      onPointerCancel={(event) => release(event, false)}
      onPointerEnter={(event) => { pointer.over = event.currentTarget; }}
      onPointerLeave={() => { pointer.over = null; }}
    />
  );
}
