import { useSyncExternalStore } from "react";
import { CHAPTER_COUNT, computeState } from "./schedule";

/** Mutable per-frame state: written by the scroll handler, read in render loops (no React re-renders). */
export const signal = { P: 0, fade: 0, chapter: 0, story: 0 };

// Imperative DOM readers share the scroll frame. They do no work at rest.
const frameReaders = new Set<() => void>();
export function onStoryFrame(read: () => void) {
  frameReaders.add(read);
  read();
  return () => { frameReaders.delete(read); };
}

const listeners = new Set<() => void>();
export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export const useActiveChapter = () => useSyncExternalStore(subscribe, () => signal.chapter, () => 0);
export const useInStory = () => useSyncExternalStore(subscribe, () => signal.fade < 0.5, () => true);

/** Position in chapters. Chapters differ in height, most of all on phones, so each is measured by its own size. */
export function chapterPosition(sections: { top: number; height: number }[]) {
  let at = 0;
  sections.forEach(({ top, height }, k) => { if (top <= 0 && height) at = k + Math.min(1, -top / height); });
  return Math.min(sections.length - 1, Math.max(0, at));
}
const chapterNodes = (story: HTMLElement) => [...story.querySelectorAll<HTMLElement>(":scope > .chapter")];

export function updateFromScroll() {
  const el = document.getElementById("story");
  if (!el) return;
  const vh = window.innerHeight;
  const rect = el.getBoundingClientRect();
  if (!rect.height) return;
  signal.P = chapterPosition(chapterNodes(el).map((node) => node.getBoundingClientRect()));
  signal.story = signal.P / (CHAPTER_COUNT - 1);
  const fade = Math.min(1, Math.max(0, (vh * 0.86 - rect.bottom) / (vh * 0.55)));
  const chapter = computeState(signal.P).active;
  const fadeBucket = fade < 0.5;
  const changed = chapter !== signal.chapter || fadeBucket !== signal.fade < 0.5;
  signal.fade = fade;
  signal.chapter = chapter;
  frameReaders.forEach((read) => read());
  if (changed) listeners.forEach((l) => l());
}

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function scrollToChapter(k: number) {
  const story = document.getElementById("story");
  const node = story && chapterNodes(story)[k];
  if (!node) return;
  const top = node.getBoundingClientRect().top + window.scrollY + 2;
  window.scrollTo({ top, behavior: reduced() ? "auto" : "smooth" });
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}
