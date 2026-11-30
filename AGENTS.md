# Project rules

- All site copy lives in typed `src/data/content.ts`; components never hardcode text — so content edits never touch components.
- Particle story: one `THREE.Points` in `src/components/signal/ParticleField.tsx`; chapter targets from `shapes.ts`; interpolation + noise in the vertex shader driven by `schedule.ts` — no per-frame JS loops over particles (performance).
- Scroll state is a mutable `signal` object in `signal/store.ts` read inside rAF/useFrame; React only re-renders on chapter change — avoids 60fps re-renders.
- `schedule.ts` is pure and unit-tested; keep σ/t mapping changes there.
- Lite mode (static SVG, no WebGL) defaults on for reduced motion, no WebGL, or ≤2 cores; user override persisted in localStorage — content must never depend on the canvas.
- `/cv` renders the same content data as plain printable HTML for ATS/slow devices.
- Native scrolling only: chapters are sticky sections; never scroll-jack.

- Packed scan data is served byte-for-byte from `/speckle-shapes.png`, decoded asynchronously without color conversion, and shared by WebGL and lite mode; procedural targets remain the failure fallback so text never waits for scans.
- Particle colors come from global CSS palette tokens; scan luminance drives shader brightness and point size, avoiding per-frame CPU particle loops.
- Shared route layout owns navigation, route titles and scroll reset; only the home route mounts story canvases, so content pages stay canvas-free.
- Normalize radiograph framing once after target generation/scan decoding and use a shared pure viewport fit, so depth cannot clip flat scans in either rendering mode.
- Experience, education, awards and programs use typed grouped records in the central content file; the interactive pages and printable CV share these records to prevent divergent facts.
- Keep hero CTAs in a typed two-action list and render social links separately, so contact additions cannot crowd the primary actions.
- Keep the hero sticky within its existing chapter span so removing ancillary content does not introduce an empty scroll interval or change particle timing.
- The shared footer derives page navigation, contacts and hero metrics from central content so all routes expose consistent information.
- Raster assets use CDN-hosted WebP pointers and generated intrinsic-size/srcset metadata; AssetImage reserves dimensions and prioritizes only images visible on mount to keep initial downloads small.
- Keep content routes and their gallery/research views lazy-loaded while the home route stays eager, so unrelated route code does not block the opening.
- Closing reuses the opening noise target and viewport-fixed scene at full particle density and schedule-controlled brightness; WebGL interpolates in the shader and lite mode crossfades static targets, so scrolling stays reversible without CPU particle loops.
- Projects share one single-image card layout and equal grid tracks without featured variants, so no project is visually promoted over its siblings.
