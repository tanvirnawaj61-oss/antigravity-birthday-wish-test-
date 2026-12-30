import { useEffect, useState } from 'react';
import { finalExperienceConfig } from '../data/finalExperience';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

type FinalLetterStage = 'sealed' | 'opening' | 'open';

export function FinalBirthdayLetterScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [stage, setStage] = useState<FinalLetterStage>('sealed');
  const [visibleLines, setVisibleLines] = useState(0);

  const paragraphs = finalExperienceConfig.finalLetter.paragraphs;
  const allRevealed = visibleLines > paragraphs.length;

  useEffect(() => {
    if (stage !== 'open') {
      return;
    }
    if (prefersReducedMotion) {
      setVisibleLines(paragraphs.length + 1);
      return;
    }
    if (visibleLines > paragraphs.length) {
      return;
    }

    const timer = window.setTimeout(
      () => setVisibleLines((n) => n + 1),
      visibleLines === 0 ? 420 : 860,
    );
    return () => window.clearTimeout(timer);
  }, [stage, visibleLines, paragraphs.length, prefersReducedMotion]);

  const handleOpen = () => {
    if (stage !== 'sealed') {
      return;
    }
    if (prefersReducedMotion) {
      setStage('open');
      setVisibleLines(paragraphs.length + 1);
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      setStage('open');
      setVisibleLines(0);
    }, 620);
  };

  return (
    <section className="chapter-view" aria-labelledby="final-letter-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{finalExperienceConfig.finalLetter.eyebrow}</span>
          <h1 id="final-letter-title" className="editorial-heading">
            {finalExperienceConfig.finalLetter.heading}
          </h1>
          <p className="chapter-header__lead">
            {finalExperienceConfig.finalLetter.supportingText}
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
                  {finalExperienceConfig.finalLetter.envelopeLabel}
                </span>
                <button
                  type="button"
                  className={`wax-seal-btn ${stage === 'opening' ? 'wax-seal-btn--broken' : ''}`.trim()}
                  onClick={handleOpen}
                  aria-label="Break wax seal to open your final birthday letter"
                >
                  <span className="wax-seal-btn__monogram" aria-hidden="true">
                    {finalExperienceConfig.finalLetter.sealInitial}
                  </span>
                </button>
              </div>

              <AtelierButton variant="primary" trailingHeart onClick={handleOpen}>
                Open Final Letter
              </AtelierButton>
              <span className="invitation-hint">
                {finalExperienceConfig.finalLetter.openHint}
              </span>
            </div>
          ) : (
            <>
              <article className="letter-sheet" aria-live="polite">
                <div className="letter-sheet__top">
                  <span className="letter-sheet__date">
                    {finalExperienceConfig.finalLetter.dateLabel}
                  </span>
                  <span className="letter-sheet__seal-mini" aria-hidden="true">
                    {finalExperienceConfig.finalLetter.sealInitial}
                  </span>
                </div>

                <p className="letter-sheet__salutation">
                  {finalExperienceConfig.finalLetter.salutation}
                </p>

                <div className="letter-sheet__body">
                  {paragraphs.map((text, idx) => (
                    <p
                      key={`final-p-${idx}`}
                      className={`letter-line ${visibleLines > idx ? 'letter-line--visible' : ''}`.trim()}
                    >
                      {text}
                    </p>
                  ))}
                </div>

                <div
                  className={`letter-sheet__closing ${visibleLines > paragraphs.length ? 'letter-sheet__closing--visible' : ''}`.trim()}
                >
                  <span className="letter-sheet__closing-line">
                    {finalExperienceConfig.finalLetter.closingLine}
                  </span>
                  <span className="letter-sheet__signature">
                    {finalExperienceConfig.finalLetter.signature}
                  </span>
                  <span className="eyebrow">
                    {finalExperienceConfig.finalLetter.senderLabel}
                  </span>
                </div>
              </article>

              <div className="letter-actions">
                {!allRevealed && (
                  <AtelierButton
                    variant="secondary"
                    onClick={() => setVisibleLines(paragraphs.length + 1)}
                  >
                    {finalExperienceConfig.finalLetter.revealAllLabel}
                  </AtelierButton>
                )}
                <AtelierButton
                  variant="ghost"
                  onClick={() => setVisibleLines(0)}
                >
                  {finalExperienceConfig.finalLetter.rereadLabel}
                </AtelierButton>
                <AtelierButton
                  variant="ghost"
                  onClick={() => {
                    setStage('sealed');
                    setVisibleLines(0);
                  }}
                >
                  {finalExperienceConfig.finalLetter.foldLabel}
                </AtelierButton>
                <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                  {finalExperienceConfig.finalLetter.continueLabel}
                </AtelierButton>
              </div>
            </>
          )}
        </div>

        <ChapterNavFooter
          prevLabel="Complete Gift Collection"
          nextLabel="The Grand Finale"
        />
      </div>
    </section>
  );
}
