import { useState } from 'react';
import type { AspectOrientation } from '../data/memories';

interface MemoryMediaProps {
  src: string | null | undefined;
  alt: string;
  orientation: AspectOrientation;
  slotNumber?: number;
  suggestedFilename?: string;
  contain?: boolean;
  loading?: 'lazy' | 'eager';
}

/**
 * Renders a genuine personal photograph when available, preserving aspect ratio,
 * or falls back seamlessly to a refined pearl-and-champagne gallery slot.
 */
export function MemoryMedia({
  src,
  alt,
  orientation,
  slotNumber,
  suggestedFilename,
  contain = false,
  loading = 'lazy',
}: MemoryMediaProps) {
  const [failed, setFailed] = useState(false);

  const showImage = Boolean(src) && !failed;
  const displayNum =
    typeof slotNumber === 'number'
      ? `Plate ${String(slotNumber).padStart(2, '0')}`
      : 'Photo Slot';

  return (
    <div className={`memory-media memory-media--${orientation}`}>
      {showImage ? (
        <img
          src={src as string}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`memory-media__img ${contain ? 'memory-media__img--contain' : ''}`.trim()}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="memory-media__placeholder"
          role="img"
          aria-label={alt}
        >
          <svg
            className="memory-media__placeholder-icon"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="6"
              y="9"
              width="36"
              height="30"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="17" cy="20" r="3" stroke="currentColor" strokeWidth="1.2" />
            <path
              d="M10 34 L20 24 L27 30 L33 25 L39 34"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="memory-media__placeholder-num">{displayNum}</span>
          {suggestedFilename && (
            <span className="memory-media__placeholder-file">
              assets/memories/{suggestedFilename}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
