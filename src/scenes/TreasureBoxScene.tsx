import { Suspense, lazy, useEffect, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazyTreasureCanvas = lazy(() => import('../three/TreasureBoxCanvas'));

export function TreasureBoxScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
    }
  }, []);

  const handleUnlockSequence = () => {
    if (!unlocked) {
      setUnlocked(true);
      window.setTimeout(() => {
        setIsOpen(true);
      }, prefersReducedMotion ? 0 : 620);
    } else if (!isOpen) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setUnlocked(false);
    }
  };

  return (
    <section className="chapter-view" aria-labelledby="treasure-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.treasureBox.eyebrow}</span>
          <h1 id="treasure-title" className="editorial-heading">
            {dreamWorldConfig.treasureBox.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.treasureBox.subtitle}
          </p>
        </header>

        <div className="dream-stage">
          <div className="dream-hud-top">
            <span className="dream-pill">
              {isOpen
                ? 'Chamber Illuminated'
                : unlocked
                  ? 'Clasp Unlocked…'
                  : 'Drag to Inspect · Tap to Unlock'}
            </span>
            {(unlocked || isOpen) && (
              <button
                type="button"
                className="dream-chip"
                onClick={() => {
                  setIsOpen(false);
                  setUnlocked(false);
                }}
              >
                Replay
              </button>
            )}
          </div>

          {webglReady ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Entering Hidden Chamber…</span>
                </div>
              }
            >
              <LazyTreasureCanvas
                unlocked={unlocked}
                isOpen={isOpen}
                reducedMotion={prefersReducedMotion}
                onUnlockClick={handleUnlockSequence}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          ) : (
            <div className="dream-fallback">
              <span className="eyebrow">Hidden Treasure Chamber · Quiet View</span>
              <p className="editorial-subtitle">
                {isOpen
                  ? 'A warm rose-gold glow rises from within the chest.'
                  : 'Tap Unlock Treasure Box below to reveal the Phase 04 threshold.'}
              </p>
            </div>
          )}

          <div className="dream-hud-bottom">
            <span className="dream-pill dream-pill--accent">
              {isOpen
                ? dreamWorldConfig.treasureBox.openingHeading
                : 'Rose-Gold Clasp Sealed'}
            </span>

            <AtelierButton
              variant="primary"
              trailingHeart
              onClick={handleUnlockSequence}
            >
              {isOpen
                ? 'Close Chest'
                : unlocked
                  ? 'Open Lid'
                  : 'Unlock Treasure Box'}
            </AtelierButton>
          </div>
        </div>

        {/* Strict Phase 04 separation: symbolic light & teaser only, NO gift reveals */}
        {isOpen && (
          <div className="treasure-teaser-banner">
            <span className="treasure-teaser-badge">
              {dreamWorldConfig.treasureBox.teaserLabel}
            </span>
            <h2 className="editorial-heading" style={{ fontSize: 'clamp(1.6rem, 1.3rem + 1vw, 2.2rem)' }}>
              {dreamWorldConfig.treasureBox.openingHeading}
            </h2>
            <p className="body-lead">
              {dreamWorldConfig.treasureBox.openingMessage}
            </p>
            <p className="hand-note" style={{ color: 'var(--color-soft-ink)' }}>
              {dreamWorldConfig.treasureBox.teaserCopy}
            </p>
            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {dreamWorldConfig.treasureBox.continueLabel}
            </AtelierButton>
          </div>
        )}

        <ChapterNavFooter
          prevLabel="Secret Artist Atelier"
          nextLabel="Grand Gift Gateway"
        />
      </div>
    </section>
  );
}
