import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { isHeld, onTap, takeDrag, type Word } from "./stageStore";
import { ease, fitToSlot, frameTime, palette, useAppear } from "./studio";

const PICK_RADIUS = 60; // px
const LINE = 56; // atlas px per word
const ATLAS_W = 1024;
const WORD_H = 0.112; // of the sphere's radius

const vertexShader = /* glsl */ `
attribute vec3 aAt; attribute vec4 aRect; attribute float aGroup;
uniform float uActive; uniform float uIn;
varying vec2 vUv; varying float vAlpha; varying float vOn;
void main() {
  vec4 at = modelViewMatrix * vec4(aAt * mix(0.4, 1.0, uIn), 1.0);
  float unit = length(modelViewMatrix[0].xyz);
  float front = (at.z - modelViewMatrix[3].z) / unit;
  vOn = 1.0 - step(0.5, abs(aGroup - uActive));
  float h = ${WORD_H.toFixed(2)} * unit * mix(0.8, 1.05, smoothstep(-1.0, 1.0, front)) * (1.0 + 0.22 * vOn);
  at.xy += position.xy * vec2(aRect.z / aRect.w * ${ATLAS_W.toFixed(1)} / uAtlasH, 1.0) * h;
  vUv = aRect.xy + (position.xy + 0.5) * aRect.zw;
  vAlpha = uIn * mix(0.1, 1.0, smoothstep(-0.5, 0.75, front)) * (uActive < 0.0 ? 1.0 : mix(0.22, 1.0, vOn));
  gl_Position = projectionMatrix * at;
}`.replace("uniform float uIn;", "uniform float uIn; uniform float uAtlasH;");
const fragmentShader = /* glsl */ `
uniform sampler2D uAtlas; uniform vec3 uInk; uniform vec3 uMark;
varying vec2 vUv; varying float vAlpha; varying float vOn;
void main() {
  float a = texture2D(uAtlas, vUv).a * vAlpha;
  if (a < 0.02) discard;
  gl_FragColor = vec4(mix(uInk, uMark, vOn), a);
  #include <colorspace_fragment>
}`;

/** Draw every word once into a shared texture and remember where it landed. */
function atlasOf(words: Word[]) {
  const canvas = document.createElement("canvas");
  const g = canvas.getContext("2d");
  const face = getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif";
  const font = `700 40px ${face}`;
  if (g) g.font = font;
  let x = 0, row = 0;
  const spots = words.map(({ label }) => {
    const width = Math.min(ATLAS_W, Math.ceil(g?.measureText(label).width ?? 0) + 16);
    if (x + width > ATLAS_W) { x = 0; row++; }
    const spot = { x, row, width };
    x += width;
    return spot;
  });
  canvas.width = ATLAS_W; canvas.height = (row + 1) * LINE;
  if (g) {
    g.font = font; g.textBaseline = "middle"; g.fillStyle = "#fff";
    spots.forEach((spot, i) => g.fillText(words[i].label, spot.x + 8, spot.row * LINE + LINE / 2, spot.width - 16));
  }
  const rects = spots.flatMap((spot) => [spot.x / ATLAS_W, 1 - ((spot.row + 1) * LINE) / canvas.height, spot.width / ATLAS_W, LINE / canvas.height]);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return { texture, rects: new Float32Array(rects), height: canvas.height };
}

/** The toolkit as a turning sphere of words around a polished core; one draw call for all of them. */
export default function Words({ el, words, active, onPick, motion }: { el: HTMLElement; words: Word[]; active: string | null; onPick: (group: string) => void; motion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const ball = useRef<THREE.Group>(null);
  const { size, camera } = useThree();
  const appear = useAppear(2);
  const speed = useRef({ x: 0, y: 0 });
  const groups = useMemo(() => [...new Set(words.map((word) => word.group))], [words]);

  const cloud = useMemo(() => {
    const atlas = atlasOf(words);
    const at = words.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / words.length, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a));
    });
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.instanceCount = words.length;
    geometry.setAttribute("aAt", new THREE.InstancedBufferAttribute(new Float32Array(at.flatMap((p) => p.toArray())), 3));
    geometry.setAttribute("aRect", new THREE.InstancedBufferAttribute(atlas.rects, 4));
    geometry.setAttribute("aGroup", new THREE.InstancedBufferAttribute(new Float32Array(words.map((word) => groups.indexOf(word.group))), 1));
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false,
      uniforms: { uAtlas: { value: atlas.texture }, uAtlasH: { value: atlas.height }, uActive: { value: -1 }, uIn: { value: 0 }, uInk: { value: new THREE.Color(palette.bone) }, uMark: { value: new THREE.Color(palette.coral) } },
    });
    return { at, geometry, material, texture: atlas.texture };
  }, [words, groups]);
  useEffect(() => () => { cloud.geometry.dispose(); cloud.material.dispose(); cloud.texture.dispose(); }, [cloud]);

  useEffect(() => onTap(el, (x, y) => {
    if (!ball.current || !root.current) return;
    const at = new THREE.Vector3();
    let best = PICK_RADIUS, hit = -1;
    cloud.at.forEach((p, i) => {
      ball.current?.localToWorld(at.copy(p));
      if (root.current && at.z < root.current.position.z) return; // far side
      at.project(camera);
      const distance = Math.hypot(((at.x * 0.5 + 0.5) * size.width - x) * 0.6, ((0.5 - at.y * 0.5) * size.height - y) * 1.6);
      if (distance < best) { best = distance; hit = i; }
    });
    if (hit >= 0) onPick(words[hit].group);
  }), [el, camera, cloud, onPick, size, words]);

  useFrame((_, delta) => {
    if (!root.current || !ball.current) return;
    const dt = frameTime(delta), v = speed.current;
    const box = fitToSlot(root.current, el, size);
    root.current.scale.setScalar(Math.min(box.width * 0.42, box.height * 0.48));
    const { dx, dy } = takeDrag(el);
    if (isHeld(el)) { v.y = (dx * 0.007) / Math.max(dt, 0.008); v.x = (dy * 0.007) / Math.max(dt, 0.008); }
    else { v.y = ease(v.y, motion ? 0.16 : 0, 1.8, dt); v.x = ease(v.x, 0, 1.8, dt); }
    ball.current.rotation.y += v.y * dt;
    ball.current.rotation.x = Math.max(-0.9, Math.min(0.9, ball.current.rotation.x + v.x * dt));
    cloud.material.uniforms.uIn.value = appear.current;
    cloud.material.uniforms.uActive.value = active ? groups.indexOf(active) : -1;
  });

  return (
    <group ref={root}>
      <mesh scale={0.4}><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial color="#17827a" roughness={0.2} metalness={0.1} clearcoat={1} clearcoatRoughness={0.06} /></mesh>
      <group ref={ball} rotation={[0.25, 0, 0]}><mesh geometry={cloud.geometry} material={cloud.material} frustumCulled={false} /></group>
    </group>
  );
}
