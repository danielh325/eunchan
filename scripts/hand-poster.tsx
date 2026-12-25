import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createRoot } from "../src/components/stage/glRoot";
import Hand, { type HandPose } from "../src/components/stage/Hand";
import { POSTER, posterStand } from "../src/components/stage/handPoster";
import { CAMERA_Z, FOV, Studio, WORLD_H } from "../src/components/stage/studio";

const stacked = location.search.includes("stacked");
const size = stacked ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const DPR = stacked ? 4 : 2.5;
const canvas = document.getElementById("stage") as HTMLCanvasElement;
const stand = posterStand(size.width, size.height);

function Still() {
  const pose = useRef<HandPose>({ grip: false, near: 9, motion: false });
  const frames = useRef(0);
  useFrame(({ gl, scene, camera }) => {
    if (!pose.current.ready || ++frames.current !== 20) return;
    gl.render(scene, camera);
    const px = size.height / WORLD_H, unit = stand.scale * px * DPR;
    const x = (size.width / 2 + stand.x * px) * DPR, y = (size.height / 2 - stand.y * px) * DPR;
    const crop = document.createElement("canvas");
    crop.width = Math.round((POSTER.right - POSTER.left) * unit);
    crop.height = Math.round((POSTER.top - POSTER.bottom) * unit);
    crop.getContext("2d")!.drawImage(canvas, -(x + POSTER.left * unit), -(y - POSTER.top * unit));
    const link = document.getElementById("picture") as HTMLAnchorElement;
    link.href = crop.toDataURL("image/png");
    link.innerHTML = `<img src="${link.href}" height="700" alt="">`;
  }, 1);
  return <group position={[stand.x, stand.y, 0]} rotation={POSTER.rotation} scale={stand.scale}><Hand head={{ value: 99 }} pose={pose} /></group>;
}

const root = createRoot(canvas);
root.configure({
  size: { ...size, top: 0, left: 0 }, dpr: DPR, frameloop: "always", shadows: "soft",
  camera: { position: [0, 0, CAMERA_Z], fov: FOV, near: 1, far: 40 },
  gl: { antialias: true, alpha: true, preserveDrawingBuffer: true },
  onCreated: ({ gl }) => { gl.toneMapping = THREE.NeutralToneMapping; gl.setClearColor(0x000000, 0); },
});
root.render(<><Studio /><Still /></>);
