# `src/three/` — Three.js Scene Modules

This directory holds lazy-loaded Three.js 3D scenes added in later phases:

- Phase 02 — Complete 3D Memory Museum
- Phase 03 — Complete Birthday Dream World (Cupid's Dream & Sakura Dream Garden)
- Phase 04 — Ultimate Gift Reveal & Final Website (Ultimate 3D Treasure Box)

Guidelines:
- Always dynamically import Three.js scenes (`React.lazy` / dynamic `import()`).
- Keep only one active full-screen WebGL canvas at a time.
- Use `getAdaptivePixelRatio()` from `./webglSupport.ts`.
- Pause rendering when the tab is hidden (`visibilitychange`).
- Dispose geometries, materials, textures, and renderers cleanly on unmount.
- Provide a lightweight non-WebGL fallback using `isWebGLAvailable()`.
