import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  FRAME_FAMILY_LABELS,
  memories,
  type MemoryItem,
} from '../data/memories';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import { MemoryMedia } from '../components/MemoryMedia';
import { PhotoMorphOverlay } from '../components/PhotoMorphOverlay';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazyMuseumCanvas = lazy(() => import('../three/MemoryMuseumCanvas'));

export function MemoryMuseumScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [useFallbackView, setUseFallbackView] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [inspectedMemory, setInspectedMemory] = useState<MemoryItem | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
      setUseFallbackView(true);
    }
  }, []);

  const activeMemory =
    focusedIndex !== null ? memories[focusedIndex] ?? null : null;

  const handlePrev = useCallback(() => {
    setFocusedIndex((prev) => {
      if (prev === null) {
        return memories.length - 1;
      }
      return (prev - 1 + memories.length) % memories.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setFocusedIndex((prev) => {
      if (prev === null) {
        return 0;
      }
      return (prev + 1) % memories.length;
    });
  }, []);

  const handleInspect = useCallback(
    (memory: MemoryItem, rect: DOMRect | null = null) => {
      setSourceRect(rect);
      setInspectedMemory(memory);
    },
    [],
  );

  const handleStepOverlay = useCallback(
    (direction: 'prev' | 'next') => {
      if (!inspectedMemory) {
        return;
      }
      const idx = memories.findIndex((m) => m.id === inspectedMemory.id);
      if (idx === -1) {
        return;
      }
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % memories.length
          : (idx - 1 + memories.length) % memories.length;
      setFocusedIndex(nextIdx);
      setInspectedMemory(memories[nextIdx]);
    },
    [inspectedMemory],
  );

  const showingFallback = !webglReady || useFallbackView;

  return (
    <section
      className="chapter-view"
      aria-labelledby="memory-museum-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">Chapter III · Virtual 3D Gallery</span>
          <h1 id="memory-museum-title" className="editorial-heading">
            The Memory Museum
          </h1>
          <p className="chapter-header__lead">
            Drag to glance around the pearl-and-blush gallery, tap any framed
            memory to move closer, or open it to read the secret cotton-paper note
            behind it.
          </p>
        </header>

        <div className="museum-viewport">
          <div className="museum-hud-top">
            <span className="museum-badge">
              {showingFallback
                ? 'Quiet Gallery View'
                : 'Interactive 3D Room · Drag or Tap'}
            </span>

            {webglReady && (
              <button
                type="button"
                className="museum-mode-toggle"
                onClick={() => setUseFallbackView((prev) => !prev)}
              >
                {showingFallback ? 'Enter 3D Room' : 'Switch to Quiet View'}
              </button>
            )}
          </div>

          {!showingFallback ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Preparing Gallery Space…</span>
                </div>
              }
            >
              <LazyMuseumCanvas
                memories={memories}
                focusedIndex={focusedIndex}
                paused={Boolean(inspectedMemory)}
                reducedMotion={prefersReducedMotion}
                onSelectIndex={(idx) => setFocusedIndex(idx)}
                onInspectMemory={(mem) => handleInspect(mem, null)}
                onContextLost={() => {
                  setWebglReady(false);
                  setUseFallbackView(true);
                }}
              />
            </Suspense>
          ) : (
            <div className="museum-fallback" aria-label="Gallery artworks fallback">
              {memories.map((memory, idx) => (
                <button
                  key={memory.id}
                  type="button"
                  className={`museum-fallback__card ${focusedIndex === idx ? 'museum-fallback__card--active' : ''}`.trim()}
                  onClick={(e) => {
                    setFocusedIndex(idx);
                    handleInspect(memory, e.currentTarget.getBoundingClientRect());
                  }}
                >
                  <MemoryMedia
                    src={memory.imagePath}
                    alt={memory.alt}
                    orientation={memory.orientation}
                    slotNumber={memory.order}
                    suggestedFilename={memory.suggestedFilename}
                  />
                  <span className="museum-hud-info__wall">
                    {memory.galleryWall} wall · {FRAME_FAMILY_LABELS[memory.frameFamily]}
                  </span>
                  <span className="museum-hud-info__title">{memory.title}</span>
                </button>
              ))}
            </div>
          )}

          {/* Floating Bottom Museum Plaque */}
          <div className="museum-hud-bottom">
            <div className="museum-hud-info">
              <span className="museum-hud-info__wall">
                {activeMemory
                  ? `${activeMemory.galleryWall} wall · Plate ${String(activeMemory.order).padStart(2, '0')}`
                  : 'Gallery Overview · 6 Plates'}
              </span>
              <span className="museum-hud-info__title">
                {activeMemory ? activeMemory.title : 'Choose a framed memory'}
              </span>
            </div>

            <div className="museum-hud-actions">
              <button
                type="button"
                className="museum-icon-btn"
                onClick={handlePrev}
                aria-label="Focus previous artwork"
              >
                ←
              </button>
              <button
                type="button"
                className="museum-icon-btn"
                onClick={handleNext}
                aria-label="Focus next artwork"
              >
                →
              </button>
              {activeMemory ? (
                <>
                  <AtelierButton
                    variant="primary"
                    onClick={(e) =>
                      handleInspect(activeMemory, e.currentTarget.getBoundingClientRect())
                    }
                  >
                    Inspect & Flip
                  </AtelierButton>
                  <button
                    type="button"
                    className="museum-icon-btn"
                    onClick={() => setFocusedIndex(null)}
                  >
                    Overview
                  </button>
                </>
              ) : (
                <AtelierButton variant="secondary" onClick={goNext}>
                  Living Collection →
                </AtelierButton>
              )}
            </div>
          </div>
        </div>

        {/* Direct Plate Selector Strip */}
        <div
          className="museum-artwork-strip"
          aria-label="Quick focus museum plates"
        >
          <button
            type="button"
            className={`museum-chip ${focusedIndex === null ? 'museum-chip--active' : ''}`.trim()}
            onClick={() => setFocusedIndex(null)}
          >
            Overview
          </button>
          {memories.map((memory, idx) => (
            <button
              key={memory.id}
              type="button"
              className={`museum-chip ${focusedIndex === idx ? 'museum-chip--active' : ''}`.trim()}
              onClick={() => setFocusedIndex(idx)}
            >
              Plate {String(memory.order).padStart(2, '0')}
            </button>
          ))}
        </div>

        <ChapterNavFooter
          prevLabel="Secret Invitation"
          nextLabel="Living Photo Collection"
        />
      </div>

      <PhotoMorphOverlay
        memory={inspectedMemory}
        sourceRect={sourceRect}
        onClose={() => setInspectedMemory(null)}
        onStep={handleStepOverlay}
      />
    </section>
  );
}
