import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MemoryItem } from '../data/memories';
import { getAdaptivePixelRatio } from './webglSupport';

export interface MemoryMuseumCanvasProps {
  memories: MemoryItem[];
  focusedIndex: number | null; // null = gallery overview
  paused?: boolean;
  reducedMotion?: boolean;
  onSelectIndex: (index: number) => void;
  onInspectMemory: (memory: MemoryItem) => void;
  onContextLost: () => void;
}

interface FramePlacement {
  pos: THREE.Vector3;
  rotY: number;
  camPos: THREE.Vector3;
  lookAt: THREE.Vector3;
}

function getPlacementForMemory(memory: MemoryItem, index: number): FramePlacement {
  // Arranged across west, north (center), and east gallery walls
  const presets: Record<string, FramePlacement[]> = {
    north: [
      {
        pos: new THREE.Vector3(-1.75, 2.05, -5.84),
        rotY: 0,
        camPos: new THREE.Vector3(-1.75, 2.05, -2.55),
        lookAt: new THREE.Vector3(-1.75, 2.05, -5.84),
      },
      {
        pos: new THREE.Vector3(1.75, 2.05, -5.84),
        rotY: 0,
        camPos: new THREE.Vector3(1.75, 2.05, -2.55),
        lookAt: new THREE.Vector3(1.75, 2.05, -5.84),
      },
    ],
    west: [
      {
        pos: new THREE.Vector3(-5.84, 2.05, -1.9),
        rotY: Math.PI / 2,
        camPos: new THREE.Vector3(-2.5, 2.05, -1.9),
        lookAt: new THREE.Vector3(-5.84, 2.05, -1.9),
      },
      {
        pos: new THREE.Vector3(-5.84, 2.05, 1.85),
        rotY: Math.PI / 2,
        camPos: new THREE.Vector3(-2.5, 2.05, 1.85),
        lookAt: new THREE.Vector3(-5.84, 2.05, 1.85),
      },
    ],
    east: [
      {
        pos: new THREE.Vector3(5.84, 2.05, -1.9),
        rotY: -Math.PI / 2,
        camPos: new THREE.Vector3(2.5, 2.05, -1.9),
        lookAt: new THREE.Vector3(5.84, 2.05, -1.9),
      },
      {
        pos: new THREE.Vector3(5.84, 2.05, 1.85),
        rotY: -Math.PI / 2,
        camPos: new THREE.Vector3(2.5, 2.05, 1.85),
        lookAt: new THREE.Vector3(5.84, 2.05, 1.85),
      },
    ],
  };

  const wallList = presets[memory.galleryWall] ?? presets.north;
  const wallSlot = index % wallList.length;
  return wallList[wallSlot];
}

function createPlasterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#FFFDFB');
    grad.addColorStop(0.62, '#FAF3F0');
    grad.addColorStop(1, '#F3E5E8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i += 1) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(183,110,121,0.035)' : 'rgba(255,255,255,0.22)';
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createTerrazzoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F6EFEA';
    ctx.fillRect(0, 0, 256, 256);
    const tones = ['#EADFF2', '#F0CDD4', '#E0AD9A', '#FFFDFB', '#D9C4DC'];
    for (let i = 0; i < 160; i += 1) {
      ctx.fillStyle = tones[i % tones.length];
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * 256,
        Math.random() * 256,
        1.5 + Math.random() * 3,
        1 + Math.random() * 2.2,
        Math.random() * Math.PI,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(183,110,121,0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

function createPlaceholderPlateTexture(memory: MemoryItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = memory.orientation === 'landscape' ? 384 : memory.orientation === 'square' ? 512 : 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const { width: w, height: h } = canvas;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FFFDFB');
    grad.addColorStop(0.54, '#F7E3E6');
    grad.addColorStop(1, '#EADFF2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Inner dashed hairline
    ctx.strokeStyle = 'rgba(183, 110, 121, 0.38)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.setLineDash([]);

    // Delicate rose diamond emblem
    ctx.save();
    ctx.translate(w / 2, h * 0.42);
    ctx.strokeStyle = '#B76E79';
    ctx.lineWidth = 2;
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-26, -26, 52, 52);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8C2F4B';
    ctx.font = 'italic 38px Georgia, serif';
    ctx.fillText(`Plate ${String(memory.order).padStart(2, '0')}`, w / 2, h * 0.59);

    ctx.fillStyle = '#4D2C36';
    ctx.font = '20px sans-serif';
    ctx.fillText(memory.title.slice(0, 26), w / 2, h * 0.67);

    ctx.fillStyle = 'rgba(77,44,54,0.58)';
    ctx.font = '16px sans-serif';
    ctx.fillText(`assets/memories/${memory.suggestedFilename}`, w / 2, h * 0.74);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const OVERVIEW_POS = new THREE.Vector3(0, 2.2, 5.1);
const OVERVIEW_LOOK = new THREE.Vector3(0, 1.9, -2.5);

export function MemoryMuseumCanvas({
  memories,
  focusedIndex,
  paused = false,
  reducedMotion = false,
  onSelectIndex,
  onInspectMemory,
  onContextLost,
}: MemoryMuseumCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const focusedRef = useRef<number | null>(focusedIndex);
  const pausedRef = useRef<boolean>(paused);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const onSelectRef = useRef(onSelectIndex);
  const onInspectRef = useRef(onInspectMemory);
  const onContextLostRef = useRef(onContextLost);

  useEffect(() => {
    focusedRef.current = focusedIndex;
  }, [focusedIndex]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    onSelectRef.current = onSelectIndex;
    onInspectRef.current = onInspectMemory;
    onContextLostRef.current = onContextLost;
  }, [onSelectIndex, onInspectMemory, onContextLost]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'default',
        alpha: false,
      });
    } catch {
      onContextLostRef.current();
      return;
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

    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLostRef.current();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F7EFEF');
    scene.fog = new THREE.Fog('#F6ECEF', 8.5, 22);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 40);
    camera.position.copy(OVERVIEW_POS);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // Lighting — soft, warm, shadow-map free for smooth mobile FPS
    const hemi = new THREE.HemisphereLight('#FFFDFB', '#EADCE1', 1.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF5EE', 1.05);
    keyLight.position.set(2.8, 6.4, 4.5);
    scene.add(keyLight);

    const warmSconceL = new THREE.PointLight('#F8DFD4', 1.35, 11, 1.4);
    warmSconceL.position.set(-4.2, 3.3, -2.5);
    scene.add(warmSconceL);

    const warmSconceR = new THREE.PointLight('#EADFF2', 1.25, 11, 1.4);
    warmSconceR.position.set(4.2, 3.3, -2.5);
    scene.add(warmSconceR);

    // Materials
    const plasterTex = trackTex(createPlasterTexture());
    const floorTex = trackTex(createTerrazzoTexture());

    const wallMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: plasterTex,
        roughness: 0.92,
        metalness: 0.02,
      }),
    );

    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.56,
        metalness: 0.05,
      }),
    );

    const trimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#E0AD9A',
        roughness: 0.36,
        metalness: 0.52,
      }),
    );

    const roseGoldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#B76E79',
        roughness: 0.3,
        metalness: 0.68,
      }),
    );

    const wainscotMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F5E4E7',
        roughness: 0.85,
        metalness: 0.03,
      }),
    );

    const matBoardMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FFFDFB',
        roughness: 0.92,
        metalness: 0.0,
      }),
    );

    // Architectural room shell (12 x 4.8 x 12)
    const floor = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(12, 12)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const ceilingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FBF5F7',
        roughness: 0.95,
      }),
    );
    const ceiling = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(12, 12)), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.6;
    scene.add(ceiling);

    // Walls
    const northWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12, 4.6, 0.2)), wallMat);
    northWall.position.set(0, 2.3, -6);
    scene.add(northWall);

    const westWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 4.6, 12)), wallMat);
    westWall.position.set(-6, 2.3, 0);
    scene.add(westWall);

    const eastWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 4.6, 12)), wallMat);
    eastWall.position.set(6, 2.3, 0);
    scene.add(eastWall);

    const southWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12, 4.6, 0.2)), wallMat);
    southWall.position.set(0, 2.3, 6.2);
    scene.add(southWall);

    // Blush wainscoting & champagne baseboard trim
    const baseboardN = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.8, 0.85, 0.08)), wainscotMat);
    baseboardN.position.set(0, 0.425, -5.88);
    scene.add(baseboardN);

    const trimLineN = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.8, 0.06, 0.11)), trimMat);
    trimLineN.position.set(0, 0.86, -5.87);
    scene.add(trimLineN);

    const baseboardW = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.85, 11.8)), wainscotMat);
    baseboardW.position.set(-5.88, 0.425, 0);
    scene.add(baseboardW);

    const trimLineW = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.06, 11.8)), trimMat);
    trimLineW.position.set(-5.87, 0.86, 0);
    scene.add(trimLineW);

    const baseboardE = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.85, 11.8)), wainscotMat);
    baseboardE.position.set(5.88, 0.425, 0);
    scene.add(baseboardE);

    const trimLineE = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.06, 11.8)), trimMat);
    trimLineE.position.set(5.87, 0.86, 0);
    scene.add(trimLineE);

    // Subtle architectural pilaster columns in corners
    const colGeo = trackGeo(new THREE.BoxGeometry(0.32, 4.6, 0.32));
    [
      [-5.78, -5.78],
      [5.78, -5.78],
      [0, -5.84],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, matBoardMat);
      col.position.set(cx, 2.3, cz);
      scene.add(col);
    });

    // Subtle recessed rose-gold arch outline on north center wall
    const archRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.6, 0.035, 10, 48, Math.PI)),
      trimMat,
    );
    archRing.position.set(0, 1.85, -5.84);
    scene.add(archRing);

    // Central sculptural pedestal & floating roseglass crystal
    const pedestal = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.46, 0.56, 1.05, 24)),
      matBoardMat,
    );
    pedestal.position.set(0, 0.525, -0.35);
    scene.add(pedestal);

    const pedCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 24)),
      trimMat,
    );
    pedCap.position.set(0, 1.06, -0.35);
    scene.add(pedCap);

    const crystalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#F0CDD4',
        emissive: '#B76E79',
        emissiveIntensity: 0.14,
        roughness: 0.16,
        metalness: 0.35,
        transparent: true,
        opacity: 0.9,
      }),
    );
    const crystal = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.28, 0)),
      crystalMat,
    );
    crystal.position.set(0, 1.62, -0.35);
    scene.add(crystal);

    const haloRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.42, 0.012, 8, 36)),
      roseGoldMat,
    );
    haloRing.position.set(0, 1.62, -0.35);
    haloRing.rotation.x = Math.PI / 2.6;
    scene.add(haloRing);

    // Build interactive 3D wall frames
    const wallCounts: Record<string, number> = { north: 0, west: 0, east: 0 };
    const placements: FramePlacement[] = [];
    const hitTargets: THREE.Mesh[] = [];
    const frameBorders: THREE.Mesh[] = [];
    const loader = new THREE.TextureLoader();

    memories.forEach((memory, idx) => {
      const count = wallCounts[memory.galleryWall] ?? 0;
      wallCounts[memory.galleryWall] = count + 1;
      const placement = getPlacementForMemory(memory, count);
      placements.push(placement);

      const group = new THREE.Group();
      group.position.copy(placement.pos);
      group.rotation.y = placement.rotY;

      const isLandscape = memory.orientation === 'landscape';
      const isSquare = memory.orientation === 'square';
      const artW = isLandscape ? 1.56 : isSquare ? 1.24 : 1.12;
      const artH = isLandscape ? 1.16 : isSquare ? 1.24 : 1.4;

      const outerBorderMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: memory.frameFamily === 'floating-gallery' ? '#B76E79' : '#DFB49F',
          roughness: 0.34,
          metalness: 0.56,
        }),
      );
      const outer = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(artW + 0.34, artH + 0.34, 0.11)),
        outerBorderMat,
      );
      outer.userData = { memoryIndex: idx };
      group.add(outer);
      frameBorders.push(outer);

      const matMesh = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(artW + 0.2, artH + 0.2, 0.125)),
        matBoardMat,
      );
      matMesh.userData = { memoryIndex: idx };
      group.add(matMesh);

      const initialTex = trackTex(createPlaceholderPlateTexture(memory));
      const artMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: initialTex,
          roughness: 0.62,
          metalness: 0.02,
        }),
      );

      if (memory.imagePath) {
        loader.load(
          memory.imagePath,
          (loaded) => {
            loaded.colorSpace = THREE.SRGBColorSpace;
            textures.push(loaded);
            artMat.map = loaded;
            artMat.needsUpdate = true;
          },
          undefined,
          () => {
            // Keep procedural placeholder plate silently on load failure
          },
        );
      }

      const artPlane = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(artW, artH)),
        artMat,
      );
      artPlane.position.z = 0.072;
      artPlane.userData = { memoryIndex: idx };
      group.add(artPlane);

      hitTargets.push(outer, matMesh, artPlane);
      scene.add(group);
    });

    // Subtle floating dust motes (lightweight count: 64)
    const moteCount = 64;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i += 1) {
      motePositions[i * 3] = (Math.random() - 0.5) * 10;
      motePositions[i * 3 + 1] = 0.8 + Math.random() * 3.4;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const moteGeo = trackGeo(new THREE.BufferGeometry());
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = trackMat(
      new THREE.PointsMaterial({
        color: '#E0AD9A',
        size: 0.055,
        transparent: true,
        opacity: 0.55,
      }),
    );
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Interactive camera drag + raycast picking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    let orbitOffsetX = 0;
    let orbitOffsetY = 0;
    let hoveredIndex: number | null = null;

    const currentLook = OVERVIEW_LOOK.clone();
    const targetCamPos = OVERVIEW_POS.clone();
    const targetLook = OVERVIEW_LOOK.clone();

    const getNormalizedPointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      lastX = event.clientX;
      lastY = event.clientY;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (isDragging) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 4) {
          dragMoved = true;
        }
        lastX = event.clientX;
        lastY = event.clientY;
        orbitOffsetX = THREE.MathUtils.clamp(orbitOffsetX - dx * 0.004, -1.35, 1.35);
        orbitOffsetY = THREE.MathUtils.clamp(orbitOffsetY + dy * 0.003, -0.45, 0.55);
      }

      getNormalizedPointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.memoryIndex as number;
        hoveredIndex = idx;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredIndex = null;
        renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'grab';
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      isDragging = false;
      if (dragMoved) {
        return;
      }

      getNormalizedPointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.memoryIndex as number;
        if (focusedRef.current === idx) {
          onInspectRef.current(memories[idx]);
        } else {
          orbitOffsetX = 0;
          orbitOffsetY = 0;
          onSelectRef.current(idx);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      const nextW = Math.max(1, entry.contentRect.width);
      const nextH = Math.max(1, entry.contentRect.height);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
    });
    ro.observe(container);

    // Visibility-aware animation loop
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (isDisposed) {
        return;
      }
      frameId = requestAnimationFrame(tick);

      if (document.hidden || pausedRef.current) {
        return;
      }

      const t = clock.getElapsedTime();
      const rm = reducedMotionRef.current;

      // Update camera target from active focus
      const activeIdx = focusedRef.current;
      if (activeIdx !== null && placements[activeIdx]) {
        targetCamPos.copy(placements[activeIdx].camPos);
        targetCamPos.x += orbitOffsetX * 0.45;
        targetCamPos.y += orbitOffsetY * 0.25;
        targetLook.copy(placements[activeIdx].lookAt);
      } else {
        targetCamPos.copy(OVERVIEW_POS);
        targetCamPos.x = Math.sin(orbitOffsetX) * 2.6;
        targetCamPos.y = THREE.MathUtils.clamp(2.2 + orbitOffsetY, 1.5, 3.1);
        targetLook.copy(OVERVIEW_LOOK);
        targetLook.x += orbitOffsetX * 0.9;
      }

      const lerpFactor = rm ? 1 : 0.065;
      camera.position.lerp(targetCamPos, lerpFactor);
      currentLook.lerp(targetLook, lerpFactor);
      camera.lookAt(currentLook);

      // Gentle ambient motion
      if (!rm) {
        crystal.rotation.y = t * 0.38;
        crystal.position.y = 1.62 + Math.sin(t * 1.1) * 0.06;
        haloRing.rotation.z = t * 0.25;
        motes.rotation.y = t * 0.018;
      }

      // Highlight hovered/focused frame subtly
      frameBorders.forEach((mesh, idx) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isHighlighted = idx === hoveredIndex || idx === activeIdx;
        mat.emissive.set(isHighlighted ? '#8C2F4B' : '#000000');
        mat.emissiveIntensity = isHighlighted ? 0.16 : 0;
      });

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      window.removeEventListener('pointerup', onPointerUp);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [memories]);

  return <div ref={containerRef} className="museum-canvas-host" />;
}

export default MemoryMuseumCanvas;
