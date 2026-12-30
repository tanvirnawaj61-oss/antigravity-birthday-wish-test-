import { useCallback, useMemo, useState } from 'react';
import {
  FRAME_FAMILY_LABELS,
  memories,
  type FrameFamily,
  type MemoryItem,
} from '../data/memories';
import { MemoryFrame } from '../components/frames/MemoryFrame';
import { PhotoMorphOverlay } from '../components/PhotoMorphOverlay';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

type FilterValue = 'all' | FrameFamily;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Frames' },
  { value: 'heirloom', label: 'Heirloom' },
  { value: 'instant-print', label: 'Instant Print' },
  { value: 'floating-gallery', label: 'Floating Gallery' },
  { value: 'scrapbook', label: 'Scrapbook' },
];

export function LivingPhotoCollectionScene() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);

  const visibleMemories = useMemo(() => {
    const sorted = [...memories].sort((a, b) => a.order - b.order);
    if (filter === 'all') {
      return sorted;
    }
    return sorted.filter((item) => item.frameFamily === filter);
  }, [filter]);

  const handleSelect = useCallback((memory: MemoryItem, rect: DOMRect) => {
    setSourceRect(rect);
    setSelectedMemory(memory);
  }, []);

  const handleStep = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedMemory || visibleMemories.length === 0) {
        return;
      }
      const idx = visibleMemories.findIndex((m) => m.id === selectedMemory.id);
      if (idx === -1) {
        return;
      }
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % visibleMemories.length
          : (idx - 1 + visibleMemories.length) % visibleMemories.length;
      setSelectedMemory(visibleMemories[nextIdx]);
    },
    [selectedMemory, visibleMemories],
  );

  return (
    <section
      className="chapter-view"
      aria-labelledby="living-collection-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">Chapter IV · Living Photo Collection</span>
          <h1 id="living-collection-title" className="editorial-heading">
            Four Signature Frame Families
          </h1>
          <p className="chapter-header__lead">
            Every photograph rests in its own handcrafted frame style. Select any
            piece to lift it forward, reveal its caption, and flip it for a hidden
            cotton-paper note.
          </p>
        </header>

        <div
          className="gallery-filters"
          role="tablist"
          aria-label="Filter photographs by frame family"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={filter === option.value}
              className={`gallery-filter ${filter === option.value ? 'gallery-filter--active' : ''}`.trim()}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="gallery-wall">
          {visibleMemories.map((memory) => (
            <div key={memory.id} className="gallery-slot">
              <MemoryFrame memory={memory} onSelect={handleSelect} />
              <span className="gallery-slot__family-tag">
                {FRAME_FAMILY_LABELS[memory.frameFamily]}
              </span>
            </div>
          ))}
        </div>

        <p className="gallery-note">
          Placeholder slots are ready for your real photographs in{' '}
          <code>public/assets/memories/</code>. Edit paths, captions, dates, and
          secret backside notes in <code>src/data/memories.ts</code>.
        </p>

        <ChapterNavFooter
          prevLabel="3D Memory Museum"
          nextLabel="Photo Morph & Flip"
        />
      </div>

      <PhotoMorphOverlay
        memory={selectedMemory}
        sourceRect={sourceRect}
        onClose={() => setSelectedMemory(null)}
        onStep={handleStep}
      />
    </section>
  );
}
