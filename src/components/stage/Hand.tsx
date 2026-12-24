import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { KNUCKLE_Y, type HandMesh } from "./handMesh";
import { printed, type PrintHead } from "./printed";
import { Warm, ease, frameTime, palette } from "./studio";

/** Live inputs from the story: which finger the cursor is over (-1..1) and whether the hand is closed. */
export type HandPose = { grip: boolean; near: number; motion: boolean; ready?: boolean };

// Meshing takes a few hundred milliseconds, so it happens once, off the main thread, and is kept.
let shell: Promise<THREE.BufferGeometry> | undefined;
const shellGeometry = () => shell ??= new Promise((resolve) => {
  const worker = new Worker(new URL("./handMesh.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = ({ data }: MessageEvent<HandMesh & { normals: Float32Array }>) => {
    const made = new THREE.BufferGeometry();
    made.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
    made.setAttribute("normal", new THREE.BufferAttribute(data.normals, 3));
    made.setIndex(new THREE.BufferAttribute(data.indices, 1));
    resolve(made);
    worker.terminate();
  };
});

type Digit = { base: [number, number, number]; tilt: number; lengths: number[]; width: number; curl: number };
const DIGITS: Digit[] = [
  { base: [-0.5, KNUCKLE_Y - 0.05, 0], tilt: 0.09, lengths: [0.47, 0.32, 0.26], width: 0.27, curl: 1 },
  { base: [-0.17, KNUCKLE_Y - 0.03, 0], tilt: 0.025, lengths: [0.54, 0.36, 0.28], width: 0.28, curl: 1 },
  { base: [0.17, KNUCKLE_Y - 0.03, 0], tilt: -0.025, lengths: [0.51, 0.34, 0.27], width: 0.27, curl: 1 },
  { base: [0.49, KNUCKLE_Y - 0.06, 0], tilt: -0.1, lengths: [0.4, 0.26, 0.23], width: 0.24, curl: 1 },
  { base: [-0.58, -0.3, 0.05], tilt: 0.86, lengths: [0.52, 0.36], width: 0.29, curl: 0.62 },
];
const JOINT_CURL = [1.2, 1.35, 0.9];
const GAP = 0.012;

function DigitChain({ digit, index, materials, curls }: { digit: Digit; index: number; materials: Materials; curls: MutableRefObject<number[]> }) {
  const joints = useRef<(THREE.Group | null)[]>([]);
  const parts = useMemo(() => digit.lengths.map((length, i) => {
    const width = digit.width * (1 - i * 0.07);
    const geometry = new RoundedBoxGeometry(width, length - GAP, width * 0.92, 5, width * 0.27);
    geometry.translate(0, length / 2, 0);
    return { length, width, geometry };
  }), [digit]);
  const pin = useMemo(() => new THREE.CylinderGeometry(0.047, 0.047, 1, 24).rotateZ(Math.PI / 2), []);
  const cord = useMemo(() => new THREE.CylinderGeometry(0.014, 0.014, 1, 8), []);
  useEffect(() => () => { parts.forEach((part) => part.geometry.dispose()); pin.dispose(); cord.dispose(); }, [parts, pin, cord]);
  useFrame(() => {
    joints.current.forEach((joint, i) => { if (joint) joint.rotation.x = curls.current[index] * JOINT_CURL[i] * digit.curl; });
  });

  function segment(i: number) {
    const part = parts[i];
    if (!part) return null;
    const last = i === parts.length - 1;
    return (
      <group ref={(node) => (joints.current[i] = node)} position={i === 0 ? [0, 0, 0] : [0, parts[i - 1].length, 0]}>
        <mesh geometry={part.geometry} material={last ? materials.tip : materials.finger} />
        <mesh geometry={pin} material={materials.metal} scale={[part.width * 1.1, 1, 1]} />
        <mesh geometry={cord} material={materials.metal} position={[0, part.length / 2, -part.width * 0.47]} scale={[1, part.length * 0.86, 1]} />
        {segment(i + 1)}
      </group>
    );
  }
  return <group position={digit.base} rotation={[0, index === 4 ? 0.5 : 0, digit.tilt]}>{segment(0)}</group>;
}

type Materials = { shell: THREE.Material; finger: THREE.Material; tip: THREE.Material; metal: THREE.Material };

export default function Hand({ head, pose }: { head: PrintHead; pose: MutableRefObject<HandPose> }) {
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);
  const curls = useRef([0.1, 0.1, 0.1, 0.1, 0.1]);
  const speed = useRef([0, 0, 0, 0, 0]);

  useEffect(() => {
    let alive = true;
    void shellGeometry().then((made) => { if (alive) setGeometry(made); });
    return () => { alive = false; };
  }, []);

  const materials = useMemo<Materials>(() => {
    const plastic = (color: string, roughness: number) => printed(new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.5, clearcoatRoughness: 0.35, side: THREE.DoubleSide }), head);
    return {
      shell: plastic(palette.coral, 0.46), finger: plastic(palette.bone, 0.5), tip: plastic(palette.coral, 0.6),
      metal: printed(new THREE.MeshPhysicalMaterial({ color: palette.teal, metalness: 1, roughness: 0.22 }), head),
    };
  }, [head]);
  useEffect(() => () => Object.values(materials).forEach((material) => material.dispose()), [materials]);

  useFrame(({ clock }, delta) => {
    pose.current.ready = geometry !== null;
    const dt = frameTime(delta);
    const { grip, near, motion } = pose.current;
    for (let i = 0; i < 5; i++) {
      const place = i === 4 ? -1.15 : -0.75 + i * 0.5;
      const touch = Math.exp(-((near - place) ** 2) * 9) * 0.55;
      const idle = motion ? 0.13 + 0.07 * Math.sin(clock.elapsedTime * 0.9 + i * 0.7) : 0.13;
      const target = grip ? 1 : Math.max(idle, touch);
      if (!motion) { curls.current[i] = target; continue; }
      // Underdamped spring, looser toward the little finger so the grip rolls shut.
      speed.current[i] += ((target - curls.current[i]) * (95 - i * 9) - speed.current[i] * 13) * dt;
      curls.current[i] += speed.current[i] * dt;
    }
  });

  if (!geometry) return null;
  return <Warm>
    <mesh geometry={geometry} material={materials.shell} />
    {DIGITS.map((digit, i) => <DigitChain key={i} digit={digit} index={i} materials={materials} curls={curls} />)}
  </Warm>;
}
