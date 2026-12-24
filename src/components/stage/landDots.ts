import * as THREE from "three";
import { landPoints, onSphere } from "./landmask";

/** One small disc per land sample on the unit sphere, in a single draw call. */
export function landDots(step: number, material: THREE.Material) {
  const points = landPoints(step);
  const mesh = new THREE.InstancedMesh(new THREE.CircleGeometry(0.0155, 8), material, points.length);
  const dummy = new THREE.Object3D();
  points.forEach(([lat, lon], i) => {
    dummy.position.set(...onSphere(lat, lon, 1.004));
    dummy.lookAt(dummy.position.x * 2, dummy.position.y * 2, dummy.position.z * 2);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  return mesh;
}
export const dotLook = { color: "#f4ecdf", roughness: 0.4, metalness: 0.1, emissive: "#5c8f88", emissiveIntensity: 0.35 };
