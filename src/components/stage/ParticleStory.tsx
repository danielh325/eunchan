import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ANCHORS, buildShapes, nameFont, nameShape, closingNoiseShape } from "@/components/signal/shapes";
import { CHAPTER_COUNT, computeState, closingState, weightOf, smooth } from "@/components/signal/schedule";
import { signal } from "@/components/signal/store";
import { loadSpeckleShapes, SCAN_CHAPTERS, SCAN_SCALE } from "@/components/signal/speckle";
import { isStacked, objectZone, radiographLayout } from "@/components/signal/framing";
import { whenIdle } from "@/lib/idle";
import Hand, { type HandPose } from "./Hand";
import { CHAPTER, PrintedInCloud, presence, useBuiltParts, type Stand } from "./StorySolids";
import StoryScans, { type Arrived } from "./StoryScans";
import type { PrintHead } from "./printed";
import { onTap, pointer, takeDrag } from "./stageStore";
import { CAMERA_Z, WORLD_H, ease, frameTime } from "./studio";

const AUTO_ROTATE = 0.08; // rad/s
const PARALLAX = 0.15; // rad
const GLOBE_START = -Math.PI / 2 - (30 * Math.PI) / 180; // East Africa faces the reader first
const HERO_SHIFT = 0.3; // the opening hand stands a little right of the later shapes; .hero-grip moves with it
const POINT_SIZE = 28 * (CAMERA_Z / 6); // keeps the authored dot size at the longer lens
const PRINT_SPEED = 0.35; // layer height units / s

const vertex = /* glsl */ `
attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aColFrom; attribute vec3 aColTo;
attribute vec3 aNoise; attribute float aSeed; attribute float aLumFrom; attribute float aLumTo;
uniform float uDetail; uniform float uMix; uniform float uSigma; uniform float uTime; uniform float uSize;
uniform float uPixelRatio; uniform float uLayer; uniform float uHand; uniform float uDensity;
uniform vec3 uPointer; uniform vec3 uShock;
varying vec3 vColor; varying float vAlpha;
void main() {
  // Spread the hand-off across seeds inside the high-noise part of the span.
  float phase = uMix + (aSeed - 0.5) * uMix * (1.0 - uMix);
  vec3 p = mix(aFrom, aTo, phase);
  // Stable ±0.004 normalized-unit jitter removes the atlas quantization grid.
  vec3 jitter = fract(sin(vec3(aSeed * 173.1, aSeed * 319.7, aSeed * 527.3)) * 43758.5453);
  p += (jitter * 0.008 - 0.004) * ${SCAN_SCALE.toFixed(1)};
  float luminance = mix(aLumFrom, aLumTo, phase);
  float a = uTime * 0.35 + aSeed * 6.2831;
  // The broad Gaussian field collapses first. Bright structures lock in
  // early, while dim points still trace small, independent eddies.
  float coarse = max(0.0, uSigma - 0.12 * uDetail);
  vec3 drift = vec3(sin(a), cos(a * 1.3), sin(a * 0.7));
  p += (aNoise + 0.18 * drift) * coarse;
  float residual = uDetail * mix(1.0, uDetail, luminance);
  p += (aNoise.yzx + 0.32 * drift.zxy) * (0.12 * residual);
  vColor = mix(aColFrom, aColTo, phase);
  float above = step(uLayer, p.y);
  float band = 1.0 - smoothstep(0.0, 0.08, abs(p.y - uLayer));
  vAlpha = mix(1.0, mix(1.0, 0.28, above) + band * 0.9, uHand);
  vAlpha *= 1.0 - smoothstep(uDensity, uDensity + 0.1, aSeed);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // The cloud parts around the cursor, and a click sends a ring through it.
  vec2 away = mv.xy - uPointer.xy;
  float near = exp(-dot(away, away) * 4.5) * uPointer.z;
  mv.xyz += vec3(normalize(away + 1e-4) * 0.34, 0.5) * near;
  vec2 blast = mv.xy - uShock.xy;
  float ring = length(blast) - uShock.z * 3.4;
  mv.xyz += vec3(normalize(blast + 1e-4), 0.8) * exp(-ring * ring * 10.0) * 0.5 * exp(-uShock.z * 1.7);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.25 + 0.75 * sqrt(luminance)) * (0.8 + 0.2 * fract(aSeed * 7.31)) / -mv.z;
}`;
const fragment = /* glsl */ `
varying vec3 vColor; varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float s = 1.0 - smoothstep(0.0, 0.5, d);
  gl_FragColor = vec4(vColor, s * s * vAlpha * 0.9);
}`;

function gaussian() {
  return Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random());
}

/** The hand opens the story and comes back in its own chapter. */
function handWeight(P: number) {
  const x = Math.min(1, Math.max(0, (P - 0.2) / 0.55));
  return Math.max(1 - smooth(x), presence(CHAPTER.hand, P));
}

type Props = { el: HTMLElement; shown: boolean; count: number; gripped: boolean; onGrip: () => void; motionEnabled: boolean; wrap: MutableRefObject<HTMLDivElement | null>; labels: MutableRefObject<(HTMLSpanElement | null)[]> };

export default function ParticleStory({ el, shown, count, gripped, onGrip, motionEnabled, wrap, labels }: Props) {
  const shapes = useMemo(() => [...buildShapes(count), closingNoiseShape(count)], [count]);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const pair = useRef(-1);
  const angle = useRef(GLOBE_START);
  const solid = useRef<THREE.Group>(null);
  const head = useMemo<PrintHead>(() => ({ value: -10 }), []);
  const printing = useRef(0);
  const turn = useRef({ yaw: -0.5, speed: 0 });
  const stand = useRef<Stand>({ x: 0, y: 0, scale: 1, yaw: 0, fit: 1 });
  const arrived = useRef<Arrived>({});
  const built = useBuiltParts();
  const shock = useRef({ x: 0, y: 0, age: 9 });
  const pose = useRef<HandPose>({ grip: false, near: 9, motion: motionEnabled });
  pose.current.grip = gripped;
  pose.current.motion = motionEnabled;
  const { size } = useThree();
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const noise = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      noise[i * 3] = gaussian(); noise[i * 3 + 1] = gaussian(); noise[i * 3 + 2] = gaussian();
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(new Float32Array(shapes[0].pos), 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(new Float32Array(shapes[1].pos), 3));
    g.setAttribute("aColFrom", new THREE.BufferAttribute(new Float32Array(shapes[0].col), 3));
    g.setAttribute("aColTo", new THREE.BufferAttribute(new Float32Array(shapes[1].col), 3));
    g.setAttribute("aLumFrom", new THREE.BufferAttribute(new Float32Array(shapes[0].lum), 1));
    g.setAttribute("aLumTo", new THREE.BufferAttribute(new Float32Array(shapes[1].lum), 1));
    g.setAttribute("aNoise", new THREE.BufferAttribute(noise, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [count, shapes]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uDetail: { value: 0 }, uMix: { value: 0 }, uSigma: { value: 0 }, uTime: { value: 0 }, uSize: { value: POINT_SIZE },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.75) }, uLayer: { value: 0 }, uHand: { value: 0 }, uDensity: { value: 1 },
          uPointer: { value: new THREE.Vector3(99, 99, 0) }, uShock: { value: new THREE.Vector3(0, 0, 9) },
        },
      }),
    [],
  );

  const upload = (k: number) => {
    const to = Math.min(k + 1, CHAPTER_COUNT);
    const set = (name: string, src: Float32Array) => {
      const a = geometry.getAttribute(name) as THREE.BufferAttribute;
      (a.array as Float32Array).set(src);
      a.needsUpdate = true;
    };
    set("aFrom", shapes[k].pos); set("aColFrom", shapes[k].col);
    set("aTo", shapes[to].pos); set("aColTo", shapes[to].col);
    set("aLumFrom", shapes[k].lum); set("aLumTo", shapes[to].lum);
    pair.current = k;
  };

  // Decode scans independently of the immediate DOM and procedural first frame.
  useEffect(() => {
    let alive = true;
    const cancel = whenIdle(() => {
      loadSpeckleShapes(count).then((scans) => {
        if (!alive || !scans) return;
        scans.forEach((shape, i) => { shapes[SCAN_CHAPTERS[i]] = shape; });
        pair.current = -1; // Upload the current pair on the next frame, even mid-scroll.
      });
    });
    return () => { alive = false; cancel(); };
  }, [count, shapes]);

  // Rebuild the name shape once the display font is ready, so the text bitmap uses it.
  useEffect(() => {
    let alive = true;
    document.fonts?.load(nameFont()).then(() => {
      if (!alive) return;
      const fresh = nameShape(count);
      shapes[7] = fresh;
      pair.current = -1;
    }).catch(() => {});
    return () => { alive = false; };
  }, [count, shapes]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  const toWorld = (x: number, y: number): [number, number] => {
    const unit = WORLD_H / size.height;
    return [(x - size.width / 2) * unit, (size.height / 2 - y) * unit];
  };
  useEffect(() => onTap(el, (x, y) => {
    const [wx, wy] = toWorld(x, y);
    shock.current = { x: wx, y: wy, age: 0 };
    if (handWeight(signal.P) > 0.6) onGrip();
  }));

  useFrame((state, delta) => {
    if (outer.current) outer.current.visible = shown;
    if (wrap.current && !shown) wrap.current.style.opacity = "1";
    if (!shown) { if (solid.current) solid.current.visible = false; return; }
    const dt = frameTime(delta);
    const s = computeState(signal.P);
    const closing = closingState(signal.fade);
    const k = signal.fade > 0 ? CHAPTER_COUNT - 1 : s.k;
    if (k !== pair.current) upload(k);
    const u = material.uniforms;
    u.uMix.value = signal.fade > 0 ? closing.mix : s.mix;
    u.uDetail.value = signal.fade > 0 ? 0 : s.detail;
    u.uSigma.value = signal.fade > 0 ? closing.sigma : s.sigma;
    const present = signal.fade > 0 ? 0 : handWeight(signal.P);
    const solids = signal.fade > 0 ? 0 : Math.max(signal.P > 1 ? present : 0, ...[CHAPTER.globe, CHAPTER.helix].map((chapter) => presence(chapter, signal.P)),
      ...[CHAPTER.mouse, CHAPTER.xray, CHAPTER.chest].map((chapter) => presence(chapter, signal.P) * (arrived.current[chapter] ?? 0) * 1.2)); // no stray points around a scan
    u.uDensity.value = closing.density * (1 - Math.max(solids * 0.93, signal.P > 1 ? 0 : present * 0.62));
    u.uPixelRatio.value = state.gl.getPixelRatio();

    const [px, py] = toWorld(pointer.x, pointer.y);
    const p3 = u.uPointer.value as THREE.Vector3;
    p3.set(ease(p3.x, px, 14, dt), ease(p3.y, py, 14, dt), ease(p3.z, pointer.over === el && motionEnabled ? 1 : 0, 5, dt));
    shock.current.age += dt;
    u.uShock.value.set(shock.current.x, shock.current.y, motionEnabled ? shock.current.age : 9);
    const { dx } = takeDrag(el);
    const t = turn.current;
    if (dx) t.speed = (dx * 0.007) / Math.max(dt, 0.008);
    t.speed = ease(t.speed, 0, dx ? 0 : 3.2, dt);
    t.yaw += dx ? dx * 0.007 : t.speed * dt;
    if (motionEnabled) u.uTime.value += dt;
    u.uHand.value = motionEnabled ? weightOf(2, s) : 0;
    u.uLayer.value = -1.9 + ((u.uTime.value * PRINT_SPEED) % 4.2);

    // Flat shapes (X-ray, name) settle to face the camera instead of spinning.
    const flat = Math.min(1, weightOf(4, s) + weightOf(7, s)) * (1 - closing.mix);
    if (motionEnabled) angle.current += AUTO_ROTATE * dt * (1 - flat);
    angle.current += (dx ? dx * 0.007 : t.speed * dt) * (1 - flat);
    if (flat > 0) {
      const target = Math.round(angle.current / (Math.PI * 2)) * Math.PI * 2;
      angle.current += (target - angle.current) * Math.min(1, flat * dt * 3);
    }
    const globe = presence(CHAPTER.globe, signal.P);
    if (globe > 0 && globe < 1 && signal.P < CHAPTER.globe) {
      const off = GLOBE_START - angle.current;
      angle.current += Math.atan2(Math.sin(off), Math.cos(off)) * (motionEnabled ? 1 - Math.exp(-6 * dt) : 1);
    }
    if (inner.current) inner.current.rotation.y = angle.current;
    if (outer.current) {
      const o = outer.current;
      o.rotation.y += ((motionEnabled ? (pointer.x > -1e3 ? (pointer.x / size.width) * 2 - 1 : 0) : 0) * PARALLAX * (1 - flat) - o.rotation.y) * Math.min(1, dt * 2);
      o.rotation.x += ((motionEnabled ? (pointer.x > -1e3 ? (pointer.y / size.height) * 2 - 1 : 0) : 0) * PARALLAX * 0.6 * (1 - flat) - o.rotation.x) * Math.min(1, dt * 2);
      // Fit the ~4.6-unit-wide shapes into the free area: right ~56% side by side, the band above the card when stacked.
      const stacked = isStacked(size.width, size.height);
      const zone = objectZone(size.width, size.height);
      const worldH = WORLD_H;
      const worldW = worldH * (size.width / size.height);
      const area = stacked ? 0.92 : 0.56;
      const tall = stacked ? (zone.bottom - zone.top) / size.height : Math.min(0.9, 1 - 84 / size.height);
      const drop = !stacked && size.height < 520 ? (30 / size.height) * worldH : 0; // a landscape phone's header takes a real share of the height
      const sc = Math.min(0.9, (worldW * area) / 4.6, (worldH * tall) / 4.6) * (1 - (stacked ? 0.04 : 0.16) * globe);
      o.position.set(stacked ? 0 : worldW * (0.47 - area / 2), stacked ? worldH * (0.5 - (zone.top + zone.bottom) / 2 / size.height) : -drop, 0);
      const fit = radiographLayout(size.width, size.height);
      const xray = weightOf(4, s);
      o.position.x += (fit.x - o.position.x) * xray;
      o.position.y += (fit.y - o.position.y) * xray;
      o.scale.setScalar(sc + (fit.scale - sc) * xray);
      stand.current = { x: o.position.x, y: o.position.y, scale: sc, yaw: t.yaw + 0.5, fit: fit.scale };

      // The solid hand shares the cloud's place and is printed from the cuff up.
      if (solid.current) {
        const h = solid.current;
        const centre = stacked ? o.position.y : 0.13 - drop;
        const hs = stacked ? sc : sc * 1.08;
        const hx = o.position.x + (stacked || signal.P > 1 ? 0 : HERO_SHIFT * present);
        h.visible = present > 0.002;
        h.position.set(hx, centre + 0.14 * hs, 0);
        h.scale.setScalar(hs);
        h.rotation.set(0.1, t.yaw + (motionEnabled ? Math.sin(state.clock.elapsedTime * 0.45) * 0.14 : 0) + (1 - present) * 1.2, -0.1);
        if (pose.current.ready) printing.current = motionEnabled ? Math.min(1, printing.current + dt / 2.6) : 1;
        head.value = centre + (-2.2 + 4.4 * Math.min(present, smooth(printing.current))) * hs;
        if (present > 0.995 && printing.current === 1) head.value = 99;
        pose.current.near = pointer.over === el ? (px - hx) / (0.8 * hs) * Math.sign(Math.cos(t.yaw) || 1) : 9;
      }
    }

    if (wrap.current) wrap.current.style.opacity = String(closing.opacity);

    // Project annotation anchors to screen space.
    if (points.current) {
      const mw = points.current.matrixWorld;
      ANCHORS.forEach((a, i) => {
        const el = labels.current[i];
        if (!el) return;
        const w = weightOf(a.chapter, s) * (1 - Math.min(1, s.sigma * 2)) * (1 - signal.fade);
        if (w < 0.01) { el.style.opacity = "0"; return; }
        tmp.set(a.pos[0], a.pos[1], a.pos[2]).applyMatrix4(mw);
        const behind = tmp.z < -0.15 ? 0 : 1; // the solid object covers it
        tmp.project(state.camera);
        const x = (tmp.x * 0.5 + 0.5) * size.width;
        const y = (-tmp.y * 0.5 + 0.5) * size.height;
        const flip = x > size.width - 96 ? " translateX(calc(-100% - 0.6rem))" : ""; // near the edge, read leftwards
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)${flip}`;
        el.style.opacity = String(w * behind);
      });
    }
  });

  return <>
    <group ref={solid}><Hand head={head} pose={pose} /></group>
    <group ref={outer}>
      <group ref={inner}>
        <points ref={points} geometry={geometry} material={material} frustumCulled={false} />
        <PrintedInCloud stand={stand} built={built} />
      </group>
    </group>
    <StoryScans stand={stand} arrived={arrived} motion={motionEnabled} />
  </>;
}
