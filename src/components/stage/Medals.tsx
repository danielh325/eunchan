import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { isHeld, onTap, pointer, takeDrag, type FaceItem } from "./stageStore";
import { loadSeal } from "./tokenTexture";
import { ease, fitToSlot, frameTime, useAppear } from "./studio";

type Props = { el: HTMLElement; items: FaceItem[]; selected: string; onPick: (id: string) => void; motion: boolean };

const RADIUS = 0.43; // of the slot's height
const FACE = RADIUS - 0.055;
const HALF = 0.036;

/** A struck medal: a raised, rounded rim around a sunken face, turned on a lathe. */
const PROFILE = [[0, -HALF], [RADIUS - 0.02, -HALF], [RADIUS - 0.005, -HALF * 0.7], [RADIUS, 0], [RADIUS - 0.005, HALF * 0.7], [RADIUS - 0.02, HALF], [FACE + 0.006, HALF], [FACE, HALF * 0.35], [0, HALF * 0.35]].map(([r, z]) => new THREE.Vector2(r, z));

/** Signed distance round a closed loop of `count` medals. */
const wrapped = (o: number, count: number) => o - Math.round(o / count) * count;

/** One medal at a time in the middle, its neighbours waiting on either side. Drag spins through them. */
export default function Medals({ el, items, selected, onPick, motion }: Props) {
  const root = useRef<THREE.Group>(null);
  const nodes = useRef(new Map<string, THREE.Group>());
  const faces = useRef(new Map<string, THREE.MeshPhysicalMaterial>());
  const { size, camera } = useThree();
  const appear = useAppear(2.4);
  const scroll = useRef({ at: 0, dragging: false, flip: 0 });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const chosen = Math.max(0, items.findIndex((item) => item.id === selected));

  const parts = useMemo(() => ({
    body: new THREE.LatheGeometry(PROFILE, 96).rotateX(Math.PI / 2),
    face: new THREE.CircleGeometry(FACE, 72),
    metal: new THREE.MeshPhysicalMaterial({ color: "#ffb27c", metalness: 1, roughness: 0.32, clearcoat: 0.5, side: THREE.DoubleSide }),
  }), []);
  useEffect(() => () => { parts.body.dispose(); parts.face.dispose(); parts.metal.dispose(); }, [parts]);

  const materialFor = (id: string) => {
    const existing = faces.current.get(id);
    if (existing) return existing;
    const made = new THREE.MeshPhysicalMaterial({ color: "#16302f", roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.15, envMapIntensity: 0.25, emissive: "#000000" });
    faces.current.set(id, made);
    return made;
  };
  const ids = items.map((item) => item.id).join("|");
  useEffect(() => {
    let alive = true;
    for (const item of items) {
      const material = materialFor(item.id);
      if (material.map) continue;
      loadSeal(item, (texture) => {
        if (!alive) { texture.dispose(); return; }
        // Mostly lit from within, so coloured room light cannot repaint a logo.
        material.map = material.emissiveMap = texture; material.color.set("#3a3a3a"); material.emissive.set("#e6e6e6"); material.needsUpdate = true;
      });
    }
    return () => { alive = false; };
  // `ids` stands in for the item list, which is rebuilt on every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);
  useEffect(() => {
    const made = faces.current;
    return () => { made.forEach((material) => { material.map?.dispose(); material.dispose(); }); made.clear(); };
  }, []);
  // Every newly chosen medal turns over once, like a flipped coin.
  useEffect(() => { if (motion) scroll.current.flip = Math.PI * 2; }, [selected, motion]);

  useEffect(() => onTap(el, (x, y) => {
    if (!root.current) return;
    ray.setFromCamera(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera);
    const id = ray.intersectObjects(root.current.children, true)[0]?.object.parent?.userData.id as string | undefined;
    if (id) onPick(id);
  }));

  useFrame(({ clock }, delta) => {
    if (!root.current) return;
    const dt = frameTime(delta), s = scroll.current, count = items.length;
    const box = fitToSlot(root.current, el, size);
    root.current.scale.setScalar(box.height);
    const { dx } = takeDrag(el);
    if (isHeld(el)) { s.dragging = s.dragging || dx !== 0; s.at -= (dx / Math.max(1, el.clientHeight)) * 1.6; }
    else if (s.dragging) { s.dragging = false; const next = items[((Math.round(s.at) % count) + count) % count]; if (next) onPick(next.id); }
    else { const to = s.at + wrapped(chosen - s.at, count); s.at = motion ? ease(s.at, to, 7, dt) : to; }
    s.flip = ease(s.flip, 0, 3.2, dt);

    const room = box.width / box.height / 2;
    items.forEach((item, i) => {
      const node = nodes.current.get(item.id);
      if (!node) return;
      const o = wrapped(i - s.at, count), away = Math.min(1, Math.abs(o)), side = Math.sign(o);
      const enter = Math.min(1, appear.current * 1.5);
      const lean = motion && pointer.over === el ? ((pointer.x / size.width) * 2 - 1) * 0.35 : 0;
      const sway = motion ? Math.sin(clock.elapsedTime * 0.9) * 0.16 : 0;
      // The neighbours sit at the slot's edges; anything further round the loop is out of sight.
      node.position.set(side * away * (room - RADIUS * 0.5), (enter - 1) * 0.4, -away * 0.12);
      node.rotation.y = -side * away * 0.85 + (1 - away) * (sway + lean) + (item.id === selected ? s.flip : 0);
      node.scale.setScalar(Math.max(0.001, enter * (1 - 0.46 * away) * Math.min(1, Math.max(0, (1.5 - Math.abs(o)) * 2.5))));
    });
  });

  return (
    <group ref={root}>
      {items.map((item) => (
        <group key={item.id} userData={{ id: item.id }} ref={(node) => { if (node) nodes.current.set(item.id, node); else nodes.current.delete(item.id); }} scale={0.001}>
          <mesh geometry={parts.body} material={parts.metal} />
          <mesh geometry={parts.face} material={materialFor(item.id)} position={[0, 0, HALF * 0.35 + 0.002]} />
        </group>
      ))}
    </group>
  );
}
