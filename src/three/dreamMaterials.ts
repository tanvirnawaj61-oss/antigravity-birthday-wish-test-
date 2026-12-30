import * as THREE from 'three';
import { getAdaptivePixelRatio } from './webglSupport';

/**
 * Shared lightweight utilities for Phase 03 Three.js dream scenes.
 * Keeps draw calls, memory usage, and resource disposal uniform across modules.
 */

export interface SceneResourceTracker {
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T;
  trackMat: <T extends THREE.Material>(m: T) => T;
  trackTex: <T extends THREE.Texture>(t: T) => T;
  dispose: () => void;
}

export function createResourceTracker(): SceneResourceTracker {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  return {
    trackGeo<T extends THREE.BufferGeometry>(g: T): T {
      geometries.push(g);
      return g;
    },
    trackMat<T extends THREE.Material>(m: T): T {
      materials.push(m);
      return m;
    },
    trackTex<T extends THREE.Texture>(t: T): T {
      textures.push(t);
      return t;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}

export function createAdaptiveRenderer(
  container: HTMLDivElement,
  onContextLost: () => void,
): THREE.WebGLRenderer | null {
  const width = Math.max(1, container.clientWidth || 640);
  const height = Math.max(1, container.clientHeight || 420);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'default',
      alpha: false,
    });
  } catch {
    onContextLost();
    return null;
  }

  const maxDpr = width < 768 ? 1.25 : 1.5;
  renderer.setPixelRatio(getAdaptivePixelRatio(maxDpr));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    onContextLost();
  });

  return renderer;
}

/**
 * Generates a soft circular glow sprite texture without any external image asset.
 */
export function createSoftParticleTexture(
  innerColor = '#FFFDFB',
  outerColor = '#F0CDD4',
): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.42, outerColor);
    grad.addColorStop(1, 'rgba(255, 253, 251, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Shared sculptural heart extrusion geometry used in Cupid's Dream & accents.
 */
export function createHeartShape(scale = 0.055): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0, 2 * scale);
  shape.bezierCurveTo(
    0,
    5 * scale,
    -5 * scale,
    9 * scale,
    -9 * scale,
    4 * scale,
  );
  shape.bezierCurveTo(
    -13 * scale,
    -1 * scale,
    -8 * scale,
    -7 * scale,
    0,
    -12 * scale,
  );
  shape.bezierCurveTo(
    8 * scale,
    -7 * scale,
    13 * scale,
    -1 * scale,
    9 * scale,
    4 * scale,
  );
  shape.bezierCurveTo(
    5 * scale,
    9 * scale,
    0,
    5 * scale,
    0,
    2 * scale,
  );
  return shape;
}

/**
 * Reusable Roseglass palette material builders.
 */
export function createRoseglassMaterials(tracker: SceneResourceTracker) {
  return {
    pearl: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FBF7F4',
        roughness: 0.42,
        metalness: 0.06,
      }),
    ),
    pearlIvory: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FFFDFB',
        roughness: 0.34,
        metalness: 0.08,
      }),
    ),
    blush: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F7E3E6',
        roughness: 0.56,
        metalness: 0.05,
      }),
    ),
    softRose: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F0CDD4',
        roughness: 0.46,
        metalness: 0.08,
      }),
    ),
    roseGold: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#B76E79',
        roughness: 0.28,
        metalness: 0.72,
      }),
    ),
    champagne: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#E0AD9A',
        roughness: 0.3,
        metalness: 0.62,
      }),
    ),
    deepRose: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#8C2F4B',
        roughness: 0.38,
        metalness: 0.24,
      }),
    ),
    lavender: tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#EADFF2',
        roughness: 0.52,
        metalness: 0.06,
      }),
    ),
  };
}
