import { createContext, useCallback, useContext, useLayoutEffect, useState, type ReactNode } from "react";

const KEY = "signal-lite-mode";
type Ctx = { lite: boolean; motionEnabled: boolean; setLite: (v: boolean) => void; toggle: () => void; webglFailed: () => void };
const LiteCtx = createContext<Ctx | null>(null);

let webgl: boolean | undefined;
function hasWebGL() {
  return webgl ??= testWebGL();
}
function testWebGL() {
  try {
    const c = document.createElement("canvas");
    const context = c.getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!context;
  } catch {
    return false;
  }
}
function autoLite() {
  const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 2;
  return lowEnd || !hasWebGL();
}
function readStored(): boolean | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === null ? null : v === "1";
  } catch {
    return null;
  }
}

const motionQuery = () => typeof window === "undefined" ? undefined : window.matchMedia?.("(prefers-reduced-motion: reduce)");
/** Whether this visitor starts without 3D. The pre-rendered pages are always built with it. */
export const startsLite = () => typeof window !== "undefined" && (readStored() ?? (!!motionQuery()?.matches || autoLite()));

export function LiteProvider({ children }: { children: ReactNode }) {
  const [media] = useState(motionQuery);
  const [reduced, setReduced] = useState(!!media?.matches);
  const [override, setLiteState] = useState(readStored);
  const [automatic, setAutomatic] = useState(() => override === null && !reduced && startsLite());
  const lite = override ?? (reduced || automatic);
  useLayoutEffect(() => {
    const onChange = () => {
      if (!media?.matches && override === null) setAutomatic(autoLite());
      setReduced(!!media?.matches);
    };
    media?.addEventListener("change", onChange);
    return () => media?.removeEventListener("change", onChange);
  }, [media, override]);
  const setLite = useCallback((v: boolean) => {
    setLiteState(v);
    try { localStorage.setItem(KEY, v ? "1" : "0"); } catch { /* storage unavailable */ }
  }, []);
  const toggle = useCallback(() => setLite(!lite), [lite, setLite]);
  const webglFailed = useCallback(() => setLiteState(true), []);
  useLayoutEffect(() => { document.documentElement.dataset.lite = lite ? "on" : "off"; }, [lite]);
  return <LiteCtx.Provider value={{ lite, motionEnabled: !lite && !reduced, setLite, toggle, webglFailed }}>{children}</LiteCtx.Provider>;
}

export function useLite() {
  const c = useContext(LiteCtx);
  if (!c) throw new Error("useLite must be used within LiteProvider");
  return c;
}
