import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { roles, years } from "@/data/timeline";
import { printed, type PrintHead } from "./printed";
import { ribbon, type Course } from "./ribbon";
import { onTap, pointer, takeDrag } from "./stageStore";
import { ease, fitToSlot, frameTime, palette, useAppear } from "./studio";

const HEIGHT = 4.2;
const TALL = 4.9; // slot heights and widths are fitted to the whole object, labels included
const WIDE = 2.9;
const TWIST = 1.9; // rad, bottom to top
const TILT = 0.2;
const WIRES = 14;
const REST = { yaw: 0.35 }; // the chosen strip faces a little to one side, so its curve shows
/** One colour per kind of role; the page's index uses the same three. */
const COLOURS: Record<string, string> = { "research-experience": palette.coral, leadership: palette.teal, service: palette.bone };

const flare = (y: number) => 0.32 + 0.62 * Math.max(0, y / HEIGHT) ** 1.7;
const slots = roles.length;
// Neighbours in time go to far-apart sides, so the oldest few do not all stand together.
const angleOf = (index: number, y: number) => ((index * 7) % slots) / slots * Math.PI * 2 + (y / HEIGHT) * TWIST;

function yearLabel(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256; canvas.height = 96;
  const g = canvas.getContext("2d");
  if (g) {
    g.font = `800 64px ${getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif"}`;
    g.textBaseline = "middle"; g.textAlign = "right"; g.fillStyle = palette.bone; g.fillText(text, 250, 50);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

type Props = { el: HTMLElement; selected: string; time: number; onPick: (id: string) => void; motion: boolean };

/** Every role as one printed strip: it starts at the height of its first month and ends at its last. The top is today. */
export default function Career({ el, selected, time, onPick, motion }: Props) {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const strips = useRef<(THREE.Mesh | null)[]>([]);
  const { size, camera } = useThree();
  const appear = useAppear(1.5);
  const head = useMemo<PrintHead>(() => ({ value: -1 }), []);
  const view = useRef({ yaw: 0, free: false, speed: 0, over: -1, px: 0, py: 0, height: 0 });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const chosen = roles.findIndex((role) => role.id === selected);

  const model = useMemo(() => {
    const course = (index: number): Course => (y) => ({ angle: angleOf(index, y), radius: flare(y) });
    const plastic = (color: string) => printed(new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3 }), head, 0.12, false, true);
    return {
      strips: roles.map((role, i) => ({
        geometry: ribbon(course(i), { from: role.from * HEIGHT, to: Math.max(role.to * HEIGHT, role.from * HEIGHT + 0.2), width: (y) => 0.13 + 0.1 * (y / HEIGHT), thickness: 0.075, sprout: Math.min(0.5, (role.to - role.from) * HEIGHT * 0.6) }),
        material: plastic(COLOURS[role.group]), colour: new THREE.Color(COLOURS[role.group]),
        middle: angleOf(i, (role.from + role.to) / 2 * HEIGHT),
      })),
      wires: Array.from({ length: WIRES }, (_, i) => ribbon((y) => ({ angle: i / WIRES * Math.PI * 2 - (y / HEIGHT) * TWIST, radius: flare(y) - 0.07 }), { from: 0, to: HEIGHT, width: () => 0.02, thickness: 0.02, sprout: 0.05, steps: 48 })),
      wire: printed(new THREE.MeshPhysicalMaterial({ color: "#2b6d6b", roughness: 0.45, clearcoat: 0.3 }), head, 0, false, true),
      hoops: years.map(({ year, at }) => ({ year, y: at * HEIGHT, geometry: new THREE.TorusGeometry(flare(at * HEIGHT) - 0.07, 0.014, 8, 72).rotateX(Math.PI / 2), label: yearLabel(String(year)) })),
      hoop: new THREE.MeshPhysicalMaterial({ color: "#9fd8cf", metalness: 1, roughness: 0.3 }),
      ring: new THREE.TorusGeometry(1, 0.009, 8, 96).rotateX(Math.PI / 2),
      hot: new THREE.MeshBasicMaterial({ color: "#ff9a6c", transparent: true, opacity: 0.85 }),
      bed: new THREE.CylinderGeometry(0.62, 0.66, 0.06, 72),
      plate: new THREE.MeshPhysicalMaterial({ color: "#123438", roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.2 }),
    };
  }, [head]);
  useEffect(() => () => {
    model.strips.forEach(({ geometry, material }) => { geometry.dispose(); material.dispose(); });
    model.hoops.forEach(({ geometry, label }) => { geometry.dispose(); label.dispose(); });
    [...model.wires, model.ring, model.bed, model.wire, model.hoop, model.hot, model.plate].forEach((part) => part.dispose());
  }, [model]);
  useEffect(() => { view.current.free = false; }, [selected]);
  useEffect(() => () => { delete el.dataset.tip; }, [el]);

  function stripAt(x: number, y: number) {
    ray.setFromCamera(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera);
    const meshes = strips.current.filter((mesh): mesh is THREE.Mesh => mesh !== null);
    const hit = ray.intersectObjects(meshes, false).find(({ object, point }) => object.parent!.worldToLocal(point.clone()).y <= head.value);
    return hit ? strips.current.indexOf(hit.object as THREE.Mesh) : -1;
  }
  useEffect(() => onTap(el, (x, y) => { const index = stripAt(x, y); if (index >= 0) onPick(roles[index].id); }));

  const dark = useMemo(() => new THREE.Color("#1d4146"), []);
  useFrame(({ clock }, delta) => {
    if (!root.current || !spin.current) return;
    const dt = frameTime(delta), v = view.current;
    const box = fitToSlot(root.current, el, size);
    root.current.scale.setScalar(Math.min(box.height / TALL, box.width / WIDE));
    root.current.rotation.x = TILT;

    const { dx } = takeDrag(el);
    if (dx) { v.free = true; v.speed = (dx * 0.008) / Math.max(dt, 0.008); }
    v.speed = ease(v.speed, 0, dx ? 0 : 2.4, dt);
    if (v.free) v.yaw += dx ? dx * 0.008 : v.speed * dt;
    else {
      const target = model.strips[chosen].middle - Math.PI / 2 + REST.yaw;
      const turn = Math.atan2(Math.sin(target - v.yaw), Math.cos(target - v.yaw));
      v.yaw = motion ? ease(v.yaw, v.yaw + turn, 3.2, dt) : v.yaw + turn;
    }
    spin.current.rotation.y = v.yaw + (motion ? Math.sin(clock.elapsedTime * 0.4) * 0.1 : 0) + (1 - appear.current) * 2.4;

    // The print head rises on arrival, then follows the time slider.
    v.height = motion ? ease(v.height, time, 7, dt) : time;
    head.value = v.height * HEIGHT * Math.min(1, appear.current * 1.02);
    if (ring.current) { ring.current.position.y = head.value; ring.current.scale.setScalar(flare(head.value) + 0.13); }

    const inside = pointer.over === el;
    if (inside && (pointer.x !== v.px || pointer.y !== v.py)) { v.over = stripAt(pointer.x, pointer.y); v.px = pointer.x; v.py = pointer.y; }
    if (!inside) v.over = -1;
    const tip = v.over < 0 ? "" : roles[v.over].item.short ?? roles[v.over].item.org;
    if ((el.dataset.tip ?? "") !== tip) { if (tip) el.dataset.tip = tip; else delete el.dataset.tip; }
    if (tip) { const rect = el.getBoundingClientRect(); el.style.setProperty("--tip-x", `${pointer.x - rect.left}px`); el.style.setProperty("--tip-y", `${pointer.y - rect.top}px`); }

    model.strips.forEach(({ material, colour }, i) => {
      const mesh = strips.current[i];
      if (!mesh) return;
      const on = i === chosen, lit = on || i === v.over;
      const out = ease(mesh.scale.x, on ? 1.2 : i === v.over ? 1.09 : 1, 7, dt);
      mesh.scale.set(out, 1, out);
      const dim = material.userData.dim = ease(material.userData.dim ?? 0, lit ? 0 : 0.58, 6, dt);
      material.color.lerpColors(colour, dark, dim);
    });
  });

  return (
    <group ref={root}>
      <group position={[0, -HEIGHT / 2, 0]}>
        <mesh geometry={model.bed} material={model.plate} position={[0, -0.05, 0]} receiveShadow />
        <mesh ref={ring} geometry={model.ring} material={model.hot} />
        {model.hoops.map(({ year, y, geometry, label }) => <group key={year} position={[0, y, 0]}>
          <mesh geometry={geometry} material={model.hoop} />
          <sprite position={[-flare(y) - 0.22, 0, 0]} scale={[0.72, 0.27, 1]} center={[1, 0.5] as unknown as THREE.Vector2}><spriteMaterial map={label} transparent depthWrite={false} /></sprite>
        </group>)}
        <group ref={spin}>
          {model.wires.map((geometry, i) => <mesh key={i} geometry={geometry} material={model.wire} />)}
          {model.strips.map(({ geometry, material }, i) => <mesh key={roles[i].id} ref={(mesh) => (strips.current[i] = mesh)} geometry={geometry} material={material} castShadow receiveShadow />)}
        </group>
      </group>
    </group>
  );
}
