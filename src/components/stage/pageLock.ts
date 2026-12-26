import type { Entry } from "./stageStore";

/** How far the page has carried the canvas, in half screens. The dust shifts by it, so it stays with the page too. */
export const carried = { value: 0 };

/** Did a slot travel with the page, or did it stay put on the screen (fixed, or stuck to an edge)? */
export const travels = (moved: number, scrolled: number) => Math.abs(moved + scrolled) < Math.abs(moved);

const HANGING = { position: "absolute", bottom: "auto", height: "100vh" }; // its own height: an open dialog makes the page body the box it would otherwise fill
const FIXED = { position: "", bottom: "", height: "", transform: "" };
export const release = (host: HTMLElement) => { Object.assign(host.style, FIXED); };

/** The slot that fills most of the screen decides how the canvas hangs. */
function leading(entries: readonly Entry[], height: number) {
  const seen = entries.filter((entry) => entry.onScreen).map((entry) => {
    const { top, bottom, width } = entry.el.getBoundingClientRect();
    return { entry, top, area: Math.max(0, Math.min(bottom, height) - Math.max(top, 0)) * width };
  });
  return seen.sort((a, b) => b.area - a.area)[0];
}

/**
 * The browser scrolls the page without waiting for the 3D, so an object on a fixed canvas trails its place by a frame or two.
 * While the main object belongs to the page, the canvas is attached to the page instead and moves with the scroll itself.
 * Call `look` before drawing and the function it returns after, so nothing is measured twice in a frame.
 */
export function pageLock() {
  let last = { id: -1, y: 0, top: 0, attached: false };
  return (host: HTMLElement, entries: readonly Entry[], height: number) => {
    const y = window.scrollY, lead = leading(entries, height), scrolled = y - last.y;
    const id = lead?.entry.id ?? -1, top = lead?.top ?? 0;
    const attached = !lead ? false : id !== last.id ? lead.entry.view.kind !== "story" : scrolled ? travels(top - last.top, scrolled) : last.attached;
    if (attached && last.attached) carried.value += (2 * scrolled) / height;
    last = { id, y, top, attached };
    return () => { Object.assign(host.style, attached ? { ...HANGING, transform: `translateY(${y}px)` } : FIXED); };
  };
}
