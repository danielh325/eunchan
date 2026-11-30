import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "signal-lite-mode";
type Ctx = { lite: boolean; setLite: (v: boolean) => void; toggle: () => void; webglFailed: () => void };
const LiteCtx = createContext<Ctx | null>(null);

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
function autoLite() {
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 2;
  return reduced || lowEnd || !hasWebGL();
}
function readStored(): boolean | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === null ? null : v === "1";
  } catch {
    return null;
  }
}

export function LiteProvider({ children }: { children: ReactNode }) {
  const [lite, setLiteState] = useState<boolean>(() => readStored() ?? autoLite());
  const setLite = useCallback((v: boolean) => {
    setLiteState(v);
    try { localStorage.setItem(KEY, v ? "1" : "0"); } catch { /* storage unavailable */ }
  }, []);
  const toggle = useCallback(() => setLite(!lite), [lite, setLite]);
  const webglFailed = useCallback(() => setLiteState(true), []);
  useEffect(() => { document.documentElement.dataset.lite = lite ? "on" : "off"; }, [lite]);
  return <LiteCtx.Provider value={{ lite, setLite, toggle, webglFailed }}>{children}</LiteCtx.Provider>;
}

export function useLite() {
  const c = useContext(LiteCtx);
  if (!c) throw new Error("useLite must be used within LiteProvider");
  return c;
}
