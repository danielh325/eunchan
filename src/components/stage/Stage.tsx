import { Component, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ANCHORS } from "@/components/signal/shapes";
import { particleCountForDevice } from "@/components/signal/schedule";
import { useLite } from "@/components/signal/lite";
import Career from "./Career";
import Drum from "./Drum";
import Dust from "./Dust";
import Exhibit from "./Exhibit";
import Flight from "./Flight";
import Medal from "./Medal";
import ParticleStory from "./ParticleStory";
import Volume from "./Volume";
import Words from "./Words";
import { addAfterEffect, addEffect, advance, createRoot, invalidate } from "./glRoot";
import { pageLock, release } from "./pageLock";
import { DPR_CAPS, MAX_PIXELS, mobileQuality, median, nextQuality, startingQuality, type Quality } from "./quality";
import { pointer, useStageEntries, type Entry } from "./stageStore";
import { CAMERA_Z, FOV, Studio, Warm } from "./studio";

const WINDOW = 40; // frames per quality decision
const IGNORE_MS = 250; // a gap this long is a tab switch, not a slow frame

class GLBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const SOONEST_MS = 10; // a 120 Hz screen draws every second frame: the same movement, with half the graphics chip left for scrolling
const ADDRESS_BAR = 160; // px; a phone hiding its address bar is not a new window size

const pixelRatio = (level: number) => Math.min(window.devicePixelRatio || 1, DPR_CAPS[level], Math.sqrt(MAX_PIXELS / (window.innerWidth * window.innerHeight)));

/** Lowers the resolution when frames run slow, and drops the page's blur effects as a last step. */
function Governor({ scene, initial, onLevel }: { scene: string; initial: Quality; onLevel: (level: number) => void }) {
  const setDpr = useThree((state) => state.setDpr);
  const quality = useRef(initial);
  const frames = useRef<number[]>([]);
  // A different scene costs a different amount, so it is measured afresh at the current level.
  useEffect(() => { quality.current = { ...quality.current, settled: false, before: null }; frames.current = []; }, [scene]);
  useFrame((_, delta) => {
    if (quality.current.settled || delta * 1000 > IGNORE_MS) return;
    frames.current.push(delta * 1000);
    if (frames.current.length < WINDOW) return;
    const typical = median(frames.current), next = nextQuality(quality.current, typical);
    frames.current = [];
    if (next.level !== quality.current.level) { setDpr(pixelRatio(next.level)); onLevel(next.level); }
    if (next.settled && next.level === DPR_CAPS.length - 1) document.documentElement.dataset.perf = "low";
    quality.current = next;
  });
  return null;
}

/** Shadows are drawn from a second full pass over every object; every other frame is enough for them. */
function Shadows() {
  const { gl } = useThree();
  const odd = useRef(false);
  useEffect(() => { gl.shadowMap.autoUpdate = false; }, [gl]);
  useFrame(() => { odd.current = !odd.current; if (odd.current) gl.shadowMap.needsUpdate = true; });
  return null;
}

function Scene({ entry, motion, children }: { entry: Entry; motion: boolean; children?: ReactNode }) {
  const { el, view, onScreen } = entry;
  if (view.kind === "story") return <>{children}</>;
  return <Warm show={onScreen}>
    {view.kind === "career" && <Career el={el} selected={view.selected} onPick={view.onPick} motion={motion} />}
    {view.kind === "volume" && <Volume el={el} slice={view.slice} window={view.window} motion={motion} />}
    {(view.kind === "hand" || view.kind === "helix") && <Exhibit el={el} object={view.kind} motion={motion} />}
    {view.kind === "words" && <Words el={el} words={view.words} active={view.active} onPick={view.onPick} motion={motion} />}
    {view.kind === "flight" && <Flight key={view.photos.map((photo) => photo.id).join()} el={el} photos={view.photos} onPick={view.onPick} onActive={view.onActive} motion={motion} />}
    {view.kind === "drum" && <Drum el={el} cards={view.cards} active={view.active} onActive={view.onActive} onOpen={view.onOpen} onReady={view.onReady} motion={motion} />}
    {view.kind === "medal" && <Medal el={el} image={view.image} motion={motion} />}
  </Warm>;
}

/** The one WebGL canvas. It outlives navigation; pages lend it slots to draw into. */
export default function Stage({ page }: { page: string }) {
  const { motionEnabled: motion, webglFailed } = useLite();
  const entries = useStageEntries();
  const wrap = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const root = useRef<ReturnType<typeof createRoot> | null>(null);
  const count = useMemo(() => particleCountForDevice(window.innerWidth, navigator.hardwareConcurrency ?? 8), []);
  const [awake, setAwake] = useState(() => !document.hidden);
  const [mobile] = useState(() => window.matchMedia("(pointer: coarse) and (max-width: 768px), (pointer: coarse) and (max-height: 500px)").matches);
  const initial = mobile ? mobileQuality : startingQuality;
  const [level, setLevel] = useState(initial.level);
  const [size, setSize] = useState({ width: 0, height: 0, top: 0, left: 0 });

  useEffect(() => {
    const onVisibility = () => setAwake(!document.hidden);
    const onMove = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("pointermove", onMove); };
  }, []);

  // The canvas is made here rather than in JSX because a WebGL root can only be created once per element.
  useLayoutEffect(() => {
    const host = wrap.current;
    if (!host) return;
    const canvas = document.createElement("canvas");
    canvas.style.display = "block";
    host.prepend(canvas);
    const lost = (event: Event) => { event.preventDefault(); webglFailed(); };
    canvas.addEventListener("webglcontextlost", lost);
    root.current = createRoot(canvas);
    const measure = () => setSize((was) => {
      const width = host.clientWidth, height = host.clientHeight, touch = window.matchMedia("(pointer: coarse)").matches;
      return width === was.width && Math.abs(height - was.height) < (touch ? ADDRESS_BAR : 1) ? was : { width, height, top: 0, left: 0 };
    });
    const resized = new ResizeObserver(measure);
    resized.observe(host);
    measure();
    return () => {
      resized.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      root.current?.unmount();
      root.current = null;
      canvas.remove();
    };
  }, [webglFailed]);

  const story = entries.find((entry) => entry.view.kind === "story");
  const live = awake && size.width > 0 && entries.some((entry) => entry.onScreen);
  const covered = entries.some((entry) => entry.onScreen && entry !== story);

  useLayoutEffect(() => {
    if (!root.current || !size.width) return;
    try {
      root.current.configure({
        size, dpr: pixelRatio(level),
        // A change draws one frame, and with something to look at the loop below draws steadily. A hidden tab draws nothing.
        frameloop: awake ? "demand" : "never",
        camera: { position: [0, 0, CAMERA_Z], fov: FOV, near: 1, far: 40 },
        gl: { antialias: !mobile, alpha: true, powerPreference: "high-performance" },
        shadows: mobile ? false : "soft",
        onCreated: ({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
          gl.setClearColor(0x000000, 0);
          gl.debug.checkShaderErrors = import.meta.env.DEV; // asking makes the page wait for the graphics chip
        },
      });
    } catch { webglFailed(); return; }
    root.current.render(
      <GLBoundary onFail={webglFailed}>
        <Studio />
        <Governor scene={page} initial={initial} onLevel={setLevel} />
        {!mobile && <Shadows />}
        {!story && page !== "awards" && <Dust stir={page} motion={motion} />}
        {entries.map((entry) => (
          <Scene key={`${entry.id}-${entry.view.kind}`} entry={entry} motion={motion}>
            {entry.view.kind === "story" && <ParticleStory el={entry.el} shown={entry.onScreen && !covered} count={count} renderVolumes={!mobile} gripped={entry.view.gripped} onGrip={entry.view.onGrip} motionEnabled={motion} wrap={wrap} labels={labels} />}
          </Scene>
        ))}
      </GLBoundary>,
    );
  });

  const shown = useRef(entries);
  shown.current = entries;
  useEffect(() => {
    const host = wrap.current;
    if (!host || !live) return;
    const look = pageLock();
    let frame = 0, last = 0, hang = () => {};
    const measured = addEffect(() => { hang = look(host, shown.current, size.height); }), placed = addAfterEffect(() => hang());
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < SOONEST_MS) return;
      last = now;
      advance(now);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      measured(); placed();
      release(host);
      invalidate(); // one last picture, without what has just left
    };
  }, [live, size.height]);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none fixed inset-0 z-[1] print:hidden" data-stage={entries[0]?.view.kind ?? "idle"}>
      {story && <div className="absolute inset-0 overflow-hidden">
        {ANCHORS.map((anchor, i) => (
          <span key={i} ref={(el) => (labels.current[i] = el)} className={`stage-label ${anchor.chapter === 5 ? "pl-7" : "pl-3"}`}>{anchor.text}</span>
        ))}
      </div>}
    </div>
  );
}
