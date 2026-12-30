import type { Entry } from "./stageStore";

/** How far the page has carried the canvas, in half screens. The dust shifts by it, so it stays with the page too. */
export const carried = { value: 0 };

/** Did a slot travel with the page, or did it stay put on the screen (fixed, or stuck to an edge)? */
export const travels = (moved: number, scrolled: number) => Math.abs(moved + scrolled) < Math.abs(moved);

const HANGING = { position: "absolute", bottom: "auto", height: "100vh" }; // its own height: an open dialog makes the page body the box it would otherwise fill
const FIXED = { position: "", bottom: "", height: "", transform: "" };
export const release = (host: HTMLElement) => { Object.assign(host.style, FIXED); };
const keepPosition = () => {};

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
    const y = window.scrollY, scrolled = y - last.y;
    // The home slot is fixed to the viewport and has no page position to track.
    const lead = entries.length === 1 && entries[0].view.kind === "story" ? undefined : leading(entries, height);
    const id = lead?.entry.id ?? -1, top = lead?.top ?? 0;
    const attached = !lead ? false : id !== last.id ? lead.entry.view.kind !== "story" : scrolled ? travels(top - last.top, scrolled) : last.attached;
    if (attached && last.attached) carried.value += (2 * scrolled) / height;
    const wasAttached = last.attached;
    last = { id, y, top, attached };
    if (attached !== wasAttached) {
      return attached
        ? () => { Object.assign(host.style, HANGING, { transform: `translateY(${y}px)` }); }
        : () => release(host);
    }
    if (attached && scrolled) return () => { host.style.transform = `translateY(${y}px)`; };
    return keepPosition;
  };
}
