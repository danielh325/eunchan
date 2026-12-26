import * as THREE from "three";
import { vertexShader } from "./scanShader";

/** Drawn pixels per page pixel for a scan. Its samples are several pixels apart, so a retina screen's full count adds cost but no detail. */
const SCAN_DPR = 1.4;

const showPass = /* glsl */ `
uniform sampler2D uPass; uniform vec2 uScreen;
void main() {
  gl_FragColor = texture2D(uPass, gl_FragCoord.xy / uScreen);
  if (gl_FragColor.a < 0.004) discard;
}`;

export type VolumePass = ReturnType<typeof volumePass>;

/**
 * Traces a scan into its own smaller picture first. The box in the scene then shows that picture,
 * so the scan still passes in front of and behind solid objects as before.
 */
export function volumePass(heavy: THREE.ShaderMaterial, half: readonly [number, number, number]) {
  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const box = new THREE.BoxGeometry(half[0] * 2, half[1] * 2, half[2] * 2);
  const scene = new THREE.Scene(), traced = new THREE.Mesh(box, heavy);
  scene.matrixWorldAutoUpdate = false;
  traced.frustumCulled = false;
  scene.add(traced);
  const shown = new THREE.ShaderMaterial({
    vertexShader, fragmentShader: showPass, transparent: true, depthWrite: false, premultipliedAlpha: true,
    uniforms: { uPass: { value: target.texture }, uScreen: { value: new THREE.Vector2(1, 1) } },
  });
  const inTarget = (gl: THREE.WebGLRenderer, run: () => void) => { gl.setRenderTarget(target); run(); gl.setRenderTarget(null); };
  return {
    box, shown,
    compile(gl: THREE.WebGLRenderer, camera: THREE.Camera) {
      let done: Promise<unknown> = Promise.resolve();
      inTarget(gl, () => { done = gl.compileAsync(scene, camera); });
      return done;
    },
    draw(gl: THREE.WebGLRenderer, camera: THREE.Camera, at?: THREE.Matrix4) {
      if (at) traced.matrixWorld.copy(at);
      const screen = gl.getDrawingBufferSize(shown.uniforms.uScreen.value as THREE.Vector2), share = Math.min(1, SCAN_DPR / gl.getPixelRatio());
      target.setSize(Math.ceil(screen.x * share), Math.ceil(screen.y * share));
      inTarget(gl, () => gl.render(scene, camera));
    },
    dispose() { target.dispose(); box.dispose(); shown.dispose(); heavy.dispose(); },
  };
}
