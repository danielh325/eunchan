import { useSyncExternalStore } from "react";
import { CHAPTER_COUNT, computeState } from "./schedule";

/** Mutable per-frame state: written by the scroll handler, read in render loops (no React re-renders). */
export const signal = { P: 0, fade: 0, chapter: 0, story: 0 };

const listeners = new Set<() => void>();
export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export const useActiveChapter = () => useSyncExternalStore(subscribe, () => signal.chapter, () => 0);
export const useInStory = () => useSyncExternalStore(subscribe, () => signal.fade < 0.5, () => true);

export function updateFromScroll() {
  const el = document.getElementById("story");
  if (!el) return;
  const vh = window.innerHeight;
  const rect = el.getBoundingClientRect();
  const sectionH = rect.height / CHAPTER_COUNT;
  signal.P = Math.min(CHAPTER_COUNT - 1, Math.max(0, -rect.top / sectionH));
  signal.story = signal.P / (CHAPTER_COUNT - 1);
  const fade = Math.min(1, Math.max(0, (vh - rect.bottom) / (vh * 0.6)));
  const chapter = computeState(signal.P).active;
  const fadeBucket = fade < 0.5;
  const changed = chapter !== signal.chapter || fadeBucket !== signal.fade < 0.5;
  signal.fade = fade;
  signal.chapter = chapter;
  if (changed) listeners.forEach((l) => l());
}

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function scrollToChapter(k: number) {
  const el = document.getElementById("story");
  if (!el) return;
  const sectionH = el.offsetHeight / CHAPTER_COUNT;
  const top = el.getBoundingClientRect().top + window.scrollY + k * sectionH + 2;
  window.scrollTo({ top, behavior: reduced() ? "auto" : "smooth" });
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}
