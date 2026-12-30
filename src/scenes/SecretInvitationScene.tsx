import { useState } from 'react';
import { useExperience } from '../app/ExperienceContext';
import { siteConfig } from '../data/siteConfig';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

export function SecretInvitationScene() {
  const { goNext } = useExperience();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <section
      className="chapter-view"
      aria-labelledby="secret-invitation-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{siteConfig.secretInvitation.eyebrow}</span>
          <h1 id="secret-invitation-title" className="editorial-heading">
            {siteConfig.secretInvitation.openingMessage}
          </h1>
          <p className="chapter-header__lead">
            {siteConfig.secretInvitation.supportingMessage}
          </p>
        </header>

        <div className="invitation-stage">
          <div
            className={`envelope-perspective ${isOpen ? 'envelope-perspective--open' : ''}`.trim()}
          >
            <div className={`envelope ${isOpen ? 'envelope--open' : ''}`.trim()}>
              {/* Inner blush-lined back */}
              <div className="envelope__back" aria-hidden="true" />

              {/* Rising invitation card */}
              <article
                className="envelope__card"
                aria-hidden={!isOpen}
              >
                <div className="envelope__card-border" aria-hidden="true" />
                <span className="envelope__card-eyebrow">
                  {siteConfig.brandName} · {siteConfig.subtitle}
                </span>
                <h2 className="envelope__card-title">
                  {siteConfig.secretInvitation.cardTitle}
                </h2>
                <p className="envelope__card-copy">
                  {siteConfig.secretInvitation.cardSubtitle}
                </p>
                <span className="envelope__card-date">
                  {siteConfig.birthdayDate}
                </span>
              </article>

              {/* Folded front pocket */}
              <div className="envelope__front" aria-hidden="true">
                <div className="envelope__front-left" />
                <div className="envelope__front-right" />
                <div className="envelope__front-bottom" />
              </div>

              <span className="envelope__recipient" aria-hidden={isOpen}>
                {siteConfig.secretInvitation.recipientLine}
              </span>

              {/* 3D hinged top flap */}
              <div className="envelope__flap" aria-hidden="true">
                <div className="envelope__flap-shape" />
              </div>

              {/* Interactive wax seal */}
              <button
                type="button"
                className={`wax-seal-btn ${isOpen ? 'wax-seal-btn--broken' : ''}`.trim()}
                onClick={handleOpen}
                aria-label="Break wax seal to open your secret invitation"
                aria-expanded={isOpen}
                disabled={isOpen}
              >
                <span className="wax-seal-btn__monogram" aria-hidden="true">
                  {siteConfig.secretInvitation.waxInitial}
                </span>
              </button>
            </div>
          </div>

          <div className="invitation-actions">
            {!isOpen ? (
              <>
                <AtelierButton variant="primary" trailingHeart onClick={handleOpen}>
                  Open Invitation
                </AtelierButton>
                <span className="invitation-hint">
                  {siteConfig.secretInvitation.openHint}
                </span>
              </>
            ) : (
              <>
                <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                  {siteConfig.secretInvitation.ctaLabel}
                </AtelierButton>
                <AtelierButton
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                >
                  {siteConfig.secretInvitation.resealLabel}
                </AtelierButton>
              </>
            )}
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Opening Cover"
          nextLabel="3D Memory Museum"
        />
      </div>
    </section>
  );
}
