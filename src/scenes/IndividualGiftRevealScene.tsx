import { useState } from 'react';
import {
  getConfirmedGifts,
  getInventoryStatusSummary,
  type GiftRevealStyle,
} from '../data/giftInventory';
import { finalExperienceConfig } from '../data/finalExperience';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { EditorialCard } from '../components/EditorialCard';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const STYLE_LABELS: Record<GiftRevealStyle, string> = {
  'satin-ribbon': 'Satin Ribbon Reveal',
  'pearl-paper': 'Pearl Paper Reveal',
  'roseglass-display': 'Roseglass Display Reveal',
  'floating-frame': 'Floating Frame Reveal',
  'presentation-stand': 'Presentation Stand Reveal',
};

export function IndividualGiftRevealScene() {
  const { goNext } = useExperience();
  const confirmedGifts = getConfirmedGifts();
  const summary = getInventoryStatusSummary();

  const [index, setIndex] = useState(0);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [imageErrorIds, setImageErrorIds] = useState<string[]>([]);

  if (confirmedGifts.length === 0) {
    return (
      <section className="chapter-view" aria-labelledby="gift-reveal-title">
        <div className="chapter-view__inner">
          <header className="chapter-header">
            <span className="eyebrow">{finalExperienceConfig.giftReveal.eyebrow}</span>
            <h1 id="gift-reveal-title" className="editorial-heading">
              {finalExperienceConfig.giftReveal.emptyTitle}
            </h1>
          </header>

          <EditorialCard className="gift-empty-card">
            <span className="dream-pill dream-pill--accent">
              Strict Eligibility Guard Active
            </span>
            <p className="body-lead">
              {finalExperienceConfig.giftReveal.emptyMessage}
            </p>
            <p className="hand-note" style={{ color: 'var(--color-soft-ink)' }}>
              {finalExperienceConfig.giftReveal.emptyInstruction}
            </p>

            <div className="gift-status-grid" aria-label="Inventory status counts">
              <div className="gift-status-stat">
                <span className="gift-status-stat__num">{summary.confirmed}</span>
                <span className="gift-status-stat__label">Confirmed</span>
              </div>
              <div className="gift-status-stat">
                <span className="gift-status-stat__num">{summary.purchased}</span>
                <span className="gift-status-stat__label">Purchased</span>
              </div>
              <div className="gift-status-stat">
                <span className="gift-status-stat__num">{summary.planned}</span>
                <span className="gift-status-stat__label">Planned</span>
              </div>
              <div className="gift-status-stat">
                <span className="gift-status-stat__num">{summary.optional}</span>
                <span className="gift-status-stat__label">Optional</span>
              </div>
            </div>

            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {finalExperienceConfig.giftReveal.continueToCollectionLabel}
            </AtelierButton>
          </EditorialCard>

          <ChapterNavFooter
            prevLabel="Grand Gift Gateway"
            nextLabel="Complete Gift Collection"
          />
        </div>
      </section>
    );
  }

  const currentGift = confirmedGifts[Math.min(index, confirmedGifts.length - 1)];
  const style: GiftRevealStyle = currentGift.revealStyle ?? 'satin-ribbon';
  const isRevealed = revealedIds.includes(currentGift.id);
  const photoFailed = imageErrorIds.includes(currentGift.id);

  const handleReveal = () => {
    setRevealedIds((prev) =>
      prev.includes(currentGift.id) ? prev : [...prev, currentGift.id],
    );
  };

  const handleReplay = () => {
    setRevealedIds((prev) => prev.filter((id) => id !== currentGift.id));
  };

  const goGift = (delta: number) => {
    setIndex((prev) => (prev + delta + confirmedGifts.length) % confirmedGifts.length);
  };

  return (
    <section className="chapter-view" aria-labelledby="gift-reveal-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">
            {finalExperienceConfig.giftReveal.eyebrow} · Gift {index + 1} of{' '}
            {confirmedGifts.length}
          </span>
          <h1 id="gift-reveal-title" className="editorial-heading">
            {finalExperienceConfig.giftReveal.title}
          </h1>
          <p className="chapter-header__lead">
            {finalExperienceConfig.giftReveal.subtitle}
          </p>
        </header>

        <div className="gift-stage">
          <div className="gift-pedestal-wrap">
            <div
              className={`gift-box-stage gift-box-stage--${currentGift.accentTone ?? 'pearl'}`}
            >
              {/* Revealed Genuine Photograph */}
              <div
                className={`gift-photo-reveal ${isRevealed ? 'gift-photo-reveal--shown' : ''}`.trim()}
              >
                <div className="gift-photo-frame">
                  {!photoFailed && currentGift.imagePath ? (
                    <img
                      src={currentGift.imagePath}
                      alt={currentGift.alt}
                      className="gift-photo-frame__img"
                      loading="eager"
                      onError={() =>
                        setImageErrorIds((prev) =>
                          prev.includes(currentGift.id) ? prev : [...prev, currentGift.id],
                        )
                      }
                    />
                  ) : (
                    <div className="memory-media__placeholder">
                      <span className="memory-media__placeholder-num">
                        Image Unavailable
                      </span>
                      <span className="memory-media__placeholder-file">
                        Verify path: {currentGift.imagePath}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Wrapping Veil Overlay (per configured revealStyle) */}
              <div
                className={[
                  'gift-wrap-veil',
                  `gift-wrap-veil--${style}`,
                  isRevealed ? `gift-wrap-veil--open-${style}` : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden={isRevealed}
              >
                {style === 'satin-ribbon' && (
                  <>
                    <span className="gift-ribbon-cross-h" aria-hidden="true" />
                    <span className="gift-ribbon-cross-v" aria-hidden="true" />
                  </>
                )}
                <button
                  type="button"
                  className="gift-bow-knot"
                  onClick={handleReveal}
                  aria-label={`Reveal gift ${index + 1}: ${currentGift.name}`}
                >
                  {String(index + 1).padStart(2, '0')}
                </button>
                <span className="eyebrow">{STYLE_LABELS[style]}</span>
                <span className="editorial-subtitle">
                  {currentGift.galleryLabel ?? `Gift No. ${index + 1}`}
                </span>
              </div>
            </div>
            <div className="gift-pedestal-base" aria-hidden="true" />
          </div>

          {isRevealed ? (
            <div className="editorial-card gift-meta-card" aria-live="polite">
              <span className="eyebrow">
                {currentGift.galleryLabel ?? `Confirmed Gift ${index + 1}`}
                {currentGift.brand ? ` · ${currentGift.brand}` : ''}
              </span>
              <h2 className="editorial-heading" style={{ fontSize: 'clamp(1.5rem, 1.25rem + 0.9vw, 2.05rem)' }}>
                {currentGift.name}
              </h2>
              {currentGift.variant && (
                <span className="dream-pill">{currentGift.variant}</span>
              )}
              {currentGift.description && (
                <p className="body-lead">{currentGift.description}</p>
              )}
              <p className="hand-note" style={{ fontSize: '1.46rem' }}>
                {currentGift.caption}
              </p>
              {currentGift.hiddenNote && (
                <p className="body-lead" style={{ fontSize: 'var(--text-sm)', fontStyle: 'italic' }}>
                  {currentGift.hiddenNote}
                </p>
              )}
            </div>
          ) : (
            <AtelierButton variant="primary" trailingHeart onClick={handleReveal}>
              Unwrap Gift {index + 1}
            </AtelierButton>
          )}

          <div className="dream-action-row">
            {confirmedGifts.length > 1 && (
              <AtelierButton variant="secondary" onClick={() => goGift(-1)}>
                ← Previous Gift
              </AtelierButton>
            )}
            {isRevealed && (
              <AtelierButton variant="ghost" onClick={handleReplay}>
                Replay Reveal
              </AtelierButton>
            )}
            {confirmedGifts.length > 1 && (
              <AtelierButton variant="secondary" onClick={() => goGift(1)}>
                Next Gift →
              </AtelierButton>
            )}
            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {finalExperienceConfig.giftReveal.continueToCollectionLabel}
            </AtelierButton>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Grand Gift Gateway"
          nextLabel="Complete Gift Collection"
        />
      </div>
    </section>
  );
}
