import { useSyncExternalStore } from "react";

export type ScanWindow = "lung" | "bone" | "soft";
export type Word = { label: string; group: string };
export type FlightPhoto = { id: string; image: string; label: string; aspect: number };
export type DrumCard = { id: string; image: string; label: string; colour: string };
export type StageView =
  | { kind: "story"; gripped: boolean; onGrip: () => void }
  | { kind: "career"; selected: string; onPick: (id: string) => void }
  | { kind: "volume"; slice: number; window: ScanWindow }
  | { kind: "hand" }
  | { kind: "helix" }
  | { kind: "words"; words: Word[]; active: string | null; onPick: (group: string) => void }
  | { kind: "flight"; photos: FlightPhoto[]; onPick: (id: string) => void; onActive: (index: number) => void }
  | { kind: "drum"; cards: DrumCard[]; active: number; onActive: (index: number) => void; onOpen: (index: number) => void; onReady: () => void }
  | { kind: "medal"; image: string };

export type Entry = { id: number; el: HTMLElement; view: StageView; onScreen: boolean };
let entries: readonly Entry[] = [];
let nextId = 0;
let drawn = entries; // the entries the canvas may draw now
let heldFrom = Infinity;
const listeners = new Set<() => void>();
const publish = () => { drawn = entries.filter((entry) => entry.id < heldFrom); listeners.forEach((listener) => listener()); };
const set = (next: readonly Entry[]) => { entries = next; publish(); };
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

/** Every HTML slot the single persistent canvas draws into, with whether it can be seen right now. */
export const useStageEntries = () => useSyncExternalStore(subscribe, () => drawn, () => drawn);
/** Building a scene stops the page for a moment, so new ones wait until the page change has finished moving. */
export function holdStage() { heldFrom = nextId; return () => { heldFrom = Infinity; publish(); }; }
export function showOnStage(el: HTMLElement, view: StageView) {
  set(entries.some((entry) => entry.el === el)
    ? entries.map((entry) => entry.el === el ? { ...entry, view } : entry)
    : [...entries, { id: nextId++, el, view, onScreen: true }]);
}
export function setOnScreen(el: HTMLElement, onScreen: boolean) {
  if (entries.some((entry) => entry.el === el && entry.onScreen !== onScreen)) set(entries.map((entry) => entry.el === el ? { ...entry, onScreen } : entry));
}
export function clearStage(el: HTMLElement) { if (entries.some((entry) => entry.el === el)) set(entries.filter((entry) => entry.el !== el)); }

/** Pointer input collected by each slot and consumed once per frame by the scene that lives there. */
type Input = { dx: number; dy: number; held: boolean };
const inputs = new WeakMap<HTMLElement, Input>();
const inputOf = (el: HTMLElement) => {
  const known = inputs.get(el);
  if (known) return known;
  const made = { dx: 0, dy: 0, held: false };
  inputs.set(el, made);
  return made;
};
export const pointer: { x: number; y: number; over: HTMLElement | null } = { x: -1e4, y: -1e4, over: null };
export const isHeld = (el: HTMLElement) => inputOf(el).held;
export function dragBy(el: HTMLElement, dx: number, dy: number) { const input = inputOf(el); input.dx += dx; input.dy += dy; }
export function setHeld(el: HTMLElement, held: boolean) { inputOf(el).held = held; }
export function takeDrag(el: HTMLElement) {
  const input = inputOf(el), taken = { dx: input.dx, dy: input.dy };
  input.dx = 0; input.dy = 0;
  return taken;
}

type Tap = (clientX: number, clientY: number) => void;
const taps = new Map<HTMLElement, Tap>();
export const onTap = (el: HTMLElement, tap: Tap) => { taps.set(el, tap); return () => { if (taps.get(el) === tap) taps.delete(el); }; };
export const tapAt = (el: HTMLElement, x: number, y: number) => taps.get(el)?.(x, y);
