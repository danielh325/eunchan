import * as THREE from "three";
import { CARD_H } from "./drumPath";

export const FOOT = 0.05; // height of the block a card stands in

const vertexShader = /* glsl */ `
attribute float aFlat; uniform float uFlat; varying vec2 vUv; varying vec3 vNormalV; varying vec3 vView;
void main() {
  vUv = uv;
  vec4 at = modelViewMatrix * vec4(mix(position, vec3(aFlat, position.y, 0.0), uFlat), 1.0);
  vNormalV = normalMatrix * mix(normal, vec3(0.0, 0.0, 1.0), uFlat);
  vView = -at.xyz;
  gl_Position = projectionMatrix * at;
}`;
const fragmentShader = /* glsl */ `
uniform sampler2D uMap; uniform vec4 uCrop; uniform float uAlpha; uniform float uLoaded; uniform float uLight;
varying vec2 vUv; varying vec3 vNormalV; varying vec3 vView;
#ifdef MIRROR
uniform mat4 projectionMatrix; uniform vec3 uCentre; uniform vec3 uUp; uniform float uReach;
#endif
void main() {
  vec2 size = vec2(1.0, ${CARD_H});
  vec2 q = abs(vUv - 0.5) * size - size * 0.5 + 0.028;
  float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.028;
  float soft = fwidth(edge);
  float inside = 1.0 - smoothstep(-soft, soft, edge);
#ifdef MIRROR
  // Where the line of sight meets the plate: only the plate reflects, and anything standing on it hides the reflection.
  vec3 hit = -vView * dot(uUp, uCentre) / dot(uUp, -vView);
  vec4 onPlate = projectionMatrix * vec4(hit, 1.0);
  gl_FragDepth = onPlate.z / onPlate.w * 0.5 + 0.5 - 0.00002;
  inside *= 0.62 * (1.0 - smoothstep(0.0, 0.85, vUv.y)) * step(distance(hit, uCentre), uReach);
#endif
  if (inside * uAlpha < 0.004) discard;
  // Seen from behind, a card would read backwards.
  vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
#ifdef MIRROR
  const float BLUR = 2.4;
#else
  const float BLUR = -0.6;
#endif
  vec3 color = mix(vec3(0.014, 0.05, 0.055), texture2D(uMap, uv * uCrop.xy + uCrop.zw, BLUR).rgb, uLoaded) * uLight;
#ifndef MIRROR
  // The studio's softbox slides across the gloss as a card turns.
  vec3 bounce = reflect(-normalize(vView), normalize(vNormalV) * (gl_FrontFacing ? 1.0 : -1.0));
  color += smoothstep(0.16, 0.0, abs(bounce.x + 0.42 + bounce.y * 0.3)) * 0.12 * uLight;
  color += vec3(0.5, 0.95, 0.88) * 0.24 * uLight * smoothstep(-0.006, -0.001, edge);
#endif
  gl_FragColor = vec4(color, inside * uAlpha);
  #include <colorspace_fragment>
}`;

const surface = { vertexShader, fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide } as const;

export const cardMaterial = () => new THREE.ShaderMaterial({
  ...surface,
  uniforms: { uMap: { value: null as THREE.Texture | null }, uCrop: { value: new THREE.Vector4(1, 1, 0, 0) }, uFlat: { value: 0 }, uAlpha: { value: 0 }, uLoaded: { value: 0 }, uLight: { value: 1 } },
});
/** The plate, as the reflections need to know it; all of them share one. */
export const plateUniforms = () => ({ uCentre: { value: new THREE.Vector3() }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uReach: { value: 1 } });
/** The same card seen in the plate. It shares the card's own values, so the two always agree. */
export const mirrorMaterial = (card: THREE.ShaderMaterial, plate: ReturnType<typeof plateUniforms>) =>
  new THREE.ShaderMaterial({ ...surface, defines: { MIRROR: 1 }, uniforms: { ...card.uniforms, ...plate } });

/** A 16:9 sheet bent to the ring, remembering where each point sits when flat. */
export function bentCard(radius: number, arc: number) {
  const geometry = new THREE.PlaneGeometry(1, CARD_H, 28, 1);
  const place = geometry.attributes.position, normal = geometry.attributes.normal;
  const flat = new Float32Array(place.count);
  for (let i = 0; i < place.count; i++) {
    const angle = place.getX(i) * arc;
    flat[i] = place.getX(i);
    place.setX(i, Math.sin(angle) * radius);
    place.setZ(i, Math.cos(angle) * radius - radius);
    normal.setXYZ(i, Math.sin(angle), 0, Math.cos(angle));
  }
  geometry.setAttribute("aFlat", new THREE.BufferAttribute(flat, 1));
  geometry.computeBoundingSphere();
  return geometry;
}
/** The printed block a card stands in, curved like the ring. */
export function footBlock(radius: number, arc: number) {
  const shape = new THREE.Shape(), half = arc * 0.3, middle = -Math.PI / 2;
  shape.absarc(0, 0, radius + 0.045, middle - half, middle + half, false);
  shape.absarc(0, 0, radius - 0.045, middle + half, middle - half, true);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: FOOT, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 16 }).rotateX(-Math.PI / 2).translate(0, 0, -radius);
}
