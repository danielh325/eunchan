import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { isHeld, onTap, pointer, takeDrag, type TokenItem } from "./stageStore";
import { loadFace } from "./tokenTexture";
import { ease, fitToSlot, frameTime, useAppear } from "./studio";

type Layout = "shelf" | "coins";
type Pose = { x: number; y: number; z: number; turn: number; scale: number };
type FaceMaterial = THREE.MeshPhysicalMaterial | THREE.MeshBasicMaterial;
type Props = { el: HTMLElement; layout: Layout; items: TokenItem[]; selected: string | null; onPick: (id: string) => void; motion: boolean };

const SIZE: Record<Layout, [number, number]> = { shelf: [1.3, 0.76], coins: [0.4, 0.4] };
/** Texture width that stays sharp at the size each layout is drawn. */
const FACE_PX: Record<Layout, number> = { shelf: 720, coins: 256 };
const THICK = 0.045;

/** Where one object belongs. `at` is the scroll position of the shelf. */
function poseFor(layout: Layout, i: number, count: number, at: number, box: { width: number; height: number }): Pose {
  if (layout === "shelf") {
    const o = wrapped(i - at, count), near = Math.max(-1, Math.min(1, o)), far = o - near;
    const x = near * 0.92 + far * 0.3, room = (box.width / box.height / 1.12) / 2;
    return { x, y: 0, z: -Math.abs(near) * 0.7 - Math.abs(far) * 0.12, turn: -near * 0.95, scale: Math.max(0.001, Math.min(1, (room + 0.12 - Math.abs(x)) * 4)) };
  }
  const columns = Math.max(3, Math.round(Math.sqrt((count * box.width) / box.height)));
  const rows = Math.ceil(count / columns), row = Math.floor(i / columns);
  const inRow = row === rows - 1 ? count - row * columns : columns;
  const pitch = Math.min(box.width / box.height / columns, 1 / rows);
  return { x: ((i % columns) - (inRow - 1) / 2) * pitch, y: ((rows - 1) / 2 - row) * pitch, z: 0, turn: 0, scale: pitch / 0.46 };
}
/** Signed distance round a closed loop of `count` cards. */
const wrapped = (o: number, count: number) => o - Math.round(o / count) * count;

/** Project cards and award coins: one set of lit objects, two arrangements. */
export default function Tokens({ el, layout, items, selected, onPick, motion }: Props) {
  const root = useRef<THREE.Group>(null);
  const nodes = useRef(new Map<string, THREE.Group>());
  const faces = useRef(new Map<string, FaceMaterial>());
  const { size, camera } = useThree();
  const appear = useAppear(2.4);
  const scroll = useRef({ at: 0, dragging: false });
  const hovered = useRef<string | null>(null);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const [width, height] = SIZE[layout];
  const chosen = Math.max(0, items.findIndex((item) => item.id === selected));

  const parts = useMemo(() => {
    const round = layout === "coins";
    const edge = round ? new THREE.CylinderGeometry(width / 2, width / 2, THICK, 56).rotateX(Math.PI / 2) : new RoundedBoxGeometry(width, height, THICK, 4, 0.02);
    const face = round ? new THREE.CircleGeometry(width / 2 - 0.022, 56) : new THREE.PlaneGeometry(width - 0.03, height - 0.03);
    const rim = new THREE.MeshPhysicalMaterial(round ? { color: "#ffb08f", metalness: 1, roughness: 0.24 } : { color: "#3f6f70", roughness: 0.22, clearcoat: 1, metalness: 0.5 });
    return { edge, face, rim };
  }, [layout, width, height]);
  useEffect(() => () => { parts.edge.dispose(); parts.face.dispose(); parts.rim.dispose(); }, [parts]);

  const materialFor = (id: string) => {
    const existing = faces.current.get(id);
    if (existing) return existing;
    // Photographs and screenshots keep their own colours; only coins take the room light.
    const made = layout !== "coins" ? new THREE.MeshBasicMaterial({ color: "#16302f", toneMapped: false }) : new THREE.MeshPhysicalMaterial({ color: "#16302f", roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.15, envMapIntensity: 0.4 });
    faces.current.set(id, made);
    return made;
  };
  const ids = items.map((item) => item.id).join("|");
  useEffect(() => {
    let alive = true;
    for (const item of items) {
      const material = materialFor(item.id);
      if (material.map) continue;
      loadFace(item, layout === "coins", width / height, FACE_PX[layout], (texture) => {
        if (!alive) { texture.dispose(); return; }
        material.map = texture; material.color.set("#ffffff"); material.needsUpdate = true;
      });
    }
    return () => { alive = false; };
  // `ids` stands in for the item list, which is rebuilt on every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids, layout]);
  useEffect(() => {
    const made = faces.current;
    return () => { made.forEach((material) => { material.map?.dispose(); material.dispose(); }); made.clear(); };
  }, []);

  const pick = (x: number, y: number) => {
    if (!root.current) return null;
    ray.setFromCamera(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera);
    return (ray.intersectObjects(root.current.children, true)[0]?.object.parent?.userData.id as string | undefined) ?? null;
  };
  useEffect(() => onTap(el, (x, y) => { const id = pick(x, y); if (id) onPick(id); }));

  useFrame(({ clock }, delta) => {
    if (!root.current) return;
    const dt = frameTime(delta), s = scroll.current;
    const box = fitToSlot(root.current, el, size);
    root.current.scale.setScalar(box.height * (layout === "shelf" ? 1.12 : 1));
    const { dx } = takeDrag(el);
    const unit = 1 / Math.max(1, el.clientHeight);
    if (layout === "shelf") {
      if (isHeld(el)) { s.dragging = s.dragging || dx !== 0; s.at -= dx * unit * 1.4; }
      else if (s.dragging) { s.dragging = false; const next = items[((Math.round(s.at) % items.length) + items.length) % items.length]; if (next) onPick(next.id); }
      else { const to = s.at + wrapped(chosen - s.at, items.length); s.at = motion ? ease(s.at, to, 7, dt) : to; }
    }
    hovered.current = pointer.over === el && !isHeld(el) ? pick(pointer.x, pointer.y) : null;
    if (pointer.over === el) el.style.cursor = hovered.current ? "pointer" : "";

    items.forEach((item, i) => {
      const node = nodes.current.get(item.id);
      if (!node) return;
      const pose = poseFor(layout, i, items.length, s.at, box);
      const hover = hovered.current === item.id, on = selected === item.id;
      const lift = (hover ? 0.1 : 0) + (on && layout === "coins" ? 0.1 : 0);
      const enter = Math.min(1, Math.max(0, appear.current * 1.6 - (i / items.length) * 0.6));
      const quick = layout === "coins" ? 9 : 40;
      node.position.set(ease(node.position.x, pose.x, quick, dt), ease(node.position.y, pose.y - (1 - enter) * 0.5, quick, dt), ease(node.position.z, pose.z + lift, 11, dt));
      const sway = layout === "coins" && motion ? Math.sin(clock.elapsedTime * 1.1 + i * 0.8) * 0.16 : 0;
      const lean = layout === "shelf" && on && pointer.over === el ? ((pointer.x / size.width) * 2 - 1) * 0.12 : 0;
      node.rotation.y = ease(node.rotation.y, pose.turn + sway + lean + (item.faceDown ? Math.PI : 0) + (1 - enter) * 1.6 + (on && layout === "coins" ? Math.PI * 2 : 0), layout === "coins" ? 6 : 40, dt);
      const face = faces.current.get(item.id);
      if (layout !== "coins" && face?.map) face.color.setScalar(0.35 + 0.65 * Math.max(0, Math.cos(pose.turn)));
      node.scale.setScalar(ease(node.scale.x, pose.scale * enter * (item.faceDown ? 0.78 : 1), 14, dt));
    });
  });

  return (
    <group ref={root}>
      {items.map((item) => (
        <group key={item.id} userData={{ id: item.id }} ref={(node) => { if (node) nodes.current.set(item.id, node); else nodes.current.delete(item.id); }} scale={0.001}>
          <mesh geometry={parts.edge} material={parts.rim} />
          <mesh geometry={parts.face} material={materialFor(item.id)} position={[0, 0, THICK / 2 + 0.0015]} />
        </group>
      ))}
    </group>
  );
}
