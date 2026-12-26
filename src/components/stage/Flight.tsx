import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AHEAD, BEHIND, photoAt, photoPose, photoSize } from "./flightPath";
import { isHeld, onTap, pointer, takeDrag, type FlightPhoto } from "./stageStore";
import { loadPhoto } from "./tokenTexture";
import { ease, fitToSlot, frameTime, useAppear } from "./studio";

const TEXTURE_PX = 720;
const DRAG_TO_SCROLL = 2.2;
const MAX_BEND = 0.34;

const vertexShader = /* glsl */ `
uniform float uBend; varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  // The sheet lags behind at its edges, like paper pulled through air.
  p.z -= uBend * dot(p.xy, p.xy) * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
const fragmentShader = /* glsl */ `
uniform sampler2D uMap; uniform vec2 uSize; uniform float uAlpha; uniform float uLoaded; uniform float uLight; uniform float uShift;
varying vec2 vUv;
void main() {
  vec2 q = abs(vUv - 0.5) * uSize - uSize * 0.5 + 0.022;
  float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.022;
  float soft = fwidth(edge);
  float inside = 1.0 - smoothstep(-soft, soft, edge);
  if (inside * uAlpha < 0.004) discard;
  vec2 split = (vUv - 0.5) * uShift;
  vec3 photo = vec3(texture2D(uMap, vUv + split).r, texture2D(uMap, vUv).g, texture2D(uMap, vUv - split).b);
  vec3 color = mix(vec3(0.012, 0.045, 0.05), photo * uLight, uLoaded);
  color += vec3(0.5, 0.95, 0.88) * 0.22 * smoothstep(-0.006, -0.001, edge);
  gl_FragColor = vec4(color, inside * uAlpha);
  #include <colorspace_fragment>
}`;
const glowShader = {
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform vec3 uTint; uniform float uIn; varying vec2 vUv;
    void main(){ float d = 1.0 - smoothstep(0.0, 0.5, length(vUv - 0.5)); gl_FragColor = vec4(uTint, d * d * 0.55 * uIn);
    #include <colorspace_fragment>
    }`,
};

/** The photo's average colour, pushed to a usable brightness for the light behind it. */
function moodOf(texture: THREE.Texture) {
  const dot = document.createElement("canvas");
  dot.width = dot.height = 1;
  const g = dot.getContext("2d", { willReadFrequently: true });
  if (!g) return new THREE.Color("#12403f");
  g.drawImage(texture.image as HTMLCanvasElement, 0, 0, 1, 1);
  const [r, green, b] = g.getImageData(0, 0, 1, 1).data;
  const hsl = { h: 0, s: 0, l: 0 };
  new THREE.Color().setRGB(r / 255, green / 255, b / 255, THREE.SRGBColorSpace).getHSL(hsl);
  return new THREE.Color().setHSL(hsl.h, Math.min(0.75, hsl.s * 1.8 + 0.1), 0.2);
}

type Props = { el: HTMLElement; photos: FlightPhoto[]; onPick: (id: string) => void; onActive: (index: number) => void; motion: boolean };

/** A corridor of photographs. Page scroll flies the reader through it; speed bends the sheets. */
export default function Flight({ el, photos, onPick, onActive, motion }: Props) {
  const root = useRef<THREE.Group>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const { size, camera } = useThree();
  const appear = useAppear(2.6);
  const travel = useRef({ at: -1.6, speed: 0, active: -1 });
  const hovered = useRef<string | null>(null);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.PlaneGeometry(1, 1, 20, 14), []);
  const sheets = useMemo(() => photos.map(() => new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false,
    uniforms: { uMap: { value: null as THREE.Texture | null }, uSize: { value: new THREE.Vector2(1, 1) }, uBend: { value: 0 }, uAlpha: { value: 0 }, uLoaded: { value: 0 }, uLight: { value: 1 }, uShift: { value: 0 } },
  })), [photos]);
  const moods = useRef<(THREE.Color | undefined)[]>([]);
  const asked = useRef(new Set<number>());
  const glow = useMemo(() => new THREE.ShaderMaterial({ ...glowShader, transparent: true, depthWrite: false, depthTest: false, uniforms: { uTint: { value: new THREE.Color("#0c2b30") }, uIn: { value: 0 } } }), []);

  useEffect(() => () => { plane.dispose(); glow.dispose(); }, [plane, glow]);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      sheets.forEach((sheet) => { (sheet.uniforms.uMap.value as THREE.Texture | null)?.dispose(); sheet.dispose(); });
    };
  }, [sheets]);

  /** Only photos near the reader are downloaded. */
  function request(i: number) {
    if (asked.current.has(i)) return;
    asked.current.add(i);
    loadPhoto(photos[i].image, photos[i].aspect, TEXTURE_PX, (texture) => {
      if (!alive.current) { texture.dispose(); return; }
      sheets[i].uniforms.uMap.value = texture;
      moods.current[i] = moodOf(texture);
    });
  }

  const pick = (x: number, y: number) => {
    ray.setFromCamera(new THREE.Vector2((x / size.width) * 2 - 1, 1 - (y / size.height) * 2), camera);
    const seen = nodes.current.filter((node): node is THREE.Mesh => Boolean(node?.visible && (node.material as THREE.ShaderMaterial).uniforms.uAlpha.value > 0.3));
    return (ray.intersectObjects(seen, false)[0]?.object.userData.id as string | undefined) ?? null;
  };
  useEffect(() => onTap(el, (x, y) => { const id = pick(x, y); if (id) onPick(id); }));

  useFrame((_, delta) => {
    const group = root.current, section = el.closest(".flight");
    if (!group || !section) return;
    const dt = frameTime(delta), t = travel.current;
    const box = fitToSlot(group, el, size), room = box.width / box.height;
    group.scale.setScalar(box.height);

    const { dx } = takeDrag(el);
    if (dx) window.scrollBy({ top: -dx * DRAG_TO_SCROLL, behavior: "instant" });
    const range = section.clientHeight - el.clientHeight;
    const target = photoAt(range > 0 ? (el.getBoundingClientRect().top - section.getBoundingClientRect().top) / range : 0, photos.length);
    const before = t.at;
    t.at = motion ? ease(t.at, target, 6.5, dt) : target;
    t.speed = ease(t.speed, (t.at - before) / Math.max(dt, 0.004), 9, dt);
    const active = Math.min(photos.length - 1, Math.max(0, Math.round(t.at)));
    if (active !== t.active) { t.active = active; onActive(active); }
    const bend = motion ? Math.max(-MAX_BEND, Math.min(MAX_BEND, t.speed * 0.075)) : 0;

    const over = pointer.over === el;
    const lookX = over && motion ? (pointer.x / size.width) * 2 - 1 : 0, lookY = over && motion ? (pointer.y / size.height) * 2 - 1 : 0;
    group.rotation.y = ease(group.rotation.y, lookX * 0.07, 4, dt);
    group.rotation.x = ease(group.rotation.x, lookY * 0.045, 4, dt);
    hovered.current = over && !isHeld(el) ? pick(pointer.x, pointer.y) : null;
    if (over) el.style.cursor = hovered.current ? "pointer" : "";

    photos.forEach((photo, i) => {
      const node = nodes.current[i], u = sheets[i].uniforms, ahead = i - t.at;
      if (!node) return;
      node.visible = ahead < AHEAD && ahead > -BEHIND;
      if (!node.visible) return;
      request(i);
      const pose = photoPose(i, ahead, room), [width, height] = photoSize(photo.aspect, room);
      const hover = hovered.current === photo.id ? 1 : 0;
      node.position.set(pose.x, pose.y, pose.z);
      node.rotation.set(0, pose.turn, 0);
      const grown = ease(node.scale.y / height || 1, 1 + hover * 0.035, 10, dt);
      node.scale.set(width * grown, height * grown, 1);
      node.renderOrder = photos.length - i;
      u.uSize.value.set(width, height);
      u.uBend.value = bend;
      u.uShift.value = Math.abs(bend) * 0.05;
      u.uAlpha.value = pose.alpha * appear.current;
      u.uLoaded.value = ease(u.uLoaded.value, u.uMap.value ? 1 : 0, 5, dt);
      u.uLight.value = Math.max(0.35, 1 - Math.max(0, ahead) * 0.17);
    });
    glow.uniforms.uIn.value = appear.current;
    const mood = moods.current[active];
    if (mood) (glow.uniforms.uTint.value as THREE.Color).lerp(mood, 1 - Math.exp(-2.5 * dt));
  });

  return (
    <group ref={root}>
      <mesh geometry={plane} material={glow} position={[0, 0.05, -3]} scale={[4.6, 3.2, 1]} renderOrder={-1} />
      {photos.map((photo, i) => <mesh key={photo.id} ref={(node) => (nodes.current[i] = node)} geometry={plane} material={sheets[i]} userData={{ id: photo.id }} />)}
    </group>
  );
}
