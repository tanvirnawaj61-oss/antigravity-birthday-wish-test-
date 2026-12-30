import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { FRAME_FAMILY_LABELS, type MemoryItem } from '../data/memories';
import { useExperience } from '../app/ExperienceContext';
import { MemoryMedia } from './MemoryMedia';
import { AtelierButton } from './AtelierButton';

interface PhotoMorphOverlayProps {
  memory: MemoryItem | null;
  sourceRect: DOMRect | null;
  onClose: () => void;
  onStep?: (direction: 'prev' | 'next') => void;
  onFlipChange?: (flipped: boolean, memory: MemoryItem) => void;
}

type OverlayPhase = 'closed' | 'entering' | 'open' | 'closing';

function computeTransform(from: DOMRect | null, target: DOMRect | null): string {
  if (!from || !target || target.width === 0 || target.height === 0) {
    return 'translate3d(0, 22px, 0) scale(0.92)';
  }
  const fromCx = from.left + from.width / 2;
  const fromCy = from.top + from.height / 2;
  const targetCx = target.left + target.width / 2;
  const targetCy = target.top + target.height / 2;
  const dx = fromCx - targetCx;
  const dy = fromCy - targetCy;
  const scale = Math.max(0.28, Math.min(1, from.width / target.width));
  return `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
}

export function PhotoMorphOverlay({
  memory,
  sourceRect,
  onClose,
  onStep,
  onFlipChange,
}: PhotoMorphOverlayProps) {
  const { prefersReducedMotion } = useExperience();
  const [phase, setPhase] = useState<OverlayPhase>('closed');
  const [isFlipped, setIsFlipped] = useState(false);
  const [transformStyle, setTransformStyle] = useState<CSSProperties>({});

  const shellRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeMemoryIdRef = useRef<string | null>(null);
  const morphLockRef = useRef(false);

  // Start morph-in whenever a new memory opens
  useLayoutEffect(() => {
    if (!memory) {
      setPhase('closed');
      setIsFlipped(false);
      activeMemoryIdRef.current = null;
      return;
    }

    const isFreshOpen = activeMemoryIdRef.current === null;
    activeMemoryIdRef.current = memory.id;
    setIsFlipped(false);

    if (!isFreshOpen || prefersReducedMotion) {
      setTransformStyle({ transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 });
      setPhase('open');
      return;
    }

    const targetRect = shellRef.current?.getBoundingClientRect() ?? null;
    const initialTransform = computeTransform(sourceRect, targetRect);

    setPhase('entering');
    setTransformStyle({ transform: initialTransform, opacity: 0.45, transition: 'none' });

    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        setTransformStyle({
          transform: 'translate3d(0, 0, 0) scale(1)',
          opacity: 1,
        });
        setPhase('open');
      });
      return () => cancelAnimationFrame(raf2);
    });

    return () => cancelAnimationFrame(raf1);
  }, [memory, sourceRect, prefersReducedMotion]);

  // Focus close button and lock body scroll when open
  useEffect(() => {
    if (!memory) {
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [memory]);

  const handleClose = useCallback(() => {
    if (!memory || morphLockRef.current) {
      return;
    }
    morphLockRef.current = true;

    if (prefersReducedMotion) {
      morphLockRef.current = false;
      onClose();
      return;
    }

    const targetRect = shellRef.current?.getBoundingClientRect() ?? null;
    const returnTransform = computeTransform(sourceRect, targetRect);

    setIsFlipped(false);
    setPhase('closing');
    setTransformStyle({
      transform: returnTransform,
      opacity: 0,
    });

    window.setTimeout(() => {
      morphLockRef.current = false;
      onClose();
    }, 420);
  }, [memory, sourceRect, prefersReducedMotion, onClose]);

  const handleToggleFlip = useCallback(() => {
    if (!memory || phase !== 'open') {
      return;
    }
    setIsFlipped((prev) => {
      const next = !prev;
      onFlipChange?.(next, memory);
      return next;
    });
  }, [memory, phase, onFlipChange]);

  // Keyboard support: Escape closes, Space/Enter flips, arrows step
  useEffect(() => {
    if (!memory) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowRight' && onStep) {
        onStep('next');
      } else if (event.key === 'ArrowLeft' && onStep) {
        onStep('prev');
      } else if (event.key === 'f' || event.key === 'F') {
        handleToggleFlip();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [memory, handleClose, handleToggleFlip, onStep]);

  if (!memory) {
    return null;
  }

  return (
    <div
      className={`morph-overlay ${phase === 'open' ? 'morph-overlay--open' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="morph-memory-title"
    >
      <div
        className="morph-overlay__scrim"
        onClick={handleClose}
        aria-hidden="true"
      />

      <button
        ref={closeBtnRef}
        type="button"
        className="morph-overlay__close"
        onClick={handleClose}
        aria-label="Close photograph and return to gallery"
      >
        ×
      </button>

      <div className="morph-overlay__stage">
        <div
          ref={shellRef}
          className="morph-card-shell"
          style={transformStyle}
        >
          <div
            className={`morph-card-flipper ${isFlipped ? 'morph-card-flipper--flipped' : ''}`.trim()}
            onClick={handleToggleFlip}
            role="button"
            tabIndex={0}
            aria-label={
              isFlipped
                ? 'Show photograph front'
                : 'Flip photograph to reveal secret cotton-paper note'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggleFlip();
              }
            }}
          >
            {/* Front Face — Photograph & Caption */}
            <div className="morph-card__face morph-card__front">
              <div className="morph-card__front-media">
                <MemoryMedia
                  src={memory.imagePath}
                  alt={memory.alt}
                  orientation={memory.orientation}
                  slotNumber={memory.order}
                  suggestedFilename={memory.suggestedFilename}
                  contain
                  loading="eager"
                />
              </div>

              <div className="morph-card__front-caption">
                <span className="morph-card__meta">
                  {FRAME_FAMILY_LABELS[memory.frameFamily]} · {memory.dateLabel}
                  {memory.location ? ` · ${memory.location}` : ''}
                </span>
                <h2 id="morph-memory-title" className="morph-card__title">
                  {memory.title}
                </h2>
                <p className="morph-card__hand">{memory.caption}</p>
              </div>
            </div>

            {/* Back Face — Secret Cotton-Paper Note */}
            <div className="morph-card__face morph-card__back">
              <div className="morph-card__seal" aria-hidden="true">
                {memory.backsideSealLabel ?? 'R'}
              </div>
              <span className="morph-card__back-eyebrow">
                Secret Reverse Note · Cotton Paper
              </span>
              <p className="morph-card__back-note">{memory.backsideNote}</p>
              <span className="morph-card__back-date">
                {memory.dateLabel}
                {memory.location ? ` — ${memory.location}` : ''}
              </span>
              <span className="invitation-hint">
                Tap card to turn back
              </span>
            </div>
          </div>
        </div>

        <div className="morph-overlay__controls">
          {onStep && (
            <AtelierButton
              variant="secondary"
              onClick={() => onStep('prev')}
              aria-label="Previous photograph"
            >
              ← Prev
            </AtelierButton>
          )}

          <AtelierButton variant="primary" onClick={handleToggleFlip}>
            {isFlipped ? 'View Photograph' : 'Flip to Secret Note'}
          </AtelierButton>

          {onStep && (
            <AtelierButton
              variant="secondary"
              onClick={() => onStep('next')}
              aria-label="Next photograph"
            >
              Next →
            </AtelierButton>
          )}

          <AtelierButton variant="ghost" onClick={handleClose}>
            Return
          </AtelierButton>
        </div>
      </div>
    </div>
  );
}
