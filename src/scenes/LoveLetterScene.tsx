import { useEffect, useState } from 'react';
import { useExperience } from '../app/ExperienceContext';
import { siteConfig } from '../data/siteConfig';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

type LetterStage = 'sealed' | 'opening' | 'open';

export function LoveLetterScene() {
  const { prefersReducedMotion, goToChapter, goNext } = useExperience();
  const [stage, setStage] = useState<LetterStage>('sealed');
  const [visibleLines, setVisibleLines] = useState(0);

  const totalParagraphs = siteConfig.loveLetter.bodyParagraphs.length;
  const allRevealed = visibleLines > totalParagraphs;

  // Reveal letter lines gradually once opened (instant if reduced motion is active)
  useEffect(() => {
    if (stage !== 'open') {
      return;
    }

    if (prefersReducedMotion) {
      setVisibleLines(totalParagraphs + 1);
      return;
    }

    if (visibleLines > totalParagraphs) {
      return;
    }

    const timer = window.setTimeout(
      () => {
        setVisibleLines((count) => count + 1);
      },
      visibleLines === 0 ? 460 : 880,
    );

    return () => window.clearTimeout(timer);
  }, [stage, visibleLines, totalParagraphs, prefersReducedMotion]);

  const handleBreakSeal = () => {
    if (stage !== 'sealed') {
      return;
    }

    if (prefersReducedMotion) {
      setStage('open');
      setVisibleLines(totalParagraphs + 1);
      return;
    }

    setStage('opening');
    window.setTimeout(() => {
      setStage('open');
      setVisibleLines(0);
    }, 620);
  };

  const handleReread = () => {
    setVisibleLines(0);
    if (stage !== 'open') {
      setStage('open');
    }
  };

  return (
    <section
      className="chapter-view"
      aria-labelledby="love-letter-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{siteConfig.loveLetter.eyebrow}</span>
          <h1 id="love-letter-title" className="editorial-heading">
            {siteConfig.loveLetter.heading}
          </h1>
          <p className="chapter-header__lead">
            The closing chapter of the Memory Museum — personal lines remain editable
            in <code>src/data/siteConfig.ts</code>.
          </p>
        </header>

        <div className="letter-stage">
          {stage !== 'open' ? (
            <div className="letter-envelope-wrap">
              <div
                className={`letter-envelope ${stage === 'opening' ? 'letter-envelope--opening' : ''}`.trim()}
              >
                <div className="letter-envelope__bottom-fold" aria-hidden="true" />
                <div className="letter-envelope__flap" aria-hidden="true" />
                <span className="letter-envelope__label">
                  {siteConfig.loveLetter.envelopeLabel}
                </span>
                <button
                  type="button"
                  className={`wax-seal-btn ${stage === 'opening' ? 'wax-seal-btn--broken' : ''}`.trim()}
                  onClick={handleBreakSeal}
                  aria-label="Break wax seal to unfold the love letter"
                >
                  <span className="wax-seal-btn__monogram" aria-hidden="true">
                    {siteConfig.loveLetter.sealInitial}
                  </span>
                </button>
              </div>

              <AtelierButton variant="primary" trailingHeart onClick={handleBreakSeal}>
                Open Letter
              </AtelierButton>
              <span className="invitation-hint">
                {siteConfig.loveLetter.openHint}
              </span>
            </div>
          ) : (
            <>
              <article className="letter-sheet" aria-live="polite">
                <div className="letter-sheet__top">
                  <span className="letter-sheet__date">
                    {siteConfig.loveLetter.dateLabel}
                  </span>
                  <span className="letter-sheet__seal-mini" aria-hidden="true">
                    {siteConfig.loveLetter.sealInitial}
                  </span>
                </div>

                <p className="letter-sheet__salutation">
                  {siteConfig.loveLetter.salutation}
                </p>

                <div className="letter-sheet__body">
                  {siteConfig.loveLetter.bodyParagraphs.map((paragraph, index) => (
                    <p
                      key={`letter-p-${index}`}
                      className={`letter-line ${visibleLines > index ? 'letter-line--visible' : ''}`.trim()}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div
                  className={`letter-sheet__closing ${visibleLines > totalParagraphs ? 'letter-sheet__closing--visible' : ''}`.trim()}
                >
                  <span className="letter-sheet__closing-line">
                    {siteConfig.loveLetter.closingLine}
                  </span>
                  <span className="letter-sheet__signature">
                    {siteConfig.loveLetter.signature}
                  </span>
                </div>
              </article>

              <div className="letter-actions">
                {!allRevealed && (
                  <AtelierButton
                    variant="secondary"
                    onClick={() => setVisibleLines(totalParagraphs + 1)}
                  >
                    {siteConfig.loveLetter.revealAllLabel}
                  </AtelierButton>
                )}
                <AtelierButton variant="ghost" onClick={handleReread}>
                  {siteConfig.loveLetter.rereadLabel}
                </AtelierButton>
                <AtelierButton
                  variant="ghost"
                  onClick={() => {
                    setStage('sealed');
                    setVisibleLines(0);
                  }}
                >
                  Fold Envelope
                </AtelierButton>
              </div>

              {allRevealed && (
                <div className="letter-completion-banner">
                  <span className="eyebrow">Phase 02 Complete</span>
                  <p className="editorial-subtitle">
                    Thank you for walking through the Memory Museum.
                  </p>
                  <div className="letter-actions">
                    <AtelierButton
                      variant="secondary"
                      onClick={() => goToChapter('memory-museum')}
                    >
                      Revisit 3D Museum
                    </AtelierButton>
                    <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                      Continue to Phase 03
                    </AtelierButton>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <ChapterNavFooter
          prevLabel="Interactive Scrapbook"
          nextLabel="Birthday Dream World (Phase 03)"
        />
      </div>
    </section>
  );
}
