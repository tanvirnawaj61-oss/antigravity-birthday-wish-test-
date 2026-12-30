import { useCallback, useState } from 'react';
import {
  FRAME_FAMILY_LABELS,
  memories,
  type MemoryItem,
} from '../data/memories';
import { MemoryFrame } from '../components/frames/MemoryFrame';
import { MemoryMedia } from '../components/MemoryMedia';
import { PhotoMorphOverlay } from '../components/PhotoMorphOverlay';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

/**
 * Chapter V — Interactive Photo Morph & Flip Experience
 * Dedicated quiet pedestal showcasing foreground morphing and cotton-paper secret notes.
 */
export function PhotoExperienceScene() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const activeMemory = memories[activeIndex];

  const handleOpen = useCallback((memory: MemoryItem, rect: DOMRect) => {
    setSourceRect(rect);
    setSelectedMemory(memory);
  }, []);

  const handleFlipChange = useCallback((flipped: boolean, memory: MemoryItem) => {
    if (flipped) {
      setRevealedIds((prev) =>
        prev.includes(memory.id) ? prev : [...prev, memory.id],
      );
    }
  }, []);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      const nextIdx =
        direction === 'next'
          ? (activeIndex + 1) % memories.length
          : (activeIndex - 1 + memories.length) % memories.length;
      setActiveIndex(nextIdx);
      if (selectedMemory) {
        setSelectedMemory(memories[nextIdx]);
      }
    },
    [activeIndex, selectedMemory],
  );

  return (
    <section
      className="chapter-view"
      aria-labelledby="photo-experience-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">Chapter V · Interactive Photo Morph & Flip</span>
          <h1 id="photo-experience-title" className="editorial-heading">
            Closer Look & Secret Notes
          </h1>
          <p className="chapter-header__lead">
            Lift any memory into full foreground focus, then turn it over to read
            its hidden cotton-paper message.
          </p>
        </header>

        <div className="experience-stage">
          <div className="experience-stage__hero">
            <MemoryFrame
              memory={activeMemory}
              onSelect={handleOpen}
            />
          </div>

          <div className="experience-stage__details editorial-card">
            <span className="experience-secret-badge">
              Secret Notes Revealed: {revealedIds.length} / {memories.length}
            </span>

            <div>
              <span className="eyebrow">
                {FRAME_FAMILY_LABELS[activeMemory.frameFamily]} · Plate{' '}
                {String(activeMemory.order).padStart(2, '0')}
              </span>
              <h2
                className="editorial-heading"
                style={{ marginTop: '0.35rem', fontSize: 'clamp(1.6rem, 1.3rem + 1vw, 2.2rem)' }}
              >
                {activeMemory.title}
              </h2>
            </div>

            <p className="hand-note">{activeMemory.caption}</p>

            <p className="body-lead" style={{ fontSize: 'var(--text-sm)' }}>
              {activeMemory.dateLabel}
              {activeMemory.location ? ` · ${activeMemory.location}` : ''}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '0.5rem' }}>
              <AtelierButton
                variant="primary"
                trailingHeart
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  handleOpen(activeMemory, rect);
                }}
              >
                Morph & Flip Photo
              </AtelierButton>
              <AtelierButton variant="secondary" onClick={() => handleStep('prev')}>
                ← Prev
              </AtelierButton>
              <AtelierButton variant="secondary" onClick={() => handleStep('next')}>
                Next →
              </AtelierButton>
            </div>
          </div>
        </div>

        <div
          className="experience-stage__strip"
          aria-label="Choose a photograph to inspect"
        >
          {memories.map((memory, index) => (
            <button
              key={memory.id}
              type="button"
              className={`experience-thumb ${index === activeIndex ? 'experience-thumb--active' : ''}`.trim()}
              onClick={() => setActiveIndex(index)}
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Select ${memory.title}`}
            >
              <MemoryMedia
                src={memory.imagePath}
                alt={memory.alt}
                orientation="square"
                slotNumber={memory.order}
              />
              <span className="experience-thumb__label">
                {String(memory.order).padStart(2, '0')}
                {revealedIds.includes(memory.id) ? ' · Read' : ''}
              </span>
            </button>
          ))}
        </div>

        <ChapterNavFooter
          prevLabel="Living Photo Collection"
          nextLabel="Interactive Scrapbook"
        />
      </div>

      <PhotoMorphOverlay
        memory={selectedMemory}
        sourceRect={sourceRect}
        onClose={() => setSelectedMemory(null)}
        onStep={handleStep}
        onFlipChange={handleFlipChange}
      />
    </section>
  );
}
