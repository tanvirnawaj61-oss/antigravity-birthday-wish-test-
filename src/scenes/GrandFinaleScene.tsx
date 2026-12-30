import { finalExperienceConfig } from '../data/finalExperience';
import { siteConfig } from '../data/siteConfig';
import { INITIAL_CHAPTER_ID } from '../app/chapterRegistry';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { RoseglassCrest } from '../components/RoseglassCrest';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

export function GrandFinaleScene() {
  const { goToChapter } = useExperience();

  return (
    <section className="chapter-view" aria-labelledby="grand-finale-title">
      <div className="chapter-view__inner">
        <div className="finale-sanctuary">
          <div className="gateway-particles" aria-hidden="true">
            {[
              { left: '16%', top: '72%', delay: '0.4s' },
              { left: '30%', top: '80%', delay: '2.2s' },
              { left: '66%', top: '78%', delay: '1.2s' },
              { left: '82%', top: '66%', delay: '3.0s' },
            ].map((m, idx) => (
              <span
                key={idx}
                className="gateway-mote"
                style={{ left: m.left, top: m.top, animationDelay: m.delay }}
              />
            ))}
          </div>

          <span className="eyebrow" style={{ position: 'relative', zIndex: 2 }}>
            {finalExperienceConfig.finale.eyebrow}
          </span>

          <div className="finale-flower-wrap" style={{ position: 'relative', zIndex: 2 }}>
            <RoseglassCrest />
          </div>

          <h1
            id="grand-finale-title"
            className="finale-title"
            style={{ position: 'relative', zIndex: 2 }}
          >
            {finalExperienceConfig.finale.title}
          </h1>

          <p
            className="body-lead"
            style={{ position: 'relative', zIndex: 2, maxWidth: '50ch' }}
          >
            {finalExperienceConfig.finale.subtitle}
          </p>

          <p
            className="hand-note"
            style={{ position: 'relative', zIndex: 2, maxWidth: '38ch' }}
          >
            {finalExperienceConfig.finale.closingWish}
          </p>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <span className="signature-mark">
              {finalExperienceConfig.finale.signature}
            </span>
            <p className="eyebrow" style={{ marginTop: 4 }}>
              {siteConfig.brandName} · {siteConfig.subtitle}
            </p>
          </div>

          <div
            className="dream-action-row"
            style={{ position: 'relative', zIndex: 2, marginTop: 'var(--space-2)' }}
          >
            <AtelierButton
              variant="secondary"
              onClick={() => goToChapter('final-letter')}
            >
              {finalExperienceConfig.finale.replayLetterLabel}
            </AtelierButton>
            <AtelierButton
              variant="secondary"
              onClick={() => goToChapter('gift-collection')}
            >
              {finalExperienceConfig.finale.revisitCollectionLabel}
            </AtelierButton>
            <AtelierButton
              variant="primary"
              trailingHeart
              onClick={() => goToChapter(INITIAL_CHAPTER_ID)}
            >
              {finalExperienceConfig.finale.reliveJourneyLabel}
            </AtelierButton>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Final Birthday Letter"
          hideNext
        />
      </div>
    </section>
  );
}
