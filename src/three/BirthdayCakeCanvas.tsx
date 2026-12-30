import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createAdaptiveRenderer,
  createResourceTracker,
  createRoseglassMaterials,
  createSoftParticleTexture,
} from './dreamMaterials';

export interface BirthdayCakeCanvasProps {
  litCandles: boolean[];
  wishTriggered: boolean;
  reducedMotion: boolean;
  onToggleCandle: (index: number) => void;
  onContextLost: () => void;
}

export function BirthdayCakeCanvas({
  litCandles,
  wishTriggered,
  reducedMotion,
  onToggleCandle,
  onContextLost,
}: BirthdayCakeCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ litCandles, wishTriggered, reducedMotion });
  const cbRef = useRef({ onToggleCandle, onContextLost });

  useEffect(() => {
    stateRef.current = { litCandles, wishTriggered, reducedMotion };
  }, [litCandles, wishTriggered, reducedMotion]);

  useEffect(() => {
    cbRef.current = { onToggleCandle, onContextLost };
  }, [onToggleCandle, onContextLost]);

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
    scene.background = new THREE.Color('#F7EBEF');
    scene.fog = new THREE.Fog('#F5E7EC', 8, 22);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 2.55, 6.2);
    camera.lookAt(0, 1.15, 0);

    // Lighting
    const hemi = new THREE.HemisphereLight('#FFFDFB', '#E5D3DB', 1.2);
    scene.add(hemi);
    const key = new THREE.DirectionalLight('#FFF5EE', 1.0);
    key.position.set(3, 6, 5);
    scene.add(key);

    const candlePointLight = new THREE.PointLight('#FFD7A8', 1.8, 7, 1.4);
    candlePointLight.position.set(0, 2.7, 0.4);
    scene.add(candlePointLight);

    // Pearl celebration table surface
    const table = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(3.2, 3.2, 0.25, 42)),
      mats.pearl,
    );
    table.position.y = -0.13;
    scene.add(table);

    // Cake Stand
    const standBase = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.9, 1.12, 0.16, 32)),
      mats.champagne,
    );
    standBase.position.y = 0.08;
    scene.add(standBase);

    const standStem = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.22, 0.34, 0.45, 24)),
      mats.roseGold,
    );
    standStem.position.y = 0.34;
    scene.add(standStem);

    const standPlate = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(1.75, 1.65, 0.12, 42)),
      mats.pearlIvory,
    );
    standPlate.position.y = 0.58;
    scene.add(standPlate);

    // Cake group (slowly rotates in overview)
    const cakeGroup = new THREE.Group();
    cakeGroup.position.y = 0.64;
    scene.add(cakeGroup);

    // Tier 1 (bottom blush frosted tier)
    const tier1 = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(1.38, 1.42, 0.72, 40)),
      mats.blush,
    );
    tier1.position.y = 0.36;
    cakeGroup.add(tier1);

    // Pearl frosting beading around Tier 1
    const beadGeo = tracker.trackGeo(new THREE.SphereGeometry(0.065, 10, 10));
    for (let i = 0; i < 20; i += 1) {
      const a = (i / 20) * Math.PI * 2;
      const bead = new THREE.Mesh(beadGeo, mats.pearlIvory);
      bead.position.set(Math.cos(a) * 1.38, 0.06, Math.sin(a) * 1.38);
      cakeGroup.add(bead);
    }

    // Rose-gold ribbon band
    const ribbon = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(1.4, 0.032, 8, 42)),
      mats.roseGold,
    );
    ribbon.rotation.x = Math.PI / 2;
    ribbon.position.y = 0.7;
    cakeGroup.add(ribbon);

    // Tier 2 (ivory frosted top tier)
    const tier2 = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.96, 1.0, 0.64, 36)),
      mats.pearlIvory,
    );
    tier2.position.y = 1.02;
    cakeGroup.add(tier2);

    // Delicate rose floral buds along Tier 2 rim
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const flower = new THREE.Mesh(
        tracker.trackGeo(new THREE.DodecahedronGeometry(0.11, 0)),
        i % 2 === 0 ? mats.softRose : mats.lavender,
      );
      flower.position.set(Math.cos(a) * 0.96, 0.78, Math.sin(a) * 0.96);
      cakeGroup.add(flower);
    }

    // Five interactive candles
    const flameMatBase = tracker.trackMat(
      new THREE.MeshBasicMaterial({ color: '#FFE6A8' }),
    );
    const flames: THREE.Mesh[] = [];
    const hitCandles: THREE.Object3D[] = [];
    const candleOffsets = [
      [0, 0],
      [-0.45, -0.22],
      [0.45, -0.22],
      [-0.36, 0.34],
      [0.36, 0.34],
    ];

    candleOffsets.forEach(([cx, cz], idx) => {
      const body = new THREE.Mesh(
        tracker.trackGeo(new THREE.CylinderGeometry(0.055, 0.06, 0.56, 14)),
        idx % 2 === 0 ? mats.champagne : mats.softRose,
      );
      body.position.set(cx, 1.62, cz);
      body.userData = { candleIndex: idx };
      cakeGroup.add(body);
      hitCandles.push(body);

      const flame = new THREE.Mesh(
        tracker.trackGeo(new THREE.ConeGeometry(0.075, 0.24, 12)),
        flameMatBase,
      );
      flame.position.set(cx, 2.02, cz);
      flame.userData = { candleIndex: idx };
      cakeGroup.add(flame);
      flames.push(flame);
      hitCandles.push(flame);
    });

    // Celebration burst particles on wish climax
    const pCount = 80;
    const pPos = new Float32Array(pCount * 3);
    const pVel: THREE.Vector3[] = [];
    for (let i = 0; i < pCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 1.4;
      pPos[i * 3 + 1] = 2.2;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
      pVel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.045,
          0.025 + Math.random() * 0.05,
          (Math.random() - 0.5) * 0.045,
        ),
      );
    }
    const pGeo = tracker.trackGeo(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pTex = tracker.trackTex(createSoftParticleTexture('#FFFDFB', '#E0AD9A'));
    const pMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: pTex,
        color: '#F5CAD5',
        size: 0.22,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    const burst = new THREE.Points(pGeo, pMat);
    scene.add(burst);

    // Click/tap candle toggle
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerUp = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitCandles, false);
      if (hits.length > 0 && typeof hits[0].object.userData.candleIndex === 'number') {
        cbRef.current.onToggleCandle(hits[0].object.userData.candleIndex as number);
      }
    };
    renderer.domElement.addEventListener('pointerup', onPointerUp);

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
    let burstAge = 0;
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

      if (!s.reducedMotion) {
        cakeGroup.rotation.y = Math.sin(t * 0.28) * 0.35;
      }

      const litCount = s.litCandles.filter(Boolean).length;
      flames.forEach((flame, idx) => {
        const isLit = s.litCandles[idx];
        flame.visible = isLit;
        if (isLit && !s.reducedMotion) {
          const flick = 1 + Math.sin(t * 9 + idx * 1.7) * 0.14;
          flame.scale.set(1, flick, 1);
        }
      });

      const targetHemi = litCount > 0 ? 1.05 : 1.32;
      hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, targetHemi, 0.06);
      candlePointLight.intensity = THREE.MathUtils.lerp(
        candlePointLight.intensity,
        litCount * 0.42,
        0.08,
      );

      if (s.wishTriggered && burstAge < 150) {
        burstAge += 1;
        pMat.opacity = Math.max(0, 1 - burstAge / 150);
        const attr = pGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < pCount; i += 1) {
          attr.setXYZ(
            i,
            attr.getX(i) + pVel[i].x,
            attr.getY(i) + pVel[i].y,
            attr.getZ(i) + pVel[i].z,
          );
          pVel[i].y -= 0.00045;
        }
        attr.needsUpdate = true;
      } else if (!s.wishTriggered) {
        burstAge = 0;
        pMat.opacity = 0;
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      tracker.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="dream-canvas-host" />;
}

export default BirthdayCakeCanvas;
