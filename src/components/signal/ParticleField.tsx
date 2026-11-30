import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ANCHORS, buildShapes, nameShape, closingNameShape } from "./shapes";
import { CHAPTER_COUNT, computeState, closingState, weightOf, particleCountForDevice } from "./schedule";
import { signal } from "./store";
import { loadSpeckleShapes, SCAN_CHAPTERS, SCAN_SCALE } from "./speckle";

import { radiographLayout } from "./framing";

const AUTO_ROTATE = 0.08; // rad/s
const PARALLAX = 0.15; // rad
const PRINT_SPEED = 0.35; // layer height units / s

const vertex = /* glsl */ `
attribute vec3 aFrom; attribute vec3 aTo; attribute vec3 aColFrom; attribute vec3 aColTo;
attribute vec3 aNoise; attribute float aSeed; attribute float aLumFrom; attribute float aLumTo;
uniform float uMix; uniform float uSigma; uniform float uTime; uniform float uSize;
uniform float uPixelRatio; uniform float uLayer; uniform float uHand; uniform float uDensity;
varying vec3 vColor; varying float vAlpha;
void main() {
  vec3 p = mix(aFrom, aTo, uMix);
  // Stable ±0.004 normalized-unit jitter removes the atlas quantization grid.
  vec3 jitter = fract(sin(vec3(aSeed * 173.1, aSeed * 319.7, aSeed * 527.3)) * 43758.5453);
  p += (jitter * 0.008 - 0.004) * ${SCAN_SCALE.toFixed(1)};
  float luminance = mix(aLumFrom, aLumTo, uMix);
  float a = uTime * 0.35 + aSeed * 6.2831;
  vec3 n = aNoise + 0.18 * vec3(sin(a), cos(a * 1.3), sin(a * 0.7));
  p += n * uSigma;
  vColor = mix(aColFrom, aColTo, uMix);
  float above = step(uLayer, p.y);
  float band = 1.0 - smoothstep(0.0, 0.08, abs(p.y - uLayer));
  vAlpha = mix(1.0, mix(1.0, 0.28, above) + band * 0.9, uHand);
  vAlpha *= 1.0 - smoothstep(uDensity, uDensity + 0.1, aSeed);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.25 + 0.75 * sqrt(luminance)) * (0.8 + 0.2 * fract(aSeed * 7.31)) / -mv.z;
}`;
const fragment = /* glsl */ `
varying vec3 vColor; varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float s = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, s * s * vAlpha * 0.9);
}`;

function gaussian() {
  return Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random());
}

function Cloud({ count, wrap, labels }: { count: number; wrap: React.RefObject<HTMLDivElement>; labels: React.MutableRefObject<(HTMLSpanElement | null)[]> }) {
  const shapes = useMemo(() => [...buildShapes(count), closingNameShape(count)], [count]);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const pair = useRef(-1);
  const angle = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });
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
          uMix: { value: 0 }, uSigma: { value: 0 }, uTime: { value: 0 }, uSize: { value: 28 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.75) }, uLayer: { value: 0 }, uHand: { value: 0 }, uDensity: { value: 1 },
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
    loadSpeckleShapes(count).then((scans) => {
      if (!alive || !scans) return;
      scans.forEach((shape, i) => { shapes[SCAN_CHAPTERS[i]] = shape; });
      pair.current = -1; // Upload the current pair on the next frame, even mid-scroll.
    });
    return () => { alive = false; };
  }, [count, shapes]);

  // Rebuild the name shape once the display font is ready, so the text bitmap uses it.
  useEffect(() => {
    let alive = true;
    document.fonts?.load("800 158px 'Bricolage Grotesque'").then(() => {
      if (!alive) return;
      const fresh = nameShape(count);
      shapes[7] = fresh;
      shapes[8] = closingNameShape(count);
      pair.current = -1;
    }).catch(() => {});
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, shapes]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); geometry.dispose(); material.dispose(); };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const dt = Math.min(delta, 0.05);
    const s = computeState(signal.P);
    const closing = closingState(signal.fade);
    const k = signal.fade > 0 ? CHAPTER_COUNT - 1 : s.k;
    if (k !== pair.current) upload(k);
    const u = material.uniforms;
    u.uMix.value = signal.fade > 0 ? closing.mix : s.mix;
    u.uSigma.value = signal.fade > 0 ? closing.sigma : s.sigma;
    u.uDensity.value = closing.density;
    u.uTime.value += dt;
    u.uHand.value = weightOf(2, s);
    u.uLayer.value = -1.9 + ((u.uTime.value * PRINT_SPEED) % 4.2);

    // Flat shapes (X-ray, name) settle to face the camera instead of spinning.
    const flat = Math.min(1, weightOf(3, s) + weightOf(7, s));
    angle.current += AUTO_ROTATE * dt * (1 - flat);
    if (flat > 0) {
      const target = Math.round(angle.current / (Math.PI * 2)) * Math.PI * 2;
      angle.current += (target - angle.current) * Math.min(1, flat * dt * 3);
    }
    if (inner.current) inner.current.rotation.y = angle.current;
    if (outer.current) {
      const o = outer.current;
      o.rotation.y += (mouse.current.x * PARALLAX * (1 - flat) - o.rotation.y) * Math.min(1, dt * 2);
      o.rotation.x += (mouse.current.y * PARALLAX * 0.6 * (1 - flat) - o.rotation.x) * Math.min(1, dt * 2);
      // Fit the ~4.6-unit-wide shapes into the free area: right ~56% on desktop, full width on mobile.
      const mobile = size.width < 768;
      const worldH = 2 * 6 * Math.tan((22.5 * Math.PI) / 180);
      const worldW = worldH * (size.width / size.height);
      const area = mobile ? 0.92 : 0.56;
      const sc = Math.min(mobile ? 0.8 : 1, (worldW * area) / 4.6, (worldH * (mobile ? 0.6 : 0.9)) / 4.6);
      o.position.set(mobile ? 0 : worldW * (0.5 - area / 2), mobile ? worldH * 0.17 : 0, 0);
      const fit = radiographLayout(size.width, size.height);
      const xray = weightOf(3, s);
      o.position.x += (fit.x - o.position.x) * xray;
      o.position.y += (fit.y - o.position.y) * xray;
      o.scale.setScalar(sc + (fit.scale - sc) * xray);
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
        const behind = tmp.z < -0.4 ? 0.2 : 1;
        tmp.project(state.camera);
        const x = (tmp.x * 0.5 + 0.5) * size.width;
        const y = (-tmp.y * 0.5 + 0.5) * size.height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        el.style.opacity = String(w * behind);
      });
    }
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        <points ref={points} geometry={geometry} material={material} frustumCulled={false} />
      </group>
    </group>
  );
}

class GLBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function particleCount() {
  const narrow = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency ?? 8;
  return particleCountForDevice(narrow ? 767 : window.innerWidth, cores);
}

export default function ParticleField({ onFail }: { onFail: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const count = useMemo(particleCount, []);
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  return (
    <div ref={wrap} aria-hidden className="pointer-events-none fixed inset-0 z-0" data-scene-ready>
      <GLBoundary onFail={onFail}>
        <Canvas
          frameloop={visible ? "always" : "demand"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            const clearColor = getComputedStyle(document.documentElement).getPropertyValue("--particle-clear").trim();
            gl.setClearColor(clearColor, 1);
            gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onFail(); });
          }}
        >
          <Cloud count={count} wrap={wrap} labels={labels} />
        </Canvas>
      </GLBoundary>
      <div className="absolute inset-0 overflow-hidden">
        {ANCHORS.map((a, i) => (
          <span
            key={i}
            ref={(el) => (labels.current[i] = el)}
            className={`absolute left-0 top-0 whitespace-nowrap pl-3 font-mono text-[11px] tracking-wide opacity-0 ${
              a.tone === "amber" ? "text-amber" : "text-signal"
            }`}
          >
            <span className={`block ${a.align === "left" ? "-translate-x-full pr-6" : ""}`}>{a.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
