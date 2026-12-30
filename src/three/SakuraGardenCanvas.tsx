import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createAdaptiveRenderer,
  createResourceTracker,
  createRoseglassMaterials,
  createSoftParticleTexture,
} from './dreamMaterials';

export type SakuraInteractable = 'lantern' | 'flower' | 'tree' | 'pond';

export interface SakuraGardenCanvasProps {
  lanternLit: boolean;
  flowerBloomed: boolean;
  petalShowerTick: number;
  rippleTick: number;
  reducedMotion: boolean;
  onInteract: (element: SakuraInteractable) => void;
  onContextLost: () => void;
}

export function SakuraGardenCanvas({
  lanternLit,
  flowerBloomed,
  petalShowerTick,
  rippleTick,
  reducedMotion,
  onInteract,
  onContextLost,
}: SakuraGardenCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    lanternLit,
    flowerBloomed,
    petalShowerTick,
    rippleTick,
    reducedMotion,
  });
  const callbacksRef = useRef({ onInteract, onContextLost });

  useEffect(() => {
    stateRef.current = {
      lanternLit,
      flowerBloomed,
      petalShowerTick,
      rippleTick,
      reducedMotion,
    };
  }, [lanternLit, flowerBloomed, petalShowerTick, rippleTick, reducedMotion]);

  useEffect(() => {
    callbacksRef.current = { onInteract, onContextLost };
  }, [onInteract, onContextLost]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) {
      return;
    }

    const renderer = createAdaptiveRenderer(container, () =>
      callbacksRef.current.onContextLost(),
    );
    if (!renderer) {
      return;
    }

    const tracker = createResourceTracker();
    const mats = createRoseglassMaterials(tracker);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F2DCE5');
    scene.fog = new THREE.Fog('#EED7E4', 8.5, 24);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 50);
    camera.position.set(0, 2.75, 9.2);

    // Golden-pink twilight lighting
    scene.add(new THREE.HemisphereLight('#FFF5EE', '#D8C2DA', 1.35));
    const twilightSun = new THREE.DirectionalLight('#FFD9C8', 1.0);
    twilightSun.position.set(-4, 5, -6);
    scene.add(twilightSun);

    const lanternLight = new THREE.PointLight('#FFDFBA', 0.4, 8, 1.5);
    lanternLight.position.set(2.3, 1.6, 1.5);
    scene.add(lanternLight);

    // Ground meadow
    const groundMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#EBDDE6',
        roughness: 0.9,
      }),
    );
    const ground = new THREE.Mesh(
      tracker.trackGeo(new THREE.PlaneGeometry(34, 34)),
      groundMat,
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // Softly reflective twilight pond
    const pondMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#EADFF2',
        emissive: '#B76E79',
        emissiveIntensity: 0.08,
        roughness: 0.12,
        metalness: 0.48,
      }),
    );
    const pond = new THREE.Mesh(
      tracker.trackGeo(new THREE.CircleGeometry(2.65, 36)),
      pondMat,
    );
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(0.3, 0.02, 0.4);
    pond.userData = { interact: 'pond' as SakuraInteractable };
    scene.add(pond);

    // Expanding ripple ring on pond
    const rippleMat = tracker.trackMat(
      new THREE.MeshBasicMaterial({
        color: '#FFFDFB',
        transparent: true,
        opacity: 0,
      }),
    );
    const rippleRing = new THREE.Mesh(
      tracker.trackGeo(new THREE.RingGeometry(0.3, 0.42, 32)),
      rippleMat,
    );
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.set(0.3, 0.04, 0.4);
    scene.add(rippleRing);

    // Winding stepping stones
    const stoneGeo = tracker.trackGeo(new THREE.CylinderGeometry(0.38, 0.42, 0.06, 12));
    [
      [-0.4, 3.8],
      [-0.1, 3.1],
      [-1.1, 2.3],
      [-1.8, 1.3],
      [-2.1, 0.1],
      [-1.3, -1.3],
    ].forEach(([sx, sz]) => {
      const stone = new THREE.Mesh(stoneGeo, mats.pearl);
      stone.position.set(sx, 0.03, sz);
      scene.add(stone);
    });

    // Small arched romantic bridge over the pond edge
    const bridge = new THREE.Group();
    bridge.position.set(0.3, 0.1, -0.75);
    const archMesh = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(1.75, 0.16, 10, 28, Math.PI)),
      mats.champagne,
    );
    archMesh.scale.set(1.2, 0.48, 2.4);
    archMesh.position.y = -0.05;
    bridge.add(archMesh);
    scene.add(bridge);

    // Flower-covered twilight arch framing the background path
    const gardenArch = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(2.0, 0.075, 8, 36, Math.PI)),
      mats.roseGold,
    );
    gardenArch.position.set(0, 0.9, -4.6);
    scene.add(gardenArch);

    // Varied layered Sakura blossom trees
    const trunkMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({ color: '#6E4952', roughness: 0.92 }),
    );
    const blossomMatA = tracker.trackMat(
      new THREE.MeshStandardMaterial({ color: '#F7E3E6', roughness: 0.72 }),
    );
    const blossomMatB = tracker.trackMat(
      new THREE.MeshStandardMaterial({ color: '#F0CDD4', roughness: 0.68 }),
    );
    const blossomMatC = tracker.trackMat(
      new THREE.MeshStandardMaterial({ color: '#FFFDFB', roughness: 0.74 }),
    );

    const buildTree = (x: number, z: number, scale: number, tagInteract = false) => {
      const tree = new THREE.Group();
      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);

      const trunk = new THREE.Mesh(
        tracker.trackGeo(new THREE.CylinderGeometry(0.16, 0.28, 2.2, 10)),
        trunkMat,
      );
      trunk.position.y = 1.05;
      trunk.rotation.z = x > 0 ? 0.08 : -0.08;
      if (tagInteract) {
        trunk.userData = { interact: 'tree' as SakuraInteractable };
      }
      tree.add(trunk);

      const clusters = [
        [0, 2.5, 0, 1.05, blossomMatB],
        [-0.75, 2.2, 0.35, 0.78, blossomMatA],
        [0.8, 2.25, -0.25, 0.82, blossomMatC],
        [-0.25, 2.85, -0.3, 0.68, blossomMatA],
        [0.35, 2.65, 0.45, 0.65, blossomMatB],
      ] as const;

      clusters.forEach(([cx, cy, cz, r, mat]) => {
        const puff = new THREE.Mesh(
          tracker.trackGeo(new THREE.DodecahedronGeometry(r, 1)),
          mat,
        );
        puff.position.set(cx, cy, cz);
        puff.scale.set(1.18, 0.76, 1.05);
        if (tagInteract) {
          puff.userData = { interact: 'tree' as SakuraInteractable };
        }
        tree.add(puff);
      });

      scene.add(tree);
      return tree;
    };

    const heroTree = buildTree(-3.4, -0.9, 1.15, true);
    buildTree(3.9, -2.1, 1.0);
    buildTree(-4.8, -5.2, 1.32);
    buildTree(4.6, -5.4, 1.24);
    buildTree(0.2, -7.2, 0.92);

    // Interactive Rose-Gold Lantern
    const lanternGroup = new THREE.Group();
    lanternGroup.position.set(2.3, 0, 1.5);
    const pole = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.05, 0.08, 1.4, 10)),
      mats.roseGold,
    );
    pole.position.y = 0.7;
    lanternGroup.add(pole);

    const lanternCoreMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FFFDFB',
        emissive: '#E0AD9A',
        emissiveIntensity: 0.2,
        roughness: 0.28,
      }),
    );
    const lanternCore = new THREE.Mesh(
      tracker.trackGeo(new THREE.OctahedronGeometry(0.24, 0)),
      lanternCoreMat,
    );
    lanternCore.position.y = 1.55;
    lanternCore.userData = { interact: 'lantern' as SakuraInteractable };
    lanternGroup.add(lanternCore);

    const lanternCap = new THREE.Mesh(
      tracker.trackGeo(new THREE.ConeGeometry(0.32, 0.2, 6)),
      mats.champagne,
    );
    lanternCap.position.y = 1.84;
    lanternGroup.add(lanternCap);
    scene.add(lanternGroup);

    // Interactive Special Blooming Sakura Flower
    const flowerGroup = new THREE.Group();
    flowerGroup.position.set(-1.35, 0.34, 2.35);
    const stem = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.03, 0.04, 0.42, 8)),
      mats.roseGold,
    );
    stem.position.y = -0.15;
    flowerGroup.add(stem);

    const petals: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i += 1) {
      const p = new THREE.Mesh(
        tracker.trackGeo(new THREE.SphereGeometry(0.18, 10, 10)),
        i % 2 === 0 ? mats.softRose : mats.pearlIvory,
      );
      p.scale.set(0.65, 0.24, 1.35);
      const ang = (i / 6) * Math.PI * 2;
      p.position.set(Math.cos(ang) * 0.14, 0.08, Math.sin(ang) * 0.14);
      p.rotation.y = -ang;
      p.userData = { interact: 'flower' as SakuraInteractable };
      flowerGroup.add(p);
      petals.push(p);
    }
    const core = new THREE.Mesh(
      tracker.trackGeo(new THREE.SphereGeometry(0.1, 10, 10)),
      mats.champagne,
    );
    core.position.y = 0.08;
    core.userData = { interact: 'flower' as SakuraInteractable };
    flowerGroup.add(core);
    scene.add(flowerGroup);

    // Falling sakura petals particle system
    const petalCount = 110;
    const petalPos = new Float32Array(petalCount * 3);
    const petalSpeeds: number[] = [];
    for (let i = 0; i < petalCount; i += 1) {
      petalPos[i * 3] = (Math.random() - 0.5) * 14;
      petalPos[i * 3 + 1] = Math.random() * 7;
      petalPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      petalSpeeds.push(0.008 + Math.random() * 0.014);
    }
    const petalGeo = tracker.trackGeo(new THREE.BufferGeometry());
    petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
    const petalTex = tracker.trackTex(createSoftParticleTexture('#FFFDFB', '#F0CDD4'));
    const petalMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: petalTex,
        color: '#F5D0DA',
        size: 0.19,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    );
    const fallingPetals = new THREE.Points(petalGeo, petalMat);
    scene.add(fallingPetals);

    // Camera orbit drag + raycast interactive objects
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let camYaw = 0;

    const interactables: THREE.Object3D[] = [pond, lanternCore, core, ...petals, ...heroTree.children];

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        if (Math.abs(dx) > 3) {
          moved = true;
        }
        lastX = e.clientX;
        camYaw = THREE.MathUtils.clamp(camYaw - dx * 0.004, -0.75, 0.75);
      }
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      if (moved) {
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0 && hits[0].object.userData.interact) {
        callbacksRef.current.onInteract(hits[0].object.userData.interact as SakuraInteractable);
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
    let lastShower = 0;
    let showerBoost = 0;
    let lastRipple = 0;
    let rippleAge = 999;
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

      // Smooth gentle camera orbit
      const targetX = Math.sin(camYaw) * 3.8;
      const targetZ = Math.cos(camYaw) * 9.1;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
      camera.lookAt(0, 1.35, -1.2);

      // Lantern glow toggle
      lanternLight.intensity = THREE.MathUtils.lerp(
        lanternLight.intensity,
        s.lanternLit ? 2.4 : 0.4,
        0.08,
      );
      lanternCoreMat.emissiveIntensity = THREE.MathUtils.lerp(
        lanternCoreMat.emissiveIntensity,
        s.lanternLit ? 1.1 : 0.18,
        0.08,
      );

      // Flower bloom animation
      const targetScale = s.flowerBloomed ? 1.48 : 0.95;
      flowerGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
      petals.forEach((p) => {
        p.rotation.z = THREE.MathUtils.lerp(p.rotation.z, s.flowerBloomed ? -0.45 : 0.35, 0.08);
      });

      // Petal shower burst trigger
      if (s.petalShowerTick !== lastShower) {
        lastShower = s.petalShowerTick;
        showerBoost = 2.6;
      }
      showerBoost = Math.max(0, showerBoost - 0.018);

      // Pond ripple trigger
      if (s.rippleTick !== lastRipple) {
        lastRipple = s.rippleTick;
        rippleAge = 0;
      }
      if (rippleAge < 110) {
        rippleAge += 1;
        const progress = rippleAge / 110;
        rippleRing.scale.setScalar(1 + progress * 4.5);
        rippleMat.opacity = (1 - progress) * 0.72;
      } else {
        rippleMat.opacity = 0;
      }

      // Falling petals
      if (!s.reducedMotion) {
        const attr = petalGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < petalCount; i += 1) {
          let py = attr.getY(i) - petalSpeeds[i] * (1 + showerBoost);
          let px = attr.getX(i) + Math.sin(t * 0.9 + i) * 0.006;
          if (py < 0.05) {
            py = 6.2 + Math.random() * 1.5;
            px = (Math.random() - 0.5) * 14;
          }
          attr.setXYZ(i, px, py, attr.getZ(i));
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

export default SakuraGardenCanvas;
