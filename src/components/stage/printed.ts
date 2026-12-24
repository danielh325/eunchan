import * as THREE from "three";

/** How far the print head has travelled, in world y, shared by every printed part. */
export type PrintHead = { value: number };
const LAYERS = 118; // printed layers per unit of local height

/** A material that only exists below the print head; `ridges` adds visible layer lines. */
export function printed<T extends THREE.MeshStandardMaterial>(material: T, head: PrintHead, ridges = 0.2) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uHead = head;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vLayer; varying float vWorldY;")
      .replace("#include <project_vertex>", `#include <project_vertex>
        vLayer = position.y;
        vec4 printAt = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          printAt = instanceMatrix * printAt;
        #endif
        vWorldY = (modelMatrix * printAt).y;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vLayer; varying float vWorldY; uniform float uHead;")
      .replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (vWorldY > uHead) discard;")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        float layerPhase = vLayer * ${LAYERS.toFixed(1)};
        float layerFade = 1.0 - smoothstep(0.25, 0.9, fwidth(layerPhase));
        normal = normalize(normal + (viewMatrix * vec4(0.0, cos(layerPhase * 3.14159) * ${ridges.toFixed(3)} * layerFade, 0.0, 0.0)).xyz);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0, 0.55, 0.32) * 2.6 * (1.0 - smoothstep(0.0, 0.07, uHead - vWorldY));`);
  };
  material.customProgramCacheKey = () => `printed-${ridges}`;
  return material;
}
