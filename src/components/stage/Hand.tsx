import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DIGITS, segmentWidth, type Digit, type PartMesh } from "./handMesh";
import { handParts } from "./handParts";
import { printed, type PrintHead } from "./printed";
import { Warm, frameTime, palette } from "./studio";

/** Live inputs from the story: which finger the cursor is over (-1..1) and whether the hand is closed. */
export type HandPose = { grip: boolean; near: number; motion: boolean; ready?: boolean; /** seconds since the hand could first be seen */ age?: number };

const JOINT_CURL = [1.2, 1.35, 0.9];

type Built = { shell: THREE.BufferGeometry; digits: THREE.BufferGeometry[][] };
function geometry({ positions, normals, light, indices }: PartMesh) {
  const made = new THREE.BufferGeometry();
  made.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  made.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  made.setAttribute("light", new THREE.BufferAttribute(light, 1, true));
  made.setIndex(new THREE.BufferAttribute(indices, 1));
  return made;
}
let built: Promise<Built> | undefined;
const handGeometry = () => built ??= handParts().then(({ shell, digits }) => ({ shell: geometry(shell), digits: digits.map((parts) => parts.map(geometry)) }));

function DigitChain({ digit, index, parts, materials, curls }: { digit: Digit; index: number; parts: THREE.BufferGeometry[]; materials: Materials; curls: MutableRefObject<number[]> }) {
  const joints = useRef<(THREE.Group | null)[]>([]);
  const pin = useMemo(() => new THREE.CylinderGeometry(0.04, 0.04, 1, 24).rotateZ(Math.PI / 2), []);
  const cord = useMemo(() => new THREE.CylinderGeometry(0.013, 0.013, 1, 8), []);
  useEffect(() => () => { pin.dispose(); cord.dispose(); }, [pin, cord]);
  useFrame(() => {
    joints.current.forEach((joint, i) => { if (joint) joint.rotation.x = curls.current[index] * JOINT_CURL[i] * digit.curl; });
  });

  function segment(i: number) {
    const part = parts[i];
    if (!part) return null;
    const last = i === parts.length - 1, width = segmentWidth(digit, i), length = digit.lengths[i];
    return (
      <group ref={(node) => (joints.current[i] = node)} position={i === 0 ? [0, 0, 0] : [0, digit.lengths[i - 1], 0]}>
        <mesh geometry={part} material={last ? materials.tip : materials.finger} castShadow receiveShadow />
        <mesh geometry={pin} material={materials.metal} scale={[(i === 0 ? digit.width : segmentWidth(digit, i - 1)) * 1.07, 1, 1]} />
        <mesh geometry={cord} material={materials.metal} position={[0, length / 2, -width * 0.44]} scale={[1, length * 0.62, 1]} />
        {segment(i + 1)}
      </group>
    );
  }
  return <group position={digit.base as unknown as THREE.Vector3} rotation={[0, digit.turn, digit.tilt]}>{segment(0)}</group>;
}

type Materials = { shell: THREE.Material; finger: THREE.Material; tip: THREE.Material; metal: THREE.Material };

export default function Hand({ head, pose }: { head: PrintHead; pose: MutableRefObject<HandPose> }) {
  const [parts, setParts] = useState<Built | null>(null);
  const curls = useRef([0, 1, 2, 3, 4].map((i) => 0.13 + 0.07 * Math.sin(i * 0.7)));
  const speed = useRef([0, 0, 0, 0, 0]);

  useEffect(() => {
    let alive = true;
    void handGeometry().then((made) => { if (alive) setParts(made); });
    return () => { alive = false; };
  }, []);

  const materials = useMemo<Materials>(() => {
    const plastic = (color: string, roughness: number) => printed(new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.5, clearcoatRoughness: 0.35, side: THREE.DoubleSide }), head, 0.2, true);
    return {
      shell: plastic("#ff6d49", 0.44), finger: plastic(palette.bone, 0.5), tip: plastic("#ff6d49", 0.62),
      metal: printed(new THREE.MeshPhysicalMaterial({ color: palette.teal, metalness: 1, roughness: 0.22 }), head),
    };
  }, [head]);
  useEffect(() => () => Object.values(materials).forEach((material) => material.dispose()), [materials]);

  useFrame((_, delta) => {
    const age = pose.current.age = (pose.current.age ?? 0) + (pose.current.ready ? frameTime(delta) : 0);
    const dt = frameTime(delta);
    const { grip, near, motion } = pose.current;
    for (let i = 0; i < 5; i++) {
      const place = i === 4 ? -1.15 : -0.75 + i * 0.5;
      const touch = Math.exp(-((near - place) ** 2) * 9) * 0.55;
      const idle = motion ? 0.13 + 0.07 * Math.sin(age * 0.9 + i * 0.7) : 0.13 + 0.07 * Math.sin(i * 0.7);
      const target = grip ? 1 : Math.max(idle, touch);
      if (!motion) { curls.current[i] = target; continue; }
      // Underdamped spring, looser toward the little finger so the grip rolls shut.
      speed.current[i] += ((target - curls.current[i]) * (95 - i * 9) - speed.current[i] * 13) * dt;
      curls.current[i] += speed.current[i] * dt;
    }
  });

  if (!parts) return null;
  return <Warm onReady={() => { pose.current.ready = true; }}>
    <mesh geometry={parts.shell} material={materials.shell} castShadow receiveShadow />
    {DIGITS.map((digit, i) => <DigitChain key={i} digit={digit} index={i} parts={parts.digits[i]} materials={materials} curls={curls} />)}
  </Warm>;
}
