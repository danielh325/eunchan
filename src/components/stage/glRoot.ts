import { addAfterEffect, addEffect, advance, createRoot, extend, invalidate } from "@react-three/fiber";
import * as THREE from "three";

// Only the classes our JSX names. r3f's <Canvas> registers all of three, which defeats tree-shaking.
extend({
  Group: THREE.Group, Mesh: THREE.Mesh, Points: THREE.Points, Sprite: THREE.Sprite, DirectionalLight: THREE.DirectionalLight,
  BoxGeometry: THREE.BoxGeometry, SphereGeometry: THREE.SphereGeometry,
  MeshPhysicalMaterial: THREE.MeshPhysicalMaterial, PointsMaterial: THREE.PointsMaterial, ShaderMaterial: THREE.ShaderMaterial, SpriteMaterial: THREE.SpriteMaterial,
});
export { addAfterEffect, addEffect, advance, createRoot, invalidate };
