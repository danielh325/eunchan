import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { carried } from "./pageLock";
import { WORLD_H, ease, frameTime, palette } from "./studio";

const COUNT = 420;

/** Moves the specks with the page the canvas is attached to, and brings them round again at the other edge. */
function followPage(shader: THREE.WebGLProgramParametersWithUniforms) {
  shader.uniforms.uCarried = carried;
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nuniform float uCarried;")
    .replace("#include <project_vertex>", "#include <project_vertex>\ngl_Position.y = (mod(gl_Position.y / gl_Position.w + uCarried + 1.1, 2.2) - 1.1) * gl_Position.w;");
}

/** Sparse floating specks that survive navigation; changing page stirs them. */
export default function Dust({ stir, motion }: { stir: string; motion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const speed = useRef(0);
  const geometry = useMemo(() => {
    const position = new Float32Array(COUNT * 3), color = new Float32Array(COUNT * 3);
    const teal = new THREE.Color(palette.teal), coral = new THREE.Color(palette.coral);
    for (let i = 0; i < COUNT; i++) {
      position.set([(Math.random() - 0.5) * WORLD_H * 3.4, (Math.random() - 0.5) * WORLD_H * 1.5, -1 - Math.random() * 5], i * 3);
      const tint = i % 9 ? teal : coral, dim = 0.15 + Math.random() * 0.5;
      color.set([tint.r * dim, tint.g * dim, tint.b * dim], i * 3);
    }
    const made = new THREE.BufferGeometry();
    made.setAttribute("position", new THREE.BufferAttribute(position, 3));
    made.setAttribute("color", new THREE.BufferAttribute(color, 3));
    return made;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => { speed.current = 1.5; }, [stir]);
  useFrame((_, delta) => {
    if (!points.current || !motion) return;
    const dt = frameTime(delta);
    speed.current = ease(speed.current, 0.012, 2.2, dt);
    points.current.rotation.y += speed.current * dt;
  });
  return <points ref={points} geometry={geometry} position={[0, 0, -2]}><pointsMaterial onBeforeCompile={followPage} size={0.035} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}
