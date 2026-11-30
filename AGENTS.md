# Project rules
- All visible copy is typed in `src/data/content.ts`, keeping editorial changes independent of rendering.
- Imaging figures use plain Three.js and OrbitControls in `src/lib/dots.ts`; React components pass refs and own cleanup to prevent leaked contexts/listeners.
- Preserve the CT atlas byte-for-byte in public: voxel sampling depends on its original tile dimensions and pixel values.
- Native desktop scroll scrubs the CT slice; mobile uses a range input instead of a tall sticky section for accessible touch interaction.
- WebGL figures never gate DOM content; retain a radiograph image and 2D slice fallback when rendering is unavailable.
