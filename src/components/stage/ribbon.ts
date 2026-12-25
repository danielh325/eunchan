import * as THREE from "three";

/** Where a strip runs, by height: its angle around the axis and its distance from it. */
export type Course = (y: number) => { angle: number; radius: number };
type Strip = { from: number; to: number; width: (y: number) => number; thickness: number; /** how long the start takes to reach full size */ sprout: number; steps?: number };

const SIDES = 14;
const soften = (value: number) => Math.sign(value) * Math.sqrt(Math.abs(value)); // a circle becomes a rounded rectangle

/** A flat strip with rounded edges that climbs around the y axis, sprouting at one end and blunt at the other. */
export function ribbon(course: Course, { from, to, width, thickness, sprout, steps = 72 }: Strip) {
  const positions: number[] = [], indices: number[] = [];
  const at = (y: number) => { const { angle, radius } = course(y); return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius); };
  const cap = width(to) * 0.42;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, y = from + (to - from) * (1 - Math.cos(u * Math.PI)) / 2; // rings gather at the ends, where the shape changes
    const centre = at(y), along = at(y + 1e-3).sub(at(y - 1e-3)).normalize();
    const out = new THREE.Vector3(centre.x, 0, centre.z).normalize();
    const side = along.clone().cross(out).normalize(), normal = side.clone().cross(along);
    const grow = Math.sqrt(1 - (1 - Math.min(1, (y - from) / sprout)) ** 2);
    const blunt = Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - (to - y) / cap) ** 2));
    for (let j = 0; j < SIDES; j++) {
      const turn = (j / SIDES) * Math.PI * 2;
      const p = centre.clone()
        .addScaledVector(side, soften(Math.cos(turn)) * width(y) * 0.5 * grow * blunt)
        .addScaledVector(normal, soften(Math.sin(turn)) * thickness * 0.5 * (0.35 + 0.65 * grow) * Math.min(1, blunt * 1.6) * Math.min(1, grow * 4));
      positions.push(p.x, p.y, p.z);
      if (i === steps) continue;
      const a = i * SIDES + j, b = i * SIDES + (j + 1) % SIDES;
      indices.push(a, a + SIDES, b, b, a + SIDES, b + SIDES);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
