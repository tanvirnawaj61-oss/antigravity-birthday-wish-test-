import { useState } from 'react';
import { getConfirmedGifts, type GiftItem } from '../data/giftInventory';
import { finalExperienceConfig } from '../data/finalExperience';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { EditorialCard } from '../components/EditorialCard';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

export function GiftCollectionScene() {
  const { goNext, goToChapter } = useExperience();
  const confirmedGifts = getConfirmedGifts();
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);

  return (
    <section className="chapter-view" aria-labelledby="gift-collection-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{finalExperienceConfig.collection.eyebrow}</span>
          <h1 id="gift-collection-title" className="editorial-heading">
            {finalExperienceConfig.collection.title}
          </h1>
          <p className="chapter-header__lead">
            {finalExperienceConfig.collection.subtitle}
          </p>
        </header>

        {confirmedGifts.length === 0 ? (
          <EditorialCard className="gift-empty-card">
            <span className="dream-pill">No Eligible Items Published</span>
            <h2 className="editorial-subtitle">
              {finalExperienceConfig.collection.emptyTitle}
            </h2>
            <p className="body-lead">
              {finalExperienceConfig.collection.emptyMessage}
            </p>
            <div className="dream-action-row">
              <AtelierButton
                variant="secondary"
                onClick={() => goToChapter('gift-reveal')}
              >
                Back to Reveal Stage
              </AtelierButton>
              <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                {finalExperienceConfig.collection.continueLabel}
              </AtelierButton>
            </div>
          </EditorialCard>
        ) : (
          <>
            <div className="collection-grid">
              {confirmedGifts.map((gift, idx) => (
                <button
                  key={gift.id}
                  type="button"
                  className={[
                    'collection-item',
                    idx === 0 ? 'collection-item--feature' : '',
                    idx > 0 && idx % 2 === 0 ? 'collection-item--stagger' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => setSelectedGift(gift)}
                >
                  <div className="collection-item__media">
                    {gift.imagePath && (
                      <img
                        src={gift.imagePath}
                        alt={gift.alt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    )}
                  </div>
                  <span className="eyebrow">
                    {gift.galleryLabel ?? `Keepsake ${String(idx + 1).padStart(2, '0')}`}
                    {gift.brand ? ` · ${gift.brand}` : ''}
                  </span>
                  <h2 className="editorial-heading" style={{ fontSize: '1.35rem' }}>
                    {gift.name}
                  </h2>
                  <p className="hand-note" style={{ fontSize: '1.22rem' }}>
                    {gift.caption}
                  </p>
                </button>
              ))}
            </div>

            {selectedGift && (
              <div
                className="morph-overlay morph-overlay--open"
                role="dialog"
                aria-modal="true"
                aria-labelledby="collection-modal-title"
              >
                <div
                  className="morph-overlay__scrim"
                  onClick={() => setSelectedGift(null)}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  className="morph-overlay__close"
                  onClick={() => setSelectedGift(null)}
                  aria-label="Close gift detail view"
                >
                  ×
                </button>
                <div className="morph-overlay__stage">
                  <div className="morph-card__face morph-card__front">
                    {selectedGift.imagePath && (
                      <div className="gift-photo-frame">
                        <img
                          src={selectedGift.imagePath}
                          alt={selectedGift.alt}
                          className="gift-photo-frame__img"
                        />
                      </div>
                    )}
                    <div className="morph-card__front-caption">
                      <span className="morph-card__meta">
                        {selectedGift.brand ?? 'Confirmed Keepsake'}
                        {selectedGift.variant ? ` · ${selectedGift.variant}` : ''}
                      </span>
                      <h2 id="collection-modal-title" className="morph-card__title">
                        {selectedGift.name}
                      </h2>
                      <p className="morph-card__hand">{selectedGift.caption}</p>
                      {selectedGift.hiddenNote && (
                        <p className="body-lead" style={{ fontSize: 'var(--text-sm)', marginTop: 6 }}>
                          {selectedGift.hiddenNote}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="morph-overlay__controls">
                    <AtelierButton
                      variant="secondary"
                      onClick={() => {
                        setSelectedGift(null);
                        goToChapter('gift-reveal');
                      }}
                    >
                      Revisit Reveal
                    </AtelierButton>
                    <AtelierButton
                      variant="primary"
                      onClick={() => setSelectedGift(null)}
                    >
                      Return to Collection
                    </AtelierButton>
                  </div>
                </div>
              </div>
            )}

            <div className="dream-action-row" style={{ marginTop: 'var(--space-3)' }}>
              <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                {finalExperienceConfig.collection.continueLabel}
              </AtelierButton>
            </div>
          </>
        )}

        <ChapterNavFooter
          prevLabel="Individual Gift Reveal"
          nextLabel="Final Birthday Letter"
        />
      </div>
    </section>
  );
}
