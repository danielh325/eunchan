import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { helixAt } from "@/components/signal/shapes";
import { mutationLabels } from "@/data/content";
import { printed, type PrintHead } from "./printed";
import { palette } from "./studio";

const RUNGS = 26;
const RADIUS = 0.85;

/** A glossy DNA double helix, 4 units tall, with the reported mutations as coral beads. */
export default function Helix({ head }: { head: PrintHead }) {
  const model = useMemo(() => {
    const gloss = (color: string, glow = 0) => printed(new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, emissive: color, emissiveIntensity: glow }), head, 0);
    const strands = [0, 1].map((strand) => {
      const path = new THREE.CatmullRomCurve3(Array.from({ length: 61 }, (_, i) => new THREE.Vector3(...helixAt(-2 + i / 15, strand))));
      return { strand, tube: new THREE.TubeGeometry(path, 180, 0.085, 14) };
    });
    const rung = new THREE.CylinderGeometry(0.036, 0.036, RADIUS, 12).rotateZ(Math.PI / 2).translate(RADIUS / 2, 0, 0);
    const rungs = new THREE.InstancedMesh(rung, gloss("#ffffff"), RUNGS * 2);
    const dummy = new THREE.Object3D(), tints = [palette.bone, "#1c8f86", "#d9cbb6", palette.teal].map((tint) => new THREE.Color(tint));
    for (let i = 0; i < RUNGS * 2; i++) {
      const y = -1.98 + (i >> 1) * 0.158, [x, , z] = helixAt(y, i % 2);
      dummy.position.set(0, y, 0);
      dummy.rotation.set(0, -Math.atan2(z, x), 0);
      dummy.updateMatrix();
      rungs.setMatrixAt(i, dummy.matrix);
      rungs.setColorAt(i, tints[(i % 2) + ((i >> 1) % 2) * 2]);
    }
    return { strands, rungs, ball: new THREE.SphereGeometry(1, 28, 20), backbones: [gloss(palette.bone), gloss("#17a594")], bead: gloss(palette.coral, 0.35) };
  }, [head]);
  useEffect(() => () => {
    model.strands.forEach(({ tube }) => tube.dispose());
    model.rungs.geometry.dispose(); (model.rungs.material as THREE.Material).dispose(); model.rungs.dispose();
    model.ball.dispose(); model.bead.dispose(); model.backbones.forEach((material) => material.dispose());
  }, [model]);

  return <>
    {model.strands.map(({ strand, tube }) => <group key={strand}>
      <mesh geometry={tube} material={model.backbones[strand]} />
      {[-2, 2].map((y) => <mesh key={y} geometry={model.ball} material={model.backbones[strand]} position={helixAt(y, strand)} scale={0.086} />)}
    </group>)}
    <primitive object={model.rungs} />
    {mutationLabels.map(([name, y, strand]) => <mesh key={name} geometry={model.ball} material={model.bead} position={helixAt(y, strand)} scale={0.17} />)}
  </>;
}
