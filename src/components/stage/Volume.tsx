import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { chestShader, mouseShader, radiographShader, vertexShader } from "./scanShader";
import { SCANS, type ScanName } from "./scanAtlas";
import { loadScan, type Scan } from "./scans";
import { takeDrag, type ScanWindow } from "./stageStore";
import { volumePass } from "./volumePass";
import { Warm, ease, fitToSlot, frameTime, useAppear } from "./studio";

/** lowest shown density (as encoded by bake-scans.py), width, and how much the soft tissue is hidden */
const windows: Record<ScanWindow, [number, number, number]> = { lung: [0.02, 0.84, 0], soft: [0.33, 0.4, 0.35], bone: [0.42, 0.56, 1] };
const looks = { chest: chestShader, radiograph: radiographShader, mouse: mouseShader };
const KEY_LIGHT = new THREE.Vector3(-0.45, 0.75, 0.62).normalize();

/** The scan once it has arrived; undefined while loading, null if it cannot be shown. */
export function useScan(name: ScanName) {
  const [scan, setScan] = useState<Scan | null>();
  const { invalidate } = useThree();
  useEffect(() => {
    let alive = true;
    loadScan(name).then((value) => { if (alive) { setScan(value); invalidate(); } });
    return () => { alive = false; };
  }, [name, invalidate]);
  return scan;
}

/** One ray-marched scan. Whoever places it moves the cut, the window and the fade. */
export function useScanMesh(scan: Scan, look: keyof typeof looks) {
  const { gl, camera } = useThree();
  const mesh = useRef<THREE.Mesh>(null);
  const half = SCANS[look === "mouse" ? "mouse" : "chest"].half;
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader, fragmentShader: looks[look], blending: THREE.NoBlending, depthTest: false, depthWrite: false,
    uniforms: {
      uEye: { value: new THREE.Vector3() }, uLight: { value: new THREE.Vector3() }, uCut: { value: -1 }, uIn: { value: 0 },
      uWindow: { value: new THREE.Vector3(...windows.lung) }, uDensity: { value: scan.density }, uGuide: { value: scan.guide },
    },
  }), [scan, look]);
  const pass = useMemo(() => volumePass(material, half), [material, half]);
  useEffect(() => () => pass.dispose(), [pass]);
  const aim = (shown: number, cut: number) => {
    if (!mesh.current) return;
    const u = material.uniforms;
    mesh.current.updateWorldMatrix(true, false);
    mesh.current.worldToLocal(u.uEye.value.copy(camera.position));
    const light = u.uLight.value as THREE.Vector3;
    light.copy(KEY_LIGHT).applyMatrix3(new THREE.Matrix3().setFromMatrix4(mesh.current.matrixWorld).transpose()).normalize();
    u.uIn.value = shown;
    u.uCut.value = cut;
    pass.draw(gl, camera, mesh.current.matrixWorld);
  };
  return { mesh, material, aim, half, node: <mesh ref={mesh} geometry={pass.box} material={pass.shown} userData={{ pass }} /> };
}

/** The opened chest: a slice height of 0..1 and a display window, both eased. */
export function useChest(scan: Scan, preset: ScanWindow) {
  const chest = useScanMesh(scan, "chest");
  const cut = useRef(-1);
  const update = (slice: number, shown: number, dt: number, instant = false) => {
    const [x, y, z] = windows[preset], shownWindow = chest.material.uniforms.uWindow.value as THREE.Vector3;
    cut.current = ease(cut.current, (slice * 2 - 1) * chest.half[1], instant ? 60 : 9, dt);
    shownWindow.set(ease(shownWindow.x, x, 7, dt), ease(shownWindow.y, y, 7, dt), ease(shownWindow.z, z, 7, dt));
    chest.aim(shown, cut.current);
  };
  return { mesh: chest.mesh, node: chest.node, update };
}

type Props = { el: HTMLElement; slice: number; window: ScanWindow; motion: boolean };

function Chest({ el, slice, window: preset, motion, scan }: Props & { scan: Scan }) {
  const { size } = useThree();
  const chest = useChest(scan, preset);
  const appear = useAppear(2.2);
  const turn = useRef({ yaw: 0.45, pitch: 0.5 });

  useFrame(({ clock }, delta) => {
    const mesh = chest.mesh.current;
    if (!mesh) return;
    const dt = frameTime(delta), t = turn.current;
    const box = fitToSlot(mesh, el, size);
    mesh.scale.setScalar(Math.min(box.width / 2.2, box.height / 2));
    const { dx, dy } = takeDrag(el);
    t.yaw += dx * 0.008;
    t.pitch = Math.max(-0.2, Math.min(1.35, t.pitch + dy * 0.006));
    mesh.rotation.set(t.pitch, t.yaw + (motion ? Math.sin(clock.elapsedTime * 0.35) * 0.16 : 0), 0);
    chest.update(slice, appear.current, dt, !motion);
  });

  return chest.node;
}

export default function Volume(props: Props) {
  const scan = useScan("chest");
  return scan ? <Warm><Chest {...props} scan={scan} /></Warm> : null;
}
