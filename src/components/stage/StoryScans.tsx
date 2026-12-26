import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { smooth } from "@/components/signal/schedule";
import { isStacked } from "@/components/signal/framing";
import { signal } from "@/components/signal/store";
import { buildBed } from "./mouseBed";
import { NODULE } from "./scanShader";
import type { ScanName } from "./scanAtlas";
import type { Scan } from "./scans";
import { CHAPTER, presence, type Stand } from "./StorySolids";
import { useChest, useScan, useScanMesh } from "./Volume";
import { Warm, WORLD_H, ease, frameTime, palette } from "./studio";

/** How ready each scan is to replace its particles, 0..1. Stays 0 while loading or when it cannot be shown. */
export type Arrived = Record<number, number>;
type Props = { stand: MutableRefObject<Stand>; arrived: MutableRefObject<Arrived>; motion: boolean };
type SceneProps = Props & { scan: Scan };

const ramp = (from: number, to: number, at: number) => smooth(Math.min(1, Math.max(0, (at - from) / (to - from))));
const shownAt = (chapter: number) => signal.fade > 0 ? 0 : presence(chapter, signal.P);

/** Fades a scan in once it has arrived, even when the reader is already at its chapter. */
function useArrival({ arrived }: Props, chapter: number) {
  return (dt: number) => {
    arrived.current[chapter] = ease(arrived.current[chapter] ?? 0, 1, 4, dt);
    return shownAt(chapter) * arrived.current[chapter];
  };
}

/** Uncertainty: scrolling through the chapter moves the slice up to the nodule. */
function ScrolledChest(props: SceneProps) {
  const chest = useChest(props.scan, "lung");
  const arrive = useArrival(props, CHAPTER.chest);
  const root = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const dt = frameTime(delta), shown = arrive(dt), mesh = chest.mesh.current;
    if (root.current) root.current.visible = shown > 0.002;
    if (!mesh || shown <= 0.002) return;
    const { x, y, scale, yaw } = props.stand.current;
    mesh.position.set(x, y, 0);
    mesh.scale.setScalar(scale * 2.2);
    mesh.rotation.set(0.62, 0.35 + yaw, 0);
    chest.update(0.12 + 0.422 * ramp(CHAPTER.chest - 0.45, CHAPTER.chest - 0.02, signal.P), shown, dt);
  });
  return <group ref={root}>{chest.node}</group>;
}

const BOX_HALF = 0.125, BAR = 0.007;
/** Corner brackets of a detection box, as one instanced mesh. */
function brackets() {
  const material = new THREE.MeshBasicMaterial({ color: palette.coral, transparent: true, depthTest: false });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, 24);
  const arm = BOX_HALF * 0.55, place = new THREE.Matrix4();
  for (let i = 0; i < 24; i++) {
    const corner = i >> 3 === 0 ? i : i % 8, axis = i >> 3;
    const at = [0, 1, 2].map((bit) => (corner >> bit & 1 ? 1 : -1) * (BOX_HALF - (bit === axis ? arm / 2 : 0)));
    const size = [0, 1, 2].map((bit) => bit === axis ? arm + BAR : BAR);
    mesh.setMatrixAt(i, place.makeScale(size[0], size[1], size[2]).setPosition(at[0], at[1], at[2]));
  }
  mesh.position.set(...NODULE);
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return mesh;
}

const SWEEP = 7; // seconds for the beam to cross the chest and return
/** Lungs: the chest as a radiograph you can turn, with a detection box that closes on the nodule. */
function Radiograph(props: SceneProps) {
  const film = useScanMesh(props.scan, "radiograph");
  const arrive = useArrival(props, CHAPTER.xray);
  const root = useRef<THREE.Group>(null);
  const time = useRef(0);
  const box = useMemo(brackets, []);
  useEffect(() => () => { box.geometry.dispose(); (box.material as THREE.Material).dispose(); box.dispose(); }, [box]);
  useFrame((_, delta) => {
    const dt = frameTime(delta), shown = arrive(dt), group = root.current;
    if (!group) return;
    group.visible = shown > 0.002;
    if (!group.visible) return;
    if (props.motion) time.current += dt;
    const { x, y, fit, yaw } = props.stand.current;
    group.position.set(x, y, 0);
    group.scale.setScalar(fit * 2);
    group.rotation.set(0.04, yaw + Math.sin(time.current * 0.5) * 0.42, 0);
    const phase = (time.current / SWEEP) % 1;
    const beam = props.motion ? Math.cos(phase * Math.PI * 2) * film.half[1] * 1.08 : 9;
    film.aim(shown, beam);
    // The box closes as the beam passes the nodule and rests until the next pass.
    const since = props.motion ? (phase - Math.acos(NODULE[1] / (film.half[1] * 1.08)) / (Math.PI * 2) + 1) % 1 * SWEEP : 9;
    const lock = smooth(Math.min(1, since / 0.7)) * (1 - ramp(SWEEP - 0.7, SWEEP, since));
    box.scale.setScalar(1 + (1 - lock) * 1.4);
    (box.material as THREE.MeshBasicMaterial).opacity = lock * shown;
  });
  return <group ref={root}>{film.node}<primitive object={box} /></group>;
}

const SCAN_TIME = 11; // seconds for the ring to travel out and back
/** Mouse: a whole-body scan on its imaging bed; the ring trades skin for skeleton and PET uptake as it passes. */
function MouseBed(props: SceneProps) {
  const body = useScanMesh(props.scan, "mouse");
  const { size } = useThree();
  const arrive = useArrival(props, CHAPTER.mouse);
  const root = useRef<THREE.Group>(null);
  const time = useRef(0);
  const bed = useMemo(() => buildBed(body.half[1]), [body.half]);
  useEffect(() => () => bed.dispose(), [bed]);
  useFrame((_, delta) => {
    const dt = frameTime(delta), shown = arrive(dt), group = root.current;
    if (!group) return;
    group.visible = shown > 0.002;
    if (!group.visible) return;
    if (props.motion) time.current += dt;
    const { x, y, scale: stand, yaw } = props.stand.current;
    // The bed is long and low, so a stacked layout can give it the full width.
    const scale = isStacked(size.width, size.height) ? Math.min(stand * 1.3, (WORLD_H * size.width / size.height) * 0.2) : stand;
    group.position.set(x, y, 0);
    group.scale.setScalar(scale * 1.38);
    group.rotation.set(0.7, -0.42 + yaw + Math.sin(time.current * 0.3) * 0.16, 0);
    const ring = props.motion ? -Math.cos((time.current / SCAN_TIME + 0.12) * Math.PI * 2) * 1.12 : 0.25;
    bed.ring.position.x = ring;
    bed.head.value = shown > 0.995 ? 99 : y + (-1.5 + 3 * shown) * scale;
    body.aim(ramp(0.35, 1, shown), ring);
  });
  return <group ref={root}><primitive object={bed.group} />{body.node}</group>;
}

type Turn = Props & { onReady: () => void };
/** Hands over to the next scene once this one is ready, or straight away when its scan cannot be shown. */
function useTurn(name: ScanName, onReady: () => void) {
  const scan = useScan(name);
  useEffect(() => { if (scan === null) onReady(); }, [scan, onReady]);
  return scan;
}
function MouseScene({ onReady, ...props }: Turn) {
  const scan = useTurn("mouse", onReady);
  return scan ? <Warm onReady={onReady}><MouseBed {...props} scan={scan} /></Warm> : null;
}
function RadiographScene({ onReady, ...props }: Turn) {
  const scan = useTurn("chest", onReady);
  return scan ? <Warm onReady={onReady}><Radiograph {...props} scan={scan} /></Warm> : null;
}
function ChestScene(props: Props) {
  const scan = useScan("chest");
  return scan ? <Warm><ScrolledChest {...props} scan={scan} /></Warm> : null;
}

const SETTLED_MS = 2500; // the opening has the connection and the graphics chip to itself first
const STARTED = 0.03; // chapters scrolled
/** The three chapters drawn from real research scans, prepared one after the other well before they are reached. */
export default function StoryScans(props: Props) {
  const [step, setStep] = useState(0);
  const start = useCallback(() => setStep((at) => Math.max(at, 1)), []);
  const next = useCallback(() => setStep((at) => at + 1), []);
  useEffect(() => { const timer = window.setTimeout(start, SETTLED_MS); return () => window.clearTimeout(timer); }, [start]);
  useFrame(() => { if (!step && signal.P > STARTED) start(); });
  return <>
    {step > 0 && <MouseScene {...props} onReady={next} />}
    {step > 1 && <RadiographScene {...props} onReady={next} />}
    {step > 2 && <ChestScene {...props} />}
  </>;
}
