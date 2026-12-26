import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { VolumePass } from "./volumePass";

/** Long lens: objects stay undistorted wherever their slot sits on the page. */
export const FOV = 28;
/** World height visible at z = 0; the story shapes are authored against this. */
export const WORLD_H = 12 * Math.tan(Math.PI / 8);
export const CAMERA_Z = WORLD_H / 2 / Math.tan((FOV * Math.PI) / 360);

export const palette = { bone: "#f4ecdf", coral: "#ff5c38", teal: "#2fd6bf", ink: "#0b1517" };

/** Frame-rate independent easing toward a target. */
export const ease = (value: number, target: number, rate: number, dt: number) => value + (target - value) * (1 - Math.exp(-rate * dt));
export const frameTime = (delta: number) => Math.max(0, Math.min(delta, 0.05));

/** Three softboxes in a dark room: a white key, a teal strip and a coral strip. */
export function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color("#0a1012");
    const geometry = new THREE.PlaneGeometry(1, 1);
    const materials: THREE.Material[] = [];
    const box = (color: string, power: number, position: [number, number, number], scale: [number, number]) => {
      const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
      materials.push(material);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      mesh.scale.set(scale[0], scale[1], 1);
      mesh.lookAt(0, 0, 0);
      room.add(mesh);
    };
    box("#fff4e6", 9, [-2, 5, 4], [5, 3]);
    box("#58ffe6", 7, [6, 0.5, -1], [1.6, 7]);
    box("#ff6a45", 5, [-6, -1.5, -2], [1.4, 6]);
    box("#dfeeff", 2, [1, -1, 7], [5, 1.5]);
    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(room, 0.03);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose(); pmrem.dispose(); geometry.dispose();
      materials.forEach((material) => material.dispose());
    };
  }, [gl, scene]);
  return <>
    <directionalLight position={[-3, 5, 6]} intensity={2.1} color="#fff1e2" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-radius={5}
      shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={3.2} shadow-camera-bottom={-3.2} shadow-camera-near={1} shadow-camera-far={16} />
    <directionalLight position={[5, 1, -3]} intensity={2.4} color="#46e9d2" />
  </>;
}

/** Keep a group centred on an HTML box and scaled to it; returns the box in world units. */
export function fitToSlot(group: THREE.Object3D, el: HTMLElement, viewport: { width: number; height: number }) {
  const rect = el.getBoundingClientRect();
  const unit = WORLD_H / viewport.height;
  group.position.x = (rect.left + rect.width / 2 - viewport.width / 2) * unit;
  group.position.y = (viewport.height / 2 - rect.top - rect.height / 2) * unit;
  return { width: rect.width * unit, height: rect.height * unit };
}

/** 0 → 1 as a scene enters, so every page assembles instead of popping in. */
export function useAppear(rate = 3.2) {
  const value = useRef(0);
  useFrame((_, delta) => { value.current = ease(value.current, 1, rate, frameTime(delta)); });
  return value;
}

/** Scans that are traced into a picture of their own before the group is drawn. */
function passesOf(group: THREE.Object3D) {
  const passes: VolumePass[] = [];
  group.traverse((node) => { if (node.userData.pass) passes.push(node.userData.pass as VolumePass); });
  return passes;
}

/** Draw a hidden group into one pixel. Drivers only finish a shader on its first draw, not when it is compiled. */
function drawOnce(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, group: THREE.Object3D) {
  const before: [THREE.Object3D, boolean, boolean][] = [];
  group.traverse((node) => { before.push([node, node.visible, node.frustumCulled]); node.visible = true; node.frustumCulled = false; });
  passesOf(group).forEach((pass) => pass.draw(gl, camera));
  gl.setScissor(0, 0, 1, 1);
  gl.setScissorTest(true);
  gl.render(scene, camera);
  gl.setScissorTest(false);
  before.forEach(([node, visible, culled]) => { node.visible = visible; node.frustumCulled = culled; });
}

/** Prepare a scene's shaders in the background and show it when they are ready, so it never stalls a scroll. */
export function Warm({ children, show = true, onReady }: { children: ReactNode; show?: boolean; onReady?: () => void }) {
  const group = useRef<THREE.Group>(null);
  const compiled = useRef(false);
  const [ready, setReady] = useState(false);
  const { gl, camera, scene, invalidate } = useThree();
  useEffect(() => {
    let alive = true;
    const done = () => { if (alive) { compiled.current = true; invalidate(); } };
    if (group.current) Promise.all([gl.compileAsync(group.current, camera, scene), ...passesOf(group.current).map((pass) => pass.compile(gl, camera))]).then(done, done);
    return () => { alive = false; };
  }, [gl, camera, scene, invalidate]);
  // Inside the frame, so the normal render that follows repaints the whole canvas.
  useFrame(() => {
    if (ready || !compiled.current || !group.current) return;
    compiled.current = false;
    drawOnce(gl, scene, camera, group.current);
    setReady(true);
    onReady?.();
  });
  return <group ref={group} visible={ready && show}>{children}</group>;
}
