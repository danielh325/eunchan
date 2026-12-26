import { describe, expect, it } from "vitest";
import { carried, pageLock, travels } from "./pageLock";
import type { Entry } from "./stageStore";

const slot = (id: number, kind: "hand" | "story", top: () => number) => ({
  id, onScreen: true, view: { kind }, el: { getBoundingClientRect: () => ({ top: top(), bottom: top() + 400, width: 500 }) },
}) as unknown as Entry;
const scrollTo = (y: number) => Object.defineProperty(window, "scrollY", { value: y, configurable: true });

describe("attaching the canvas to the page", () => {
  it("tells a slot that scrolls from one that stays on the screen", () => {
    expect(travels(-120, 120)).toBe(true);
    expect(travels(0, 120)).toBe(false);
  });

  it("carries the canvas along with a slot in the page and lets go when the slot sticks", () => {
    let top = 300;
    const host = document.createElement("div"), look = pageLock(), entries = [slot(1, "hand", () => top)], before = carried.value;
    scrollTo(0); look(host, entries, 800)();
    scrollTo(100); top = 200; look(host, entries, 800)();
    expect(host.style.transform).toBe("translateY(100px)");
    expect(carried.value - before).toBeCloseTo(0.25);
    scrollTo(200); look(host, entries, 800)(); // stuck: the page moved, the slot did not
    expect([host.style.position, host.style.transform]).toEqual(["", ""]);
  });

  it("leaves the home story's canvas fixed to the screen", () => {
    const host = document.createElement("div");
    scrollTo(50); pageLock()(host, [slot(2, "story", () => 0)], 800)();
    expect(host.style.position).toBe("");
  });
});
