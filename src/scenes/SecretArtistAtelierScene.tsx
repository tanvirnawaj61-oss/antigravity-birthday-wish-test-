import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

type BrushTool = 'brush' | 'fine' | 'soft' | 'knife' | 'eraser';

function blendHex(hexA: string, hexB: string, ratio = 0.5): string {
  const parse = (hex: string) => {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16) || 0,
      parseInt(clean.slice(2, 4), 16) || 0,
      parseInt(clean.slice(4, 6), 16) || 0,
    ];
  };
  const a = parse(hexA);
  const b = parse(hexB);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * ratio));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function SecretArtistAtelierScene() {
  const { goNext } = useExperience();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);

  const [tool, setTool] = useState<BrushTool>('brush');
  const [color, setColor] = useState('#8C2F4B');
  const [mixColor, setMixColor] = useState('#F0CDD4');
  const [swatches, setSwatches] = useState<string[]>(
    dreamWorldConfig.atelier.paletteSwatches,
  );
  const [brushSize, setBrushSize] = useState(12);
  const [opacity, setOpacity] = useState(0.92);
  const [galleryMode, setGalleryMode] = useState(false);
  const [artTitle, setArtTitle] = useState(dreamWorldConfig.atelier.defaultTitle);
  const [canUndo, setCanUndo] = useState(false);

  const paintPaperBase = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FFFDFB';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(183,110,121,0.03)';
    for (let y = 0; y < h; y += 6) {
      ctx.fillRect(0, y, w, 1);
    }
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    paintPaperBase(ctx, canvas.width, canvas.height);
  }, [paintPaperBase]);

  const pushUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }
    if (undoStackRef.current.length >= 16) {
      undoStackRef.current.shift();
    }
    undoStackRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    setCanUndo(true);
  };

  const getCoords = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const drawSegment = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) {
      return;
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#FFFDFB';
      ctx.lineWidth = brushSize * 1.6;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else if (tool === 'fine') {
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(2, brushSize * 0.35);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else if (tool === 'soft') {
      ctx.globalAlpha = opacity * 0.24;
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize * 2.1;
      ctx.shadowColor = color;
      ctx.shadowBlur = brushSize * 0.9;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else if (tool === 'knife') {
      ctx.globalAlpha = opacity * 0.85;
      ctx.fillStyle = color;
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 4));
      for (let i = 0; i <= steps; i += 1) {
        const px = from.x + (dx * i) / steps;
        const py = from.y + (dy * i) / steps;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(-0.45);
        ctx.fillRect(-brushSize * 0.95, -brushSize * 0.24, brushSize * 1.9, brushSize * 0.48);
        ctx.restore();
      }
    } else {
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }

    ctx.restore();
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (galleryMode) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    pushUndo();
    drawingRef.current = true;
    const pt = getCoords(e);
    lastPtRef.current = pt;
    drawSegment(pt, { x: pt.x + 0.5, y: pt.y + 0.5 });
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPtRef.current || galleryMode) {
      return;
    }
    const pt = getCoords(e);
    drawSegment(lastPtRef.current, pt);
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPtRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const prev = undoStackRef.current.pop();
    if (ctx && prev) {
      ctx.putImageData(prev, 0, 0);
    }
    setCanUndo(undoStackRef.current.length > 0);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }
    pushUndo();
    paintPaperBase(ctx, canvas.width, canvas.height);
  };

  const handleMix = () => {
    const mixed = blendHex(color, mixColor, 0.5);
    setColor(mixed);
    setSwatches((prev) => (prev.includes(mixed) ? prev : [...prev.slice(0, 15), mixed]));
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `${artTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'atelier-study'}.png`;
    link.click();
  };

  const TOOLS: { id: BrushTool; label: string }[] = [
    { id: 'brush', label: 'Paintbrush' },
    { id: 'fine', label: 'Fine Detail' },
    { id: 'soft', label: 'Soft Brush' },
    { id: 'knife', label: 'Palette Knife' },
    { id: 'eraser', label: 'Eraser' },
  ];

  return (
    <section className="chapter-view" aria-labelledby="atelier-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.atelier.eyebrow}</span>
          <h1 id="atelier-title" className="editorial-heading">
            {dreamWorldConfig.atelier.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.atelier.subtitle}
          </p>
        </header>

        <div className="atelier-studio">
          {/* Interactive Painter's Easel & Canvas */}
          <div
            className={`atelier-easel-frame ${galleryMode ? 'atelier-easel-frame--gallery' : ''}`.trim()}
          >
            <div className="atelier-canvas-wrap">
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="atelier-canvas"
                aria-label="Interactive painting canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />
            </div>

            {galleryMode ? (
              <div style={{ textAlign: 'center', paddingTop: 6 }}>
                <h2 className="editorial-heading" style={{ fontSize: '1.5rem' }}>
                  {artTitle || dreamWorldConfig.atelier.defaultTitle}
                </h2>
                <p className="hand-note">
                  {dreamWorldConfig.atelier.defaultCaption}
                </p>
              </div>
            ) : (
              <div className="dream-action-row" style={{ justifyContent: 'space-between' }}>
                <div className="dream-action-row">
                  <button
                    type="button"
                    className="dream-chip"
                    onClick={handleUndo}
                    disabled={!canUndo}
                  >
                    Undo
                  </button>
                  <button type="button" className="dream-chip" onClick={handleClear}>
                    Clear
                  </button>
                </div>

                <AtelierButton
                  variant="primary"
                  trailingHeart
                  onClick={() => setGalleryMode(true)}
                >
                  Frame My Artwork
                </AtelierButton>
              </div>
            )}
          </div>

          {/* Acrylic Toolkit & Mixing Palette */}
          <aside className="atelier-toolkit" aria-label="Painting tools and palette">
            <div>
              <span className="eyebrow">Tools</span>
              <div className="atelier-tool-grid" style={{ marginTop: 8 }}>
                {TOOLS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`dream-chip ${tool === item.id ? 'dream-chip--active' : ''}`.trim()}
                    onClick={() => setTool(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Acrylic Palette</span>
              <div className="atelier-swatch-grid" style={{ marginTop: 8 }}>
                {swatches.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={`atelier-swatch ${color === hex ? 'atelier-swatch--active' : ''}`.trim()}
                    style={{ backgroundColor: hex }}
                    onClick={() => {
                      setColor(hex);
                      if (tool === 'eraser') {
                        setTool('brush');
                      }
                    }}
                    aria-label={`Select colour ${hex}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Colour Mixing</span>
              <div className="atelier-mixer" style={{ marginTop: 8 }}>
                <span
                  className="atelier-mixer__preview"
                  style={{ backgroundColor: blendHex(color, mixColor, 0.5) }}
                  aria-hidden="true"
                />
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  aria-label="Primary colour picker"
                />
                <span className="eyebrow">+</span>
                <input
                  type="color"
                  value={mixColor}
                  onChange={(e) => setMixColor(e.target.value)}
                  aria-label="Secondary colour to blend"
                />
                <button type="button" className="dream-chip" onClick={handleMix}>
                  Mix
                </button>
              </div>
            </div>

            <label className="dream-slider-wrap" style={{ width: '100%' }}>
              <span>Size {brushSize}</span>
              <input
                type="range"
                className="dream-range"
                min={2}
                max={42}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
              />
            </label>

            <label className="dream-slider-wrap" style={{ width: '100%' }}>
              <span>Opacity {Math.round(opacity * 100)}%</span>
              <input
                type="range"
                className="dream-range"
                min={0.1}
                max={1}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="eyebrow">Artwork Title</span>
              <input
                type="text"
                className="atelier-input"
                maxLength={48}
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
              />
            </label>

            <div className="dream-action-row" style={{ justifyContent: 'stretch' }}>
              {galleryMode && (
                <AtelierButton
                  variant="secondary"
                  onClick={() => setGalleryMode(false)}
                >
                  Continue Painting
                </AtelierButton>
              )}
              <AtelierButton variant="secondary" onClick={handleExport}>
                Export PNG
              </AtelierButton>
              <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                {dreamWorldConfig.atelier.continueLabel}
              </AtelierButton>
            </div>
          </aside>
        </div>

        <ChapterNavFooter
          prevLabel="Jar of Reasons"
          nextLabel="Ultimate 3D Treasure Box"
        />
      </div>
    </section>
  );
}
