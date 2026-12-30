import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createAdaptiveRenderer,
  createResourceTracker,
  createRoseglassMaterials,
  createSoftParticleTexture,
} from './dreamMaterials';

export interface TreasureBoxCanvasProps {
  unlocked: boolean;
  isOpen: boolean;
  reducedMotion: boolean;
  onUnlockClick: () => void;
  onContextLost: () => void;
}

export function TreasureBoxCanvas({
  unlocked,
  isOpen,
  reducedMotion,
  onUnlockClick,
  onContextLost,
}: TreasureBoxCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ unlocked, isOpen, reducedMotion });
  const cbRef = useRef({ onUnlockClick, onContextLost });

  useEffect(() => {
    stateRef.current = { unlocked, isOpen, reducedMotion };
  }, [unlocked, isOpen, reducedMotion]);

  useEffect(() => {
    cbRef.current = { onUnlockClick, onContextLost };
  }, [onUnlockClick, onContextLost]);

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
    scene.background = new THREE.Color('#F5EAEE');
    scene.fog = new THREE.Fog('#F2E5EC', 8, 22);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 42);
    camera.position.set(0, 2.75, 6.2);
    camera.lookAt(0, 1.0, 0);

    // Chamber Lighting
    const hemi = new THREE.HemisphereLight('#FFFDFB', '#DECAD6', 1.15);
    scene.add(hemi);
    const key = new THREE.DirectionalLight('#FFF5EE', 1.1);
    key.position.set(3.5, 6.2, 5.2);
    scene.add(key);

    const chestLight = new THREE.PointLight('#FFDFC8', 0, 8, 1.4);
    chestLight.position.set(0, 1.6, 0);
    scene.add(chestLight);

    // Reflective Pearl Chamber Floor
    const floorMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F7F0ED',
        roughness: 0.24,
        metalness: 0.12,
      }),
    );
    const floor = new THREE.Mesh(
      tracker.trackGeo(new THREE.CircleGeometry(9.5, 48)),
      floorMat,
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.36;
    scene.add(floor);

    // Background Chamber Arches
    [-3.2, 0, 3.2].forEach((ax) => {
      const arch = new THREE.Mesh(
        tracker.trackGeo(new THREE.TorusGeometry(2.1, 0.08, 10, 42, Math.PI)),
        mats.champagne,
      );
      arch.position.set(ax, 0.9, -4.6);
      scene.add(arch);
    });

    // Central Pedestal
    const pedestal = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(2.15, 2.45, 0.48, 36)),
      mats.pearl,
    );
    pedestal.position.y = -0.14;
    scene.add(pedestal);

    const pedRim = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(2.18, 0.035, 10, 48)),
      mats.roseGold,
    );
    pedRim.rotation.x = Math.PI / 2;
    pedRim.position.y = 0.09;
    scene.add(pedRim);

    // Detailed Sculpted Treasure Box Root
    const chest = new THREE.Group();
    chest.position.y = 0.12;
    scene.add(chest);

    // Body
    const body = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(2.55, 1.12, 1.72)),
      mats.pearlIvory,
    );
    body.position.y = 0.56;
    chest.add(body);

    // Metallic champagne straps
    [-0.95, 0.95].forEach((sx) => {
      const strap = new THREE.Mesh(
        tracker.trackGeo(new THREE.BoxGeometry(0.14, 1.16, 1.78)),
        mats.champagne,
      );
      strap.position.set(sx, 0.56, 0);
      chest.add(strap);
    });

    // Corner bosses
    const bossGeo = tracker.trackGeo(new THREE.SphereGeometry(0.085, 10, 10));
    [
      [-1.25, 0.12, -0.84],
      [1.25, 0.12, -0.84],
      [-1.25, 0.12, 0.84],
      [1.25, 0.12, 0.84],
      [-1.25, 1.06, -0.84],
      [1.25, 1.06, -0.84],
      [-1.25, 1.06, 0.84],
      [1.25, 1.06, 0.84],
    ].forEach(([bx, by, bz]) => {
      const boss = new THREE.Mesh(bossGeo, mats.roseGold);
      boss.position.set(bx, by, bz);
      chest.add(boss);
    });

    // Rose-gold lock plate + rotating roseglass centerpiece gem
    const lockPlate = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(0.46, 0.42, 0.1)),
      mats.champagne,
    );
    lockPlate.position.set(0, 0.92, 0.89);
    chest.add(lockPlate);

    const lockGemMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F0CDD4',
        emissive: '#B76E79',
        emissiveIntensity: 0.35,
        roughness: 0.14,
        metalness: 0.48,
      }),
    );
    const lockGem = new THREE.Mesh(
      tracker.trackGeo(new THREE.OctahedronGeometry(0.16, 0)),
      lockGemMat,
    );
    lockGem.position.set(0, 0.92, 0.98);
    chest.add(lockGem);

    // Hinged curved lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 1.12, -0.86);

    const lidBase = new THREE.Mesh(
      tracker.trackGeo(new THREE.BoxGeometry(2.6, 0.24, 1.76)),
      mats.blush,
    );
    lidBase.position.set(0, 0.12, 0.86);
    lidPivot.add(lidBase);

    const lidArch = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.86, 0.86, 2.56, 24, 1, false, 0, Math.PI)),
      mats.pearlIvory,
    );
    lidArch.rotation.z = Math.PI / 2;
    lidArch.rotation.x = -Math.PI / 2;
    lidArch.scale.set(1, 1, 0.56);
    lidArch.position.set(0, 0.24, 0.86);
    lidPivot.add(lidArch);

    [-0.95, 0.95].forEach((sx) => {
      const lidStrap = new THREE.Mesh(
        tracker.trackGeo(new THREE.BoxGeometry(0.14, 0.28, 1.8)),
        mats.roseGold,
      );
      lidStrap.position.set(sx, 0.13, 0.86);
      lidPivot.add(lidStrap);
    });
    chest.add(lidPivot);

    // Soft light beam cone emerging when opened
    const beamMat = tracker.trackMat(
      new THREE.MeshBasicMaterial({
        color: '#FFF3E4',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    const beam = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(1.75, 0.85, 3.8, 24, 1, true)),
      beamMat,
    );
    beam.position.set(0, 2.85, 0);
    scene.add(beam);

    // Rising golden-blush particles
    const pCount = 72;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 3.8;
      pPos[i * 3 + 1] = 0.6 + Math.random() * 3.8;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
    }
    const pGeo = tracker.trackGeo(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pTex = tracker.trackTex(createSoftParticleTexture('#FFFDFB', '#E0AD9A'));
    const pMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: pTex,
        color: '#F2C9B5',
        size: 0.19,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
    );
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Drag to inspect chest
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let yaw = 0.24;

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
        yaw += dx * 0.0075;
      }
    };
    const onUp = () => {
      dragging = false;
      if (!moved) {
        cbRef.current.onUnlockClick();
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

      chest.rotation.y = THREE.MathUtils.lerp(
        chest.rotation.y,
        yaw + (s.reducedMotion ? 0 : Math.sin(t * 0.25) * 0.08),
        0.07,
      );

      if (s.unlocked && !s.reducedMotion) {
        lockGem.rotation.z += 0.05;
        lockGemMat.emissiveIntensity = 0.9;
      } else {
        lockGemMat.emissiveIntensity = 0.35;
      }

      lidPivot.rotation.x = THREE.MathUtils.lerp(
        lidPivot.rotation.x,
        s.isOpen ? -1.45 : 0,
        0.055,
      );

      chestLight.intensity = THREE.MathUtils.lerp(
        chestLight.intensity,
        s.isOpen ? 3.2 : 0,
        0.06,
      );
      beamMat.opacity = THREE.MathUtils.lerp(
        beamMat.opacity,
        s.isOpen ? 0.22 : 0,
        0.06,
      );
      pMat.opacity = THREE.MathUtils.lerp(
        pMat.opacity,
        s.isOpen ? 0.92 : 0.42,
        0.06,
      );

      if (!s.reducedMotion) {
        const attr = pGeo.getAttribute('position') as THREE.BufferAttribute;
        const speed = s.isOpen ? 0.018 : 0.004;
        for (let i = 0; i < pCount; i += 1) {
          let py = attr.getY(i) + speed;
          if (py > 4.6) {
            py = 0.7;
          }
          attr.setY(i, py);
        }
        attr.needsUpdate = true;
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

export default TreasureBoxCanvas;
