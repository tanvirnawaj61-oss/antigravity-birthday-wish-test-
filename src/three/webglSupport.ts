/**
 * Lightweight WebGL capability detection for Three.js scenes (Phases 02, 03, 04).
 * Ensures graceful fallback on older devices or disabled WebGL contexts without
 * pulling Three.js into the initial Phase 01 bundle.
 */

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(context);
  } catch {
    return false;
  }
}

/**
 * Caps device pixel ratio to protect mobile Safari performance and battery life.
 */
export function getAdaptivePixelRatio(maxRatio = 1.75): number {
  if (typeof window === 'undefined') {
    return 1;
  }
  return Math.min(window.devicePixelRatio || 1, maxRatio);
}
