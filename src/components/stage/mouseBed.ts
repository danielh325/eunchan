import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { printed, type PrintHead } from "./printed";
import { palette } from "./studio";

const RADIUS = 0.6, WALL = 0.05, SPREAD = 0.86; // trough cross-section, radians each side of straight down
const FRONT = -1.3, BACK = 1.4;

/** A shallow half-pipe along x, open above, with rounded lips. */
function trough(floor: number) {
  const shape = new THREE.Shape();
  const from = -Math.PI / 2 - SPREAD, to = -Math.PI / 2 + SPREAD;
  shape.absarc(0, 0, RADIUS + WALL, from, to, false);
  shape.absarc(Math.cos(to) * (RADIUS + WALL / 2), Math.sin(to) * (RADIUS + WALL / 2), WALL / 2, to, to + Math.PI, false);
  shape.absarc(0, 0, RADIUS, to, from, true);
  shape.absarc(Math.cos(from) * (RADIUS + WALL / 2), Math.sin(from) * (RADIUS + WALL / 2), WALL / 2, from + Math.PI, from + Math.PI * 2, false);
  const made = new THREE.ExtrudeGeometry(shape, { depth: BACK - FRONT, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 40 });
  return made.rotateY(Math.PI / 2).translate(FRONT, RADIUS + floor, 0);
}

/** An illustrative imaging bed: trough, nose cone, supports and tail, plus the scanner ring that travels along it. */
export function buildBed(bodyHalfHeight: number) {
  const head: PrintHead = { value: -99 };
  const floor = -bodyHalfHeight - 0.01;
  const group = new THREE.Group(), ring = new THREE.Group();
  const shell = printed(new THREE.MeshPhysicalMaterial({ color: "#21474a", roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), head, 0);
  const dark = printed(new THREE.MeshPhysicalMaterial({ color: "#16282b", roughness: 0.3, metalness: 0.5, clearcoat: 1, side: THREE.DoubleSide }), head, 0);
  const white = printed(new THREE.MeshPhysicalMaterial({ color: palette.bone, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.6 }), head, 0);
  const pink = printed(new THREE.MeshPhysicalMaterial({ color: "#d9a79a", roughness: 0.55 }), head, 0);
  const glow = printed(new THREE.MeshPhysicalMaterial({ color: palette.coral, emissive: palette.coral, emissiveIntensity: 2.2, roughness: 0.4 }), head, 0);
  const add = (to: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material) => { to.add(new THREE.Mesh(geometry, material)); };

  add(group, trough(floor), shell);
  // Nose cone and its gas line.
  const cone = new THREE.LatheGeometry([[0.05, 0], [0.075, 0.02], [0.08, 0.12], [0.19, 0.3], [0.2, 0.4], [0.18, 0.4], [0.17, 0.31], [0.06, 0.13]].map(([r, h]) => new THREE.Vector2(r, h)), 40);
  add(group, cone.rotateZ(-Math.PI / 2).translate(-1.24, -0.1, 0), dark);
  const line = new THREE.CatmullRomCurve3([[-1.22, -0.1, 0], [-1.45, -0.1, 0], [-1.62, -0.2, 0.05], [-1.75, -0.42, 0.1]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  add(group, new THREE.TubeGeometry(line, 24, 0.035, 12), dark);
  const feet = [-1, 1.1].map((x) => new THREE.BoxGeometry(0.16, 0.12, 0.5).translate(x, floor - WALL - 0.05, 0));
  add(group, mergeGeometries([...feet, new THREE.BoxGeometry(2.7, 0.05, 0.3).translate(0.05, floor - WALL - 0.13, 0)]), dark);
  // The scan ends at the hips, so the tail is modelled.
  const path = new THREE.CatmullRomCurve3([[0.9, 0.02, 0], [1.02, -0.06, 0.01], [1.16, floor + 0.05, 0.05], [1.27, floor + 0.045, 0.16], [1.24, floor + 0.07, 0.3], [1.08, floor + 0.12, 0.36]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const tail = new THREE.TubeGeometry(path, 60, 1, 12), points = tail.getAttribute("position"), centre = new THREE.Vector3(), point = new THREE.Vector3();
  for (let i = 0; i < points.count; i++) {
    const along = Math.floor(i / 13) / 60;
    path.getPointAt(along, centre);
    point.fromBufferAttribute(points, i).sub(centre).multiplyScalar(0.05 - 0.038 * along).add(centre);
    points.setXYZ(i, point.x, point.y, point.z);
  }
  add(group, tail, pink);

  const housing = new THREE.LatheGeometry([[0.64, -0.06], [0.7, -0.07], [0.73, -0.045], [0.73, 0.045], [0.7, 0.07], [0.64, 0.06], [0.62, 0.035], [0.62, -0.035], [0.64, -0.06]].map(([r, h]) => new THREE.Vector2(r, h)), 96);
  add(ring, housing.rotateZ(Math.PI / 2), white);
  add(ring, new THREE.TorusGeometry(0.62, 0.012, 10, 96).rotateY(Math.PI / 2), glow);
  group.add(ring);

  const dispose = () => {
    group.traverse((node) => { if (node instanceof THREE.Mesh) node.geometry.dispose(); });
    [shell, dark, white, pink, glow].forEach((material) => material.dispose());
  };
  return { group, ring, head, dispose };
}
