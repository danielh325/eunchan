import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { storyCities } from "@/data/content";
import { dotLook, landDots } from "./landDots";
import { onSphere } from "./landmask";
import { printed, type PrintHead } from "./printed";
import { palette } from "./studio";

const LIFT = 0.22;

/** The story's globe: same radius and orientation as its particle version, with a flight path between the cities. */
export default function StoryGlobe({ head, radius }: { head: PrintHead; radius: number }) {
  const model = useMemo(() => {
    const cities = storyCities.map(([, lat, lon]) => new THREE.Vector3(...onSphere(lat, lon)));
    const arcs = cities.slice(1).map((to, i) => {
      const from = cities[i], angle = from.angleTo(to);
      const path = Array.from({ length: 33 }, (_, step) => {
        const s = step / 32;
        return from.clone().multiplyScalar(Math.sin((1 - s) * angle)).addScaledVector(to, Math.sin(s * angle)).multiplyScalar((1.005 + LIFT * Math.sin(Math.PI * s)) / Math.sin(angle));
      });
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 64, 0.0085, 8);
    });
    return {
      cities, arcs, ball: new THREE.SphereGeometry(1, 64, 48),
      dots: landDots(2.6, printed(new THREE.MeshStandardMaterial(dotLook), head, 0)),
      sea: printed(new THREE.MeshPhysicalMaterial({ color: "#0c2b30", roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.5 }), head, 0),
      path: printed(new THREE.MeshPhysicalMaterial({ color: palette.coral, emissive: palette.coral, emissiveIntensity: 0.45, roughness: 0.35 }), head, 0),
    };
  }, [head]);
  useEffect(() => () => {
    model.arcs.forEach((arc) => arc.dispose()); model.ball.dispose(); model.sea.dispose(); model.path.dispose();
    model.dots.geometry.dispose(); (model.dots.material as THREE.Material).dispose(); model.dots.dispose();
  }, [model]);
  return (
    <group scale={radius}>
      <mesh geometry={model.ball} material={model.sea} />
      <primitive object={model.dots} />
      {model.arcs.map((arc, i) => <mesh key={i} geometry={arc} material={model.path} />)}
      {model.cities.map((at, i) => <mesh key={i} geometry={model.ball} material={model.path} position={at} scale={0.028} />)}
    </group>
  );
}
