import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createAdaptiveRenderer,
  createResourceTracker,
  createRoseglassMaterials,
  createSoftParticleTexture,
} from './dreamMaterials';

export interface MusicBoxCanvasProps {
  wound: boolean;
  isOpen: boolean;
  reducedMotion: boolean;
  onToggleOpen: () => void;
  onContextLost: () => void;
}

export function MusicBoxCanvas({
  wound,
  isOpen,
  reducedMotion,
  onToggleOpen,
  onContextLost,
}: MusicBoxCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ wound, isOpen, reducedMotion });
  const cbRef = useRef({ onToggleOpen, onContextLost });

  useEffect(() => {
    stateRef.current = { wound, isOpen, reducedMotion };
  }, [wound, isOpen, reducedMotion]);

  useEffect(() => {
    cbRef.current = { onToggleOpen, onContextLost };
  }, [onToggleOpen, onContextLost]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) {
      return;
    }

    const renderer = createAdaptiveRenderer(container, () =>
      cbRef.current.onContextLost(),
    );
    if (!renderer) {
      return;
    }

    const tracker = createResourceTracker();
    const mats = createRoseglassMaterials(tracker);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F7EFF2');
    scene.fog = new THREE.Fog('#F4EBF0', 7, 20);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 36);
    camera.position.set(0, 2.7, 5.4);
    camera.lookAt(0, 0.9, 0);

    scene.add(new THREE.HemisphereLight('#FFFDFB', '#DFCCD5', 1.35));
    const key = new THREE.DirectionalLight('#FFF3EA', 1.15);
    key.position.set(3.5, 5.8, 4.2);
    scene.add(key);

    const innerGlow = new THREE.PointLight('#F5C8D2', 0, 5.5, 1.5);
    innerGlow.position.set(0, 1.35, 0);
    scene.add(innerGlow);

    // Pearl pedestal
    const pedestal = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(2.15, 2.35, 0.36, 36)),
      mats.pearl,
    );
    pedestal.position.y = -0.18;
    scene.add(pedestal);

    // Music Box Root
    const boxGroup = new THREE.Group();
    boxGroup.position.y = 0.02;
    scene.add(boxGroup);

    // Pearl enamel base box
    const body = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(2.3, 0.95, 1.7)),
      mats.pearlIvory,
    );
    body.position.y = 0.48;
    boxGroup.add(body);

    // Blush velvet interior plate
    const velvet = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(2.08, 0.06, 1.48)),
      mats.softRose,
    );
    velvet.position.y = 0.96;
    boxGroup.add(velvet);

    // Rose-gold corner studs
    const cornerGeo = tracker.trackGeo(new THREE.SphereGeometry(0.08, 10, 10));
    [
      [-1.12, 0.92, -0.82],
      [1.12, 0.92, -0.82],
      [-1.12, 0.92, 0.82],
      [1.12, 0.92, 0.82],
    ].forEach(([cx, cy, cz]) => {
      const c = new THREE.Mesh(cornerGeo, mats.champagne);
      c.position.set(cx, cy, cz);
      boxGroup.add(c);
    });

    // Metallic clasp front
    const clasp = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(0.42, 0.24, 0.12)),
      mats.roseGold,
    );
    clasp.position.set(0, 0.88, 0.88);
    boxGroup.add(clasp);

    // Winding key on right side
    const keyPivot = new THREE.Group();
    keyPivot.position.set(1.22, 0.46, 0);
    const keyShaft = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 10)),
      mats.champagne,
    );
    keyShaft.rotation.z = Math.PI / 2;
    keyPivot.add(keyShaft);
    const keyLoopL = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.14, 0.032, 8, 20)),
      mats.roseGold,
    );
    keyLoopL.position.set(0.22, 0.1, 0);
    keyPivot.add(keyLoopL);
    const keyLoopR = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.14, 0.032, 8, 20)),
      mats.roseGold,
    );
    keyLoopR.position.set(0.22, -0.1, 0);
    keyPivot.add(keyLoopR);
    boxGroup.add(keyPivot);

    // Hinged lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.95, -0.85);
    const lid = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(2.34, 0.22, 1.74)),
      mats.pearlIvory,
    );
    lid.position.set(0, 0.11, 0.85);
    lidPivot.add(lid);

    const lidTrim = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.45, 0.028, 8, 32)),
      mats.roseGold,
    );
    lidTrim.rotation.x = Math.PI / 2;
    lidTrim.position.set(0, 0.23, 0.85);
    lidPivot.add(lidTrim);
    boxGroup.add(lidPivot);

    // Rotating miniature crystalline rose sculpture inside
    const sculpture = new THREE.Group();
    sculpture.position.set(0, 1.0, 0);
    const disc = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.48, 0.52, 0.06, 24)),
      mats.champagne,
    );
    sculpture.add(disc);

    const gemMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F0CDD4',
        emissive: '#B76E79',
        emissiveIntensity: 0.28,
        roughness: 0.15,
        metalness: 0.42,
      }),
    );
    const crystal = new THREE.Mesh(
      tracker.trackGeo(new THREE.OctahedronGeometry(0.32, 0)),
      gemMat,
    );
    crystal.position.y = 0.56;
    sculpture.add(crystal);

    const orbitRing = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.46, 0.015, 8, 32)),
      mats.roseGold,
    );
    orbitRing.position.y = 0.56;
    orbitRing.rotation.x = Math.PI / 2.6;
    sculpture.add(orbitRing);
    boxGroup.add(sculpture);

    // Soft floating musical motes
    const mCount = 36;
    const mPos = new Float32Array(mCount * 3);
    for (let i = 0; i < mCount; i += 1) {
      mPos[i * 3] = (Math.random() - 0.5) * 3.8;
      mPos[i * 3 + 1] = 1.0 + Math.random() * 2.2;
      mPos[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }
    const mGeo = tracker.trackGeo(new THREE.BufferGeometry());
    mGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
    const mTex = tracker.trackTex(createSoftParticleTexture('#FFFDFB', '#E0AD9A'));
    const mMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: mTex,
        color: '#E0AD9A',
        size: 0.15,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    const motes = new THREE.Points(mGeo, mMat);
    scene.add(motes);

    // Drag to inspect music box
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let yaw = 0.35;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        if (Math.abs(dx) > 4) {
          moved = true;
        }
        lastX = e.clientX;
        yaw += dx * 0.008;
      }
    };
    const onUp = () => {
      dragging = false;
      if (!moved) {
        cbRef.current.onToggleOpen();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) {
        return;
      }
      frameId = requestAnimationFrame(tick);
      if (document.hidden) {
        return;
      }

      const t = clock.getElapsedTime();
      const s = stateRef.current;

      boxGroup.rotation.y = THREE.MathUtils.lerp(
        boxGroup.rotation.y,
        yaw + (s.reducedMotion ? 0 : Math.sin(t * 0.3) * 0.08),
        0.08,
      );

      lidPivot.rotation.x = THREE.MathUtils.lerp(
        lidPivot.rotation.x,
        s.isOpen ? -1.48 : 0,
        0.065,
      );

      innerGlow.intensity = THREE.MathUtils.lerp(
        innerGlow.intensity,
        s.isOpen ? 2.1 : 0,
        0.06,
      );

      mMat.opacity = THREE.MathUtils.lerp(
        mMat.opacity,
        s.isOpen ? 0.72 : 0,
        0.06,
      );

      if (s.wound && !s.reducedMotion) {
        keyPivot.rotation.x += 0.04;
      }
      if (s.isOpen && !s.reducedMotion) {
        sculpture.rotation.y += 0.02;
        orbitRing.rotation.z += 0.015;
        motes.rotation.y += 0.004;
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      tracker.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="dream-canvas-host" />;
}

export default MusicBoxCanvas;
