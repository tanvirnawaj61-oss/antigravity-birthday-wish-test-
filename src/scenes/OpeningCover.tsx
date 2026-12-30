import type { CSSProperties } from 'react';
import { useExperience } from '../app/ExperienceContext';
import { siteConfig } from '../data/siteConfig';
import { AtelierButton } from '../components/AtelierButton';
import { RoseglassCrest } from '../components/RoseglassCrest';

const delay = (ms: number): CSSProperties =>
  ({ '--delay': `${ms}ms` }) as CSSProperties;

export function OpeningCover() {
  const { goNext } = useExperience();

  return (
    <section
      className="opening"
      aria-labelledby="opening-brand-title"
    >
      <div className="opening__layout">
        {/* Editorial Introduction Column */}
        <div className="opening__content">
          <div className="opening__eyebrow reveal-item" style={delay(80)}>
            <span className="opening__eyebrow-rule" aria-hidden="true" />
            <span className="eyebrow">{siteConfig.opening.eyebrow}</span>
          </div>

          <div className="opening__brand reveal-item" style={delay(180)}>
            <h1 id="opening-brand-title" className="display-title">
              {siteConfig.brandName}
            </h1>
            <p className="opening__subtitle">{siteConfig.subtitle}</p>
            <p className="opening__tagline">{siteConfig.tagline}</p>
          </div>

          <div className="ornament-divider reveal-item" style={delay(260)} aria-hidden="true">
            <span className="ornament-divider__line" />
            <span className="ornament-divider__diamond" />
            <span className="ornament-divider__line" />
          </div>

          <p className="opening__message reveal-item" style={delay(340)}>
            {siteConfig.opening.supportingText}
          </p>

          <div className="opening__invitation-note reveal-item" style={delay(420)}>
            <span className="opening__invitation-note-label">
              {siteConfig.opening.invitationLabel}
            </span>
            <span className="opening__invitation-note-text">
              {siteConfig.opening.invitationNote}
            </span>
          </div>

          <div className="opening__actions reveal-item" style={delay(520)}>
            <AtelierButton
              variant="primary"
              trailingHeart
              onClick={goNext}
            >
              {siteConfig.opening.ctaLabel}
            </AtelierButton>
            <span className="opening__micro-hint">
              {siteConfig.opening.microHint}
            </span>
          </div>
        </div>

        {/* Central Roseglass Arch Visual Composition */}
        <div className="opening__stage reveal-item" style={delay(220)}>
          <div className="opening__halo" aria-hidden="true" />

          <div className="opening__arch-outer">
            <div className="opening__arch-inner">
              <div className="opening__arch-sheen" aria-hidden="true" />

              <span className="opening__arch-caption-top">
                {siteConfig.birthdayDate}
              </span>

              <div className="opening__crest-wrap">
                <RoseglassCrest />
              </div>

              <div className="opening__arch-caption-bottom">
                <span className="opening__edition">
                  {siteConfig.opening.editionLabel}
                </span>
                <span className="opening__chapter-stamp">
                  {siteConfig.opening.chapterStamp}
                </span>
              </div>

              {/* Subtle engraved botanical corner linework */}
              <svg
                className="opening__botanical-line"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 94 C18 68, 36 52, 68 42 M24 72 C24 58, 32 48, 42 46 M38 60 C48 62, 56 56, 62 46"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
                <circle cx="69" cy="42" r="2.2" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="opening__plaque opening__plaque--top" aria-hidden="true">
            <span className="opening__plaque-dot" />
            <span className="opening__plaque-label">
              {siteConfig.opening.plaqueTop}
            </span>
          </div>

          <div className="opening__plaque opening__plaque--bottom" aria-hidden="true">
            <span className="opening__plaque-dot" />
            <span className="opening__plaque-label">
              {siteConfig.opening.plaqueBottom}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
