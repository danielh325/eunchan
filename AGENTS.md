# Project rules

- All site copy lives in typed `src/data/content.ts`; components never hardcode text — so content edits never touch components.
- One persistent, lazy-loaded WebGL canvas (`src/components/stage/Stage.tsx`) lives in the route layout and outlives navigation. Pages lend it a box with `StageSlot`; `stageStore.ts` holds the active views and pointer input. Every action in the canvas must also exist as an HTML control.
- Particle story: one `THREE.Points` in `src/components/stage/ParticleStory.tsx`; chapter targets from `shapes.ts`; interpolation + noise in the vertex shader driven by `schedule.ts` — no per-frame JS loops over particles (performance).
- Scroll state is a mutable `signal` object in `signal/store.ts` read inside rAF/useFrame; React only re-renders on chapter change — avoids 60fps re-renders.
- `schedule.ts` is pure and unit-tested; keep σ/t mapping changes there.
- Lite mode (static SVG, no WebGL) defaults on for reduced motion, no WebGL, or ≤2 cores; user override persisted in localStorage — content must never depend on the canvas.
- `/cv` renders the same content data as plain printable HTML for ATS/slow devices.
- Native scrolling only: chapters are equal-height sections; never scroll-jack.
- Type: Archivo for everything, Newsreader italic for small accents, DM Mono only for dates and the t/σ readout.

- Packed scan data is served byte-for-byte from `/speckle-shapes.webp`, decoded asynchronously without color conversion, and shared by WebGL and lite mode; procedural targets remain the failure fallback so text never waits for scans.
- Particle colors come from global CSS palette tokens; scan luminance drives shader brightness and point size, avoiding per-frame CPU particle loops.
- Shared route layout owns navigation, route titles and scroll reset.
- Normalize radiograph framing once after target generation/scan decoding and use a shared pure viewport fit, so depth cannot clip flat scans in either rendering mode.
- Experience, education, awards and programs use typed grouped records in the central content file; the interactive pages and printable CV share these records to prevent divergent facts.
- Keep hero CTAs in a typed two-action list and render social links separately, so contact additions cannot crowd the primary actions.
- The shared footer derives page navigation, contacts and hero metrics from central content so all routes expose consistent information.
- Photos also ship as AVIF (`public/avif`, listed in `src/data/avif.json`). After adding an image run `python3 scripts/optimize-images.py`; it only processes new ones and keeps each at 40 dB PSNR or better where possible.
- Fonts are self-hosted latin subsets in `src/assets/fonts`; add no external font links.
- `src/components/stage/glRoot.ts` registers only the three.js classes our JSX uses. Add a class there before using its tag, and never use r3f's `<Canvas>`: it pulls in all of three.js.
- Several slots can share the canvas at once. Drags, taps and hover are stored per slot element. `quality.ts` lowers resolution on slow devices, and rendering stops when no slot is on screen.
- Gallery: `PhotoFlight.tsx` owns the scroll length, caption and markers; `stage/Flight.tsx` draws the corridor along `stage/flightPath.ts`. It downloads only photos near the reader. The grid view is the plain alternative, and the only one in Lite.
- Raster assets use CDN-hosted WebP pointers and generated intrinsic-size/srcset metadata; AssetImage reserves dimensions and prioritizes only images visible on mount to keep initial downloads small.
- Keep content routes and their gallery/research views lazy-loaded while the home route stays eager, so unrelated route code does not block the opening.
- Closing reuses the opening noise target and viewport-fixed scene at full particle density and schedule-controlled brightness; WebGL interpolates in the shader and lite mode crossfades static targets, so scrolling stays reversible without CPU particle loops.
- Projects share one list-and-detail layout and equal-size 3D cards, so no project is visually promoted over its siblings. Selection and filters live in the URL.

- UI work: follow REDESIGN_BRIEF.md and use the project skills in `.agents/skills/`: `apple-design` (motion), `apple-hig-web` (type, spacing, color, layout), `web-design-guidelines` (final audit).
