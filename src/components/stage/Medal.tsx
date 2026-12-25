import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { onTap, pointer, takeDrag } from "./stageStore";
import { loadSeal } from "./tokenTexture";
import { ease, fitToSlot, frameTime, useAppear } from "./studio";

const RADIUS = 0.47; // of the slot's height
const FACE = RADIUS - 0.05;
const HALF = 0.038;
const REEDS = 96;

/** A struck coin on a lathe: a reeded edge, a rounded rim and a sunken face on both sides. */
function coin() {
  const side = [[FACE, HALF * 0.35], [FACE + 0.007, HALF], [RADIUS - 0.018, HALF], [RADIUS - 0.004, HALF * 0.72], [RADIUS, HALF * 0.5]];
  const profile = [[0, -HALF * 0.35], ...side.map(([r, z]) => [r, -z]), ...[...side].reverse(), [0, HALF * 0.35]].map(([r, z]) => new THREE.Vector2(r, z));
  const made = new THREE.LatheGeometry(profile, REEDS * 4);
  const at = made.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < at.count; i++) {
    const x = at.getX(i), z = at.getZ(i);
    if (Math.hypot(x, z) < RADIUS - 0.001) continue;
    const reed = 1 - 0.011 * (0.5 + 0.5 * Math.cos(Math.atan2(z, x) * REEDS));
    at.setXYZ(i, x * reed, at.getY(i), z * reed);
  }
  made.computeVertexNormals();
  // The lathe's first and last columns are the same edge; share their normals so no seam shows.
  const normal = made.getAttribute("normal"), wrap = REEDS * 4 * profile.length;
  for (let i = 0; i < profile.length; i++) {
    const joined = new THREE.Vector3().fromBufferAttribute(normal, i).add(new THREE.Vector3().fromBufferAttribute(normal, wrap + i)).normalize();
    for (const at of [i, wrap + i]) normal.setXYZ(at, joined.x, joined.y, joined.z);
  }
  return made.rotateX(Math.PI / 2);
}

/** One medal in its slot. It leans toward the cursor, spins with a drag and turns over on a click. */
export default function Medal({ el, image, motion }: { el: HTMLElement; image: string; motion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const { size } = useThree();
  const appear = useAppear(2.2);
  const turn = useRef({ yaw: 0, speed: 0, x: 0, y: 0 });

  const parts = useMemo(() => ({
    body: coin(), face: new THREE.CircleGeometry(FACE, 96),
    metal: new THREE.MeshPhysicalMaterial({ color: "#ffcf96", metalness: 1, roughness: 0.24, side: THREE.DoubleSide }),
    seal: new THREE.MeshPhysicalMaterial({ color: "#16302f", roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.3 }),
  }), []);
  useEffect(() => () => { parts.seal.map?.dispose(); Object.values(parts).forEach((part) => part.dispose()); }, [parts]);
  useEffect(() => {
    let alive = true;
    loadSeal(image, (texture) => {
      if (!alive) { texture.dispose(); return; }
      const { seal } = parts;
      // Mostly lit from within, so coloured room light cannot repaint a logo. Its own edges raise it off the face.
      seal.map = seal.emissiveMap = seal.bumpMap = texture;
      seal.bumpScale = 1.4; seal.color.set("#4a4a4a"); seal.emissive.set("#dcdcdc"); seal.needsUpdate = true;
    });
    return () => { alive = false; };
  }, [image, parts]);
  useEffect(() => onTap(el, () => { if (motion) turn.current.speed = 11; }), [el, motion]);

  useFrame(({ clock }, delta) => {
    if (!root.current) return;
    const dt = frameTime(delta), t = turn.current;
    const box = fitToSlot(root.current, el, size);
    const { dx } = takeDrag(el);
    if (dx) t.speed = (dx * 0.012) / Math.max(dt, 0.008);
    t.yaw += dx ? dx * 0.012 : t.speed * dt;
    t.speed = ease(t.speed, 0, dx ? 0 : 1.7, dt);
    // Let go, it settles with a face to the reader.
    if (!dx && Math.abs(t.speed) < 1.6) t.yaw = ease(t.yaw, Math.round(t.yaw / Math.PI) * Math.PI, 4, dt);
    const rect = el.getBoundingClientRect(), follow = motion && pointer.x > -1e3;
    const reach = (at: number, middle: number, span: number) => follow ? Math.max(-1, Math.min(1, (at - middle) / span)) : 0;
    t.x = ease(t.x, reach(pointer.x, rect.left + rect.width / 2, size.width * 0.4), 5, dt);
    t.y = ease(t.y, reach(pointer.y, rect.top + rect.height / 2, size.height * 0.5), 5, dt);
    const sway = motion ? Math.sin(clock.elapsedTime * 0.8 + rect.left) * 0.09 : 0;
    root.current.rotation.set(t.y * 0.4, t.yaw - 0.3 + t.x * 0.5 + sway + (1 - appear.current) * -3, 0.06);
    root.current.scale.setScalar(Math.max(0.001, Math.min(box.height, box.width) * appear.current));
  });

  return (
    <group ref={root}>
      <mesh geometry={parts.body} material={parts.metal} />
      <mesh geometry={parts.face} material={parts.seal} position={[0, 0, HALF * 0.35 + 0.003]} />
      <mesh geometry={parts.face} material={parts.seal} position={[0, 0, -HALF * 0.35 - 0.003]} rotation={[0, Math.PI, 0]} />
    </group>
  );
}
