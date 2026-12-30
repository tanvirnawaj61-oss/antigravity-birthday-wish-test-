import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createAdaptiveRenderer,
  createHeartShape,
  createResourceTracker,
  createRoseglassMaterials,
  createSoftParticleTexture,
} from './dreamMaterials';

export interface CupidDreamCanvasProps {
  aimAngle: number; // radians offset (-0.5 to 0.5)
  drawPower: number; // 0 to 1
  fired: boolean;
  hit: boolean;
  reducedMotion: boolean;
  onHit: () => void;
  onMiss: () => void;
  onContextLost: () => void;
}

export function CupidDreamCanvas({
  aimAngle,
  drawPower,
  fired,
  hit,
  reducedMotion,
  onHit,
  onMiss,
  onContextLost,
}: CupidDreamCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ aimAngle, drawPower, fired, hit, reducedMotion });
  const callbacksRef = useRef({ onHit, onMiss, onContextLost });

  useEffect(() => {
    stateRef.current = { aimAngle, drawPower, fired, hit, reducedMotion };
  }, [aimAngle, drawPower, fired, hit, reducedMotion]);

  useEffect(() => {
    callbacksRef.current = { onHit, onMiss, onContextLost };
  }, [onHit, onMiss, onContextLost]);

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
    scene.background = new THREE.Color('#FAF1F2');
    scene.fog = new THREE.Fog('#F8ECF0', 9, 24);

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 45);
    camera.position.set(0, 1.85, 8.8);
    camera.lookAt(0, 1.4, 0);

    // Soft romantic lighting
    scene.add(new THREE.HemisphereLight('#FFFDFB', '#EADCE4', 1.4));
    const key = new THREE.DirectionalLight('#FFF5EE', 1.15);
    key.position.set(4, 6, 6);
    scene.add(key);
    const targetGlow = new THREE.PointLight('#F0CDD4', 1.6, 8, 1.5);
    targetGlow.position.set(2.8, 1.9, -1.2);
    scene.add(targetGlow);

    // Soft blush cloud formations
    const cloudMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FFFDFB',
        emissive: '#F7E3E6',
        emissiveIntensity: 0.22,
        roughness: 0.9,
        metalness: 0,
      }),
    );
    const cloudPositions = [
      [-4.2, -0.9, -1.4, 1.3],
      [-2.8, -1.15, -2.2, 1.15],
      [0.4, -1.25, -2.8, 1.5],
      [3.3, -0.95, -2.0, 1.25],
      [4.5, -0.5, -3.5, 1.4],
      [-3.5, 3.2, -4.4, 1.1],
    ];
    const cloudGeo = tracker.trackGeo(new THREE.SphereGeometry(0.95, 14, 12));
    cloudPositions.forEach(([x, y, z, s]) => {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set(x, y, z);
      puff.scale.set(s * 1.45, s * 0.52, s * 0.9);
      scene.add(puff);
    });

    // Stylized sculptural 3D Cupid on left cloud pedestal
    const cupid = new THREE.Group();
    cupid.position.set(-2.65, 1.15, 0.2);
    scene.add(cupid);

    // Draped ivory robe/torso
    const robe = new THREE.Mesh(
      tracker.trackGeo(new THREE.ConeGeometry(0.56, 1.55, 20)),
      mats.pearlIvory,
    );
    robe.position.y = -0.15;
    cupid.add(robe);

    const sash = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.32, 0.055, 10, 24)),
      mats.roseGold,
    );
    sash.position.y = 0.06;
    sash.rotation.x = Math.PI / 2.2;
    cupid.add(sash);

    // Sculptural porcelain head (no uncanny facial features)
    const head = new THREE.Mesh(
      tracker.trackGeo(new THREE.SphereGeometry(0.34, 20, 18)),
      mats.pearl,
    );
    head.position.y = 0.88;
    cupid.add(head);

    // Delicate halo laurel crown
    const halo = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.34, 0.025, 8, 28)),
      mats.champagne,
    );
    halo.position.set(0, 1.24, -0.04);
    halo.rotation.x = Math.PI / 2.4;
    cupid.add(halo);

    // Sculpted ivory wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(-0.4, 0.7, -1.25, 0.95, -1.45, 0.35);
    wingShape.bezierCurveTo(-1.15, 0.15, -1.2, -0.25, -0.65, -0.45);
    wingShape.bezierCurveTo(-0.35, -0.35, -0.15, -0.2, 0, 0);
    const wingGeo = tracker.trackGeo(
      new THREE.ExtrudeGeometry(wingShape, {
        depth: 0.05,
        bevelEnabled: true,
        bevelSize: 0.02,
        bevelThickness: 0.02,
        bevelSegments: 2,
      }),
    );

    const leftWing = new THREE.Mesh(wingGeo, mats.pearlIvory);
    leftWing.position.set(-0.2, 0.38, -0.22);
    leftWing.rotation.y = 0.32;
    cupid.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, mats.pearlIvory);
    rightWing.position.set(0.2, 0.38, -0.22);
    rightWing.scale.x = -1;
    rightWing.rotation.y = -0.32;
    cupid.add(rightWing);

    // Interactive Rose-Gold Bow Group
    const bowGroup = new THREE.Group();
    bowGroup.position.set(0.68, 0.32, 0.25);
    cupid.add(bowGroup);

    const bowArc = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(0.68, 0.032, 10, 32, Math.PI * 1.15)),
      mats.champagne,
    );
    bowArc.rotation.z = -Math.PI * 0.575;
    bowGroup.add(bowArc);

    const stringMat = tracker.trackMat(
      new THREE.LineBasicMaterial({ color: '#B76E79' }),
    );
    const stringGeo = tracker.trackGeo(new THREE.BufferGeometry());
    stringGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0.16, 0.65, 0, 0.16, 0, 0, 0.16, -0.65, 0]), 3),
    );
    const bowString = new THREE.Line(stringGeo, stringMat);
    bowGroup.add(bowString);

    // Glowing Roseglass Arrow
    const arrow = new THREE.Group();
    const shaft = new THREE.Mesh(
      tracker.trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 1.35, 10)),
      mats.roseGold,
    );
    shaft.rotation.z = Math.PI / 2;
    arrow.add(shaft);

    const tip = new THREE.Mesh(
      tracker.trackGeo(new THREE.ConeGeometry(0.07, 0.22, 12)),
      mats.deepRose,
    );
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.72;
    arrow.add(tip);

    const fletch = new THREE.Mesh(
      tracker.trackGeo(new THREE.OctahedronGeometry(0.08, 0)),
      mats.softRose,
    );
    fletch.scale.set(1.6, 0.7, 0.3);
    fletch.position.x = -0.65;
    arrow.add(fletch);
    scene.add(arrow);

    // Illuminated Heart-Shaped Target
    const targetGroup = new THREE.Group();
    targetGroup.position.set(2.95, 1.95, -0.4);
    scene.add(targetGroup);

    const heartGeo = tracker.trackGeo(
      new THREE.ExtrudeGeometry(createHeartShape(0.085), {
        depth: 0.18,
        bevelEnabled: true,
        bevelSize: 0.04,
        bevelThickness: 0.04,
        bevelSegments: 3,
      }),
    );
    heartGeo.center();
    const heartMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F0CDD4',
        emissive: '#B76E79',
        emissiveIntensity: 0.38,
        roughness: 0.22,
        metalness: 0.35,
      }),
    );
    const targetHeart = new THREE.Mesh(heartGeo, heartMat);
    targetGroup.add(targetHeart);

    const targetHalo = new THREE.Mesh(
      tracker.trackGeo(new THREE.TorusGeometry(1.18, 0.025, 10, 48)),
      mats.champagne,
    );
    targetGroup.add(targetHalo);

    // Burst Particles
    const burstCount = 56;
    const burstPositions = new Float32Array(burstCount * 3);
    const burstVelocities: THREE.Vector3[] = [];
    for (let i = 0; i < burstCount; i += 1) {
      burstPositions[i * 3] = targetGroup.position.x;
      burstPositions[i * 3 + 1] = targetGroup.position.y;
      burstPositions[i * 3 + 2] = targetGroup.position.z;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      const speed = 0.03 + Math.random() * 0.08;
      burstVelocities.push(
        new THREE.Vector3(
          Math.cos(theta) * Math.cos(phi) * speed,
          Math.sin(phi) * speed + 0.015,
          Math.sin(theta) * Math.cos(phi) * speed,
        ),
      );
    }
    const burstGeo = tracker.trackGeo(new THREE.BufferGeometry());
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3));
    const spriteTex = tracker.trackTex(createSoftParticleTexture('#FFFDFB', '#F0CDD4'));
    const burstMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: spriteTex,
        color: '#E0AD9A',
        size: 0.28,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    // Ambient floating petals
    const ambientCount = 48;
    const ambPos = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i += 1) {
      ambPos[i * 3] = (Math.random() - 0.5) * 12;
      ambPos[i * 3 + 1] = (Math.random() - 0.2) * 6;
      ambPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const ambGeo = tracker.trackGeo(new THREE.BufferGeometry());
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
    const ambMat = tracker.trackMat(
      new THREE.PointsMaterial({
        map: spriteTex,
        color: '#F0CDD4',
        size: 0.16,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      }),
    );
    const ambPoints = new THREE.Points(ambGeo, ambMat);
    scene.add(ambPoints);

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
    let arrowLaunched = false;
    let arrowVel = new THREE.Vector3();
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
        cupid.position.y = 1.15 + Math.sin(t * 1.15) * 0.12;
        leftWing.rotation.y = 0.32 + Math.sin(t * 2.2) * 0.18;
        rightWing.rotation.y = -0.32 - Math.sin(t * 2.2) * 0.18;
        targetGroup.position.y = 1.95 + Math.sin(t * 0.95) * 0.14;
        targetHalo.rotation.z = t * 0.25;
        ambPoints.rotation.y = t * 0.02;
      }

      bowGroup.rotation.z = s.aimAngle;
      const pullX = 0.16 - s.drawPower * 0.52;
      const strPos = stringGeo.getAttribute('position') as THREE.BufferAttribute;
      strPos.setXYZ(1, pullX, 0, 0);
      strPos.needsUpdate = true;

      if (!s.fired) {
        arrowLaunched = false;
        burstAge = 0;
        burstMat.opacity = 0;
        arrow.visible = true;
        arrow.position.set(
          cupid.position.x + bowGroup.position.x + Math.cos(s.aimAngle) * (0.25 - s.drawPower * 0.4),
          cupid.position.y + bowGroup.position.y + Math.sin(s.aimAngle) * (0.25 - s.drawPower * 0.4),
          cupid.position.z + bowGroup.position.z,
        );
        arrow.rotation.z = s.aimAngle;
        heartMat.emissiveIntensity = s.hit ? 0.95 : 0.38;
      } else {
        if (!arrowLaunched) {
          arrowLaunched = true;
          const speed = 0.16 + Math.max(0.25, s.drawPower) * 0.14;
          arrowVel.set(Math.cos(s.aimAngle) * speed, Math.sin(s.aimAngle) * speed, -0.02);
        }

        if (!s.hit) {
          arrow.position.add(arrowVel);
          arrowVel.y -= 0.0014;
          arrow.rotation.z = Math.atan2(arrowVel.y, arrowVel.x);

          const dist = arrow.position.distanceTo(targetGroup.position);
          if (dist < 1.15) {
            callbacksRef.current.onHit();
          } else if (arrow.position.x > 8 || arrow.position.y < -3.5) {
            callbacksRef.current.onMiss();
          }
        } else {
          arrow.visible = false;
          burstAge += 1;
          burstMat.opacity = Math.max(0, 1 - burstAge / 110);
          const bAttr = burstGeo.getAttribute('position') as THREE.BufferAttribute;
          for (let i = 0; i < burstCount; i += 1) {
            bAttr.setXYZ(
              i,
              bAttr.getX(i) + burstVelocities[i].x,
              bAttr.getY(i) + burstVelocities[i].y,
              bAttr.getZ(i) + burstVelocities[i].z,
            );
          }
          bAttr.needsUpdate = true;
          heartMat.emissiveIntensity = 1.05;
        }
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      tracker.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="dream-canvas-host" />;
}

export default CupidDreamCanvas;
