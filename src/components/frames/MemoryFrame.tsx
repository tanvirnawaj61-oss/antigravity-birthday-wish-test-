import type { MouseEvent } from 'react';
import type { MemoryItem } from '../../data/memories';
import { MemoryMedia } from '../MemoryMedia';
import { BotanicalAccent } from '../BotanicalAccent';

export interface MemoryFrameProps {
  memory: MemoryItem;
  onSelect: (memory: MemoryItem, sourceRect: DOMRect) => void;
  /** Optional override to showcase a specific frame family in demos */
  variantOverride?: MemoryItem['frameFamily'];
}

export function MemoryFrame({
  memory,
  onSelect,
  variantOverride,
}: MemoryFrameProps) {
  const family = variantOverride ?? memory.frameFamily;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onSelect(memory, rect);
  };

  const media = (
    <MemoryMedia
      src={memory.imagePath}
      alt={memory.alt}
      orientation={memory.orientation}
      slotNumber={memory.order}
      suggestedFilename={memory.suggestedFilename}
    />
  );

  if (family === 'heirloom') {
    return (
      <button
        type="button"
        className="frame-trigger"
        onClick={handleClick}
        aria-label={`Inspect ${memory.title} in Heirloom Frame`}
      >
        <figure className="frame-heirloom">
          <div className="frame-heirloom__mat">
            <div className="frame-heirloom__inner-trim">{media}</div>
            <figcaption className="frame-heirloom__plaque">
              <span className="frame-heirloom__title">{memory.title}</span>
              <span className="frame-heirloom__date">{memory.dateLabel}</span>
            </figcaption>
          </div>
        </figure>
      </button>
    );
  }

  if (family === 'instant-print') {
    return (
      <button
        type="button"
        className="frame-trigger"
        onClick={handleClick}
        aria-label={`Inspect ${memory.title} in Instant Memory Print`}
      >
        <figure className="frame-instant">
          <span className="frame-instant__tape" aria-hidden="true" />
          <div className="frame-instant__photo">{media}</div>
          <figcaption className="frame-instant__caption">
            <span className="frame-instant__hand">{memory.caption}</span>
            <span className="frame-instant__date">{memory.dateLabel}</span>
          </figcaption>
        </figure>
      </button>
    );
  }

  if (family === 'floating-gallery') {
    return (
      <button
        type="button"
        className="frame-trigger"
        onClick={handleClick}
        aria-label={`Inspect ${memory.title} in Floating Gallery Frame`}
      >
        <figure className="frame-floating">
          <div className="frame-floating__glass">{media}</div>
          <figcaption className="frame-floating__meta">
            <span className="frame-floating__title">{memory.title}</span>
            <span className="frame-floating__date">{memory.dateLabel}</span>
          </figcaption>
        </figure>
      </button>
    );
  }

  // Scrapbook Frame
  return (
    <button
      type="button"
      className="frame-trigger"
      onClick={handleClick}
      aria-label={`Inspect ${memory.title} in Memory Scrapbook Frame`}
    >
      <figure className="frame-scrapbook">
        <span className="frame-scrapbook__tape-tl" aria-hidden="true" />
        <span className="frame-scrapbook__tape-br" aria-hidden="true" />
        <BotanicalAccent
          variant="cosmos"
          className="frame-scrapbook__flower"
        />
        <div className="frame-scrapbook__photo-wrap">{media}</div>
        <figcaption className="frame-scrapbook__footer">
          <span className="frame-scrapbook__note">{memory.caption}</span>
          <span className="frame-scrapbook__stamp">{memory.dateLabel}</span>
        </figcaption>
      </figure>
    </button>
  );
}
