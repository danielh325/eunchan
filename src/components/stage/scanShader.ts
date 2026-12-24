import { SCANS, type ScanName } from "./scanAtlas";

/** Centre of the nodule that the LIDC readers outlined, in the chest volume's scene units. */
export const NODULE = [0.2311, 0.0553, -0.3826] as const;

export const vertexShader = /* glsl */ `
varying vec3 vPos;
void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const vec3 = (v: readonly number[]) => `vec3(${v.map((n) => n.toFixed(4)).join(", ")})`;

const shared = (scan: ScanName) => /* glsl */ `
precision highp float; precision highp sampler3D;
varying vec3 vPos;
uniform vec3 uEye; uniform vec3 uLight; uniform float uCut; uniform vec3 uWindow; uniform float uIn;
uniform sampler3D uDensity; uniform sampler3D uGuide;
const vec3 HALF = ${vec3(SCANS[scan].half)};
const vec3 TEXEL = 2.0 * HALF / vec3(${SCANS[scan].cols}.0, ${SCANS[scan].slices}.0, ${SCANS[scan].rows}.0);
const vec3 NODULE = ${vec3(NODULE)};
const vec3 CORAL = vec3(1.0, 0.30, 0.17), TEAL = vec3(0.12, 0.72, 0.64), BONE = vec3(1.0, 0.93, 0.82);
// Columns run along x, rows run front to back, slices run upward.
vec3 at(vec3 p) { return vec3(p.x, -p.z, p.y) / HALF.xzy * 0.5 + 0.5; }
float density(vec3 p) { return texture(uDensity, at(p)).r; }
float guide(vec3 p) { return texture(uGuide, at(p)).r; }
// Four taps on a tetrahedron instead of six along the axes.
vec3 slope(vec3 p) {
  vec3 e = TEXEL * 1.1; vec2 k = vec2(1.0, -1.0);
  return (k.xyy * density(p + k.xyy * e) + k.yyx * density(p + k.yyx * e) + k.yxy * density(p + k.yxy * e) + k.xxx * density(p + k.xxx * e)) / e * 0.006;
}
bool enter(vec3 ray, out float t0, out float t1) {
  vec3 a = (-HALF - uEye) / ray, b = (HALF - uEye) / ray, lo = min(a, b), hi = max(a, b);
  t0 = max(max(lo.x, lo.y), lo.z); t1 = min(min(hi.x, hi.y), hi.z);
  return t1 > t0;
}
float dither() { return fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); }
/** Key light with a short shadow ray, a teal rim, and a tight highlight. */
vec3 lit(vec3 base, vec3 p, vec3 ray, vec3 n, float gloss) {
  vec3 normal = normalize(-n - ray * 0.06); // inside a bone the slope is only noise, so lean toward the viewer
  float key = clamp(dot(normal, uLight), 0.0, 1.0);
  float open = 1.0 - 0.6 * smoothstep(0.5, 0.9, density(p + uLight * 0.11));
  float rim = pow(1.0 - abs(dot(normal, ray)), 3.0);
  float shine = pow(clamp(dot(normal, normalize(uLight - ray)), 0.0, 1.0), 42.0);
  return base * (0.24 + 0.34 * clamp(-dot(normal, ray), 0.0, 1.0) + 1.05 * key * open) + TEAL * rim * 0.3 + vec3(1.0, 0.95, 0.88) * shine * gloss * open;
}
`;

/** A chest CT: glassy skin and lungs, solid bone, contrast-filled heart and vessels, opened at a movable slice. */
export const chestShader = /* glsl */ `${shared("chest")}
void main() {
  vec3 ray = normalize(vPos - uEye);
  float t0, t1;
  if (!enter(ray, t0, t1)) discard;
  vec3 color = vec3(0.0); float alpha = 0.0;
  float tCut = (uCut - uEye.y) / ray.y;
  if (uEye.y > uCut) {
    if (ray.y >= 0.0) discard;
    if (tCut > t0 && tCut < t1) {
      vec3 p = uEye + ray * tCut;
      float d = density(p);
      float body = smoothstep(0.015, 0.04, d);
      if (body > 0.0) {
        float grey = clamp((d - uWindow.x) / uWindow.y, 0.0, 1.0);
        color = mix(vec3(0.010, 0.024, 0.028), vec3(0.98, 0.96, 0.92), grey);
        float level = 1.0 - smoothstep(0.03, 0.07, abs(NODULE.y - uCut));
        float ring = abs(length(p.xz - NODULE.xz) - 0.115);
        color = mix(color, vec3(1.0, 0.36, 0.2), level * (1.0 - smoothstep(0.004, 0.009, ring)));
        alpha = mix(0.6, 0.985, smoothstep(0.1, 0.34, d)) * body; // the lungs stay a dark window into the chest
        color *= alpha;
      }
    }
    t0 = max(t0, tCut);
  } else if (ray.y > 0.0) t1 = min(t1, tCut);
  const int STEPS = 150;
  float dt = 0.0135;
  float t = t0 + dt * dither();
  for (int i = 0; i < STEPS; i++) {
    if (alpha > 0.97 || t > t1) break;
    vec3 p = uEye + ray * t; t += dt;
    float d = density(p);
    if (d < 0.02) { t += dt; continue; }
    float g = guide(p);
    float soft = 1.0 - uWindow.z;
    if (d < 0.1 && g < 0.08) { // plain lung: only a faint haze
      float a = 1.0 - exp(-(0.16 * soft + 0.05) * dt);
      color += (1.0 - alpha) * a * vec3(0.09, 0.23, 0.23); alpha += (1.0 - alpha) * a;
      continue;
    }
    float blood = smoothstep(0.5, 0.75, g) * smoothstep(0.56, 0.66, d);
    float bone = smoothstep(0.58, 0.74, d) * (1.0 - smoothstep(0.25, 0.5, g));
    float vessel = smoothstep(0.08, 0.3, g) * (1.0 - smoothstep(0.55, 0.75, g)) * smoothstep(0.13, 0.3, d);
    float nodule = (1.0 - smoothstep(0.085, 0.1, length(p - NODULE))) * smoothstep(0.24, 0.36, d);
    float solid = bone * 120.0 + blood * 42.0 * soft + vessel * 26.0 * soft + nodule * 60.0;
    float haze = (d < 0.16 ? 0.16 : 0.42) * soft + 0.05;
    vec3 n = slope(p);
    float edge = length(n);
    vec3 normal = edge > 0.0001 ? -n / edge : -ray;
    // Skin and lung walls: visible where they turn away from the eye, like glass.
    float grazing = pow(1.0 - abs(dot(normal, ray)), 2.0);
    float shell = smoothstep(0.02, 0.09, edge) * (1.0 - smoothstep(0.45, 0.62, d)) * (0.25 + 2.6 * grazing) * (0.35 + 0.65 * soft);
    float o = solid + haze + shell;
    vec3 c = vec3(0.16, 0.42, 0.42) * 0.55;
    if (solid > 0.4) {
      vec3 base = (BONE * bone * 120.0 + vec3(0.86, 0.13, 0.09) * blood * 42.0 + vec3(0.95, 0.42, 0.34) * vessel * 26.0 + vec3(1.0, 0.66, 0.16) * nodule * 60.0)
        / max(bone * 120.0 + blood * 42.0 + vessel * 26.0 + nodule * 60.0, 0.001);
      c = mix(c, lit(base, p, ray, n, 0.5), clamp(solid / o, 0.0, 1.0)) + vec3(1.0, 0.5, 0.1) * nodule * 0.35;
    } else c = mix(c, vec3(0.3, 0.85, 0.8), clamp(shell / o, 0.0, 1.0) * 0.75);
    float a = 1.0 - exp(-o * dt);
    color += (1.0 - alpha) * a * c; alpha += (1.0 - alpha) * a;
  }
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color / alpha, alpha * uIn);
}`;

/** The same chest as an X-ray would see it: every ray adds up what it passes through, from any side. */
export const radiographShader = /* glsl */ `${shared("chest")}
void main() {
  vec3 ray = normalize(vPos - uEye);
  float t0, t1;
  if (!enter(ray, t0, t1)) discard;
  const int STEPS = 64;
  float dt = (t1 - t0) / float(STEPS);
  float t = t0 + dt * dither();
  float soft = 0.0, dense = 0.0, vessels = 0.0, sweep = 0.0;
  for (int i = 0; i < STEPS; i++, t += dt) {
    vec3 p = uEye + ray * t;
    float d = density(p);
    if (d < 0.02) continue;
    float g = d > 0.1 ? guide(p) : 0.0;
    // The scan stops at the shoulders and the belly, so the film fades there instead of ending in a hard line.
    float fade = smoothstep(-HALF.y, -HALF.y + 0.16, p.y) * (1.0 - smoothstep(HALF.y - 0.1, HALF.y, p.y));
    soft += d * fade * dt;
    dense += smoothstep(0.6, 0.92, d) * (1.0 - 0.85 * smoothstep(0.4, 0.8, g)) * fade * dt;
    vessels += smoothstep(0.08, 0.3, g) * smoothstep(0.1, 0.34, d) * dt;
    sweep += exp(-pow((p.y - uCut) * 70.0, 2.0) - pow(p.z * 9.0, 2.0)) * smoothstep(1.0, 0.8, abs(p.x)) * dt;
  }
  float film = 1.0 - exp(-pow(soft * 2.3, 1.9));
  float bright = clamp(film * 0.56 + (1.0 - exp(-dense * 5.0)) * 0.6 + (1.0 - exp(-vessels * 7.0)) * 0.22, 0.0, 1.0);
  vec3 color = mix(vec3(0.03, 0.20, 0.21), vec3(0.42, 0.80, 0.78), smoothstep(0.05, 0.6, bright));
  color = mix(color, vec3(1.0, 0.97, 0.91), smoothstep(0.5, 1.0, bright));
  float beam = 1.0 - exp(-sweep * 14.0);
  color = mix(color, vec3(1.0, 0.45, 0.28), beam * 0.8);
  float alpha = clamp(smoothstep(0.0, 0.5, bright) + beam * 0.7, 0.0, 0.96);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color, alpha * uIn);
}`;

/** A whole mouse: skin ahead of the scanner ring (x > uCut), skeleton and PET uptake behind it. */
export const mouseShader = /* glsl */ `${shared("mouse")}
void main() {
  vec3 ray = normalize(vPos - uEye);
  float t0, t1;
  if (!enter(ray, t0, t1)) discard;
  vec3 color = vec3(0.0); float alpha = 0.0;
  const int STEPS = 120;
  float dt = min((t1 - t0) / float(STEPS), 0.016);
  float t = t0 + dt * dither();
  for (int i = 0; i < STEPS; i++) {
    if (alpha > 0.97 || t > t1) break;
    vec3 p = uEye + ray * t; t += dt;
    float d = density(p);
    if (d < 0.05) continue;
    float uptake = guide(p);
    float scanned = 1.0 - smoothstep(-0.015, 0.015, p.x - uCut);
    vec3 n = slope(p);
    float edge = length(n);
    vec3 normal = edge > 0.0001 ? -n / edge : -ray;
    float bone = smoothstep(0.52, 0.68, d) * 70.0 * scanned;
    float skin = smoothstep(0.14, 0.26, d) * 90.0 * (1.0 - scanned);
    float glass = smoothstep(0.03, 0.12, edge) * (1.0 - smoothstep(0.42, 0.55, d)) * (0.3 + 5.0 * pow(1.0 - abs(dot(normal, ray)), 2.0)) * scanned;
    float hot = smoothstep(0.42, 1.0, uptake) * 11.0 * scanned;
    float o = bone + skin + glass + hot + 0.3;
    vec3 c = vec3(0.10, 0.26, 0.27);
    if (bone + skin > 0.4) c = lit((BONE * bone + vec3(0.80, 0.70, 0.64) * skin) / (bone + skin), p, ray, n, bone > skin ? 0.55 : 0.12) * (bone + skin) / o;
    c += (vec3(0.3, 0.85, 0.8) * 0.75 * glass + mix(vec3(1.0, 0.2, 0.08), vec3(1.0, 0.82, 0.34), smoothstep(0.6, 1.0, uptake)) * 1.25 * hot) / o;
    c += vec3(1.0, 0.5, 0.3) * 1.6 * exp(-pow((p.x - uCut) * 55.0, 2.0));
    float a = 1.0 - exp(-o * dt);
    color += (1.0 - alpha) * a * c; alpha += (1.0 - alpha) * a;
  }
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color / alpha, alpha * uIn);
}`;
