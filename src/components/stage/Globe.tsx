import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { workPlaces } from "@/data/content";
import { dotLook, landDots } from "./landDots";
import { onSphere } from "./landmask";
import { isHeld, onTap, takeDrag } from "./stageStore";
import { ease, fitToSlot, frameTime, palette, useAppear } from "./studio";

const DOT_STEP = 2.6;
const PICK_RADIUS = 26; // px
const DRAG = 0.006;
const HOME = workPlaces[0];

const rim = {
  vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
  fragmentShader: "varying vec3 vN; varying vec3 vV; void main(){ float f = clamp(-dot(vN, vV) / 0.47, 0.0, 1.0); gl_FragColor = vec4(0.18, 0.84, 0.75, f * f * f * 0.5); }",
};

const pinAt = new THREE.Vector3();

function label(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 96;
  const g = canvas.getContext("2d");
  if (g) {
    g.font = `700 50px ${getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif"}`;
    g.textBaseline = "middle"; g.lineWidth = 12; g.lineJoin = "round";
    g.strokeStyle = palette.ink; g.fillStyle = palette.bone;
    g.strokeText(text, 12, 48); g.fillText(text, 12, 48);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Globe({ el, active, onPick, motion }: { el: HTMLElement; active: string | null; onPick: (place: string) => void; motion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const world = useRef<THREE.Group>(null);
  const pins = useRef<(THREE.Group | null)[]>([]);
  const { size, camera } = useThree();
  const appear = useAppear();
  const view = useRef({ yaw: 0, pitch: 0.2, free: false });

  const dots = useMemo(() => landDots(DOT_STEP, new THREE.MeshStandardMaterial(dotLook)), []);
  const labels = useMemo(() => workPlaces.map((place) => label(place.name)), []);
  useEffect(() => () => { dots.geometry.dispose(); (dots.material as THREE.Material).dispose(); labels.forEach((texture) => texture.dispose()); }, [dots, labels]);
  useEffect(() => { view.current.free = false; }, [active]);

  useEffect(() => onTap(el, (x, y) => {
    const at = new THREE.Vector3();
    let best = PICK_RADIUS, hit: string | null = null;
    pins.current.forEach((pin, i) => {
      if (!pin) return;
      pin.getWorldPosition(at);
      if (root.current && at.z < root.current.position.z) return; // far side
      at.project(camera);
      const distance = Math.hypot((at.x * 0.5 + 0.5) * size.width - x, (0.5 - at.y * 0.5) * size.height - y);
      if (distance < best) { best = distance; hit = workPlaces[i].name; }
    });
    if (hit) onPick(hit);
  }), [el, camera, onPick, size]);

  useFrame(({ clock }, delta) => {
    if (!root.current || !world.current) return;
    const dt = frameTime(delta), v = view.current;
    const box = fitToSlot(root.current, el, size);
    root.current.scale.setScalar(Math.min(box.width, box.height) * 0.44 * (0.75 + 0.25 * appear.current));
    const { dx, dy } = takeDrag(el);
    if (dx || dy) { v.free = true; v.yaw += dx * DRAG; v.pitch = Math.max(-1.1, Math.min(1.1, v.pitch + dy * DRAG)); }
    const place = workPlaces.find((p) => p.name === active) ?? HOME;
    if (!v.free) {
      // Shortest way round to the place that is selected in the list.
      const target = -Math.PI / 2 - (place.lon * Math.PI) / 180;
      const turn = Math.atan2(Math.sin(target - v.yaw), Math.cos(target - v.yaw));
      v.yaw = motion ? ease(v.yaw, v.yaw + turn, 3, dt) : v.yaw + turn;
      v.pitch = ease(v.pitch, (place.lat * Math.PI) / 180 * 0.85, 3, dt);
    } else if (!isHeld(el) && motion) v.yaw += dt * 0.08;
    world.current.rotation.set(v.pitch, v.yaw + (1 - appear.current) * -2.2, 0);
    pins.current.forEach((pin, i) => {
      if (!pin) return;
      const on = workPlaces[i].name === active;
      const pulse = on && motion ? 1 + 0.12 * Math.sin(clock.elapsedTime * 4) : 1;
      pin.scale.setScalar(ease(pin.scale.x, (on ? 1.7 : 1) * pulse, 8, dt));
      // A name is drawn whole or not at all: it fades as its place turns past the edge.
      const facing = (pin.getWorldPosition(pinAt).z - root.current!.position.z) / root.current!.scale.x;
      (pin.children[1] as THREE.Sprite).material.opacity = Math.max(0, Math.min(1, facing * 8));
    });
  });

  return (
    <group ref={root}>
      <mesh scale={1.13}><sphereGeometry args={[1, 48, 32]} /><shaderMaterial args={[rim]} transparent depthWrite={false} side={THREE.BackSide} blending={THREE.AdditiveBlending} /></mesh>
      <group ref={world}>
        <mesh><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial color="#0c2b30" roughness={0.55} clearcoat={0.45} clearcoatRoughness={0.4} /></mesh>
        <primitive object={dots} />
        {workPlaces.map((place, i) => (
          <group key={place.name} ref={(node) => (pins.current[i] = node)} position={onSphere(place.lat, place.lon, 1.02)}>
            <mesh><sphereGeometry args={[0.032, 20, 16]} /><meshPhysicalMaterial color={palette.coral} emissive={palette.coral} emissiveIntensity={0.7} roughness={0.3} /></mesh>
            <sprite position={[0, 0.075, 0]} scale={[0.6, 0.1125, 1]} center={[0.04, 0.5] as unknown as THREE.Vector2}><spriteMaterial map={labels[i]} transparent depthWrite={false} depthTest={false} /></sprite>
          </group>
        ))}
      </group>
    </group>
  );
}
