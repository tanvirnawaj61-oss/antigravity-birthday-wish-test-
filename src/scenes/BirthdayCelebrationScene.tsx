import { Suspense, lazy, useEffect, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazyCakeCanvas = lazy(() => import('../three/BirthdayCakeCanvas'));

export function BirthdayCelebrationScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [wishTriggered, setWishTriggered] = useState(false);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
    }
  }, []);

  const litCount = litCandles.filter(Boolean).length;

  const toggleCandle = (index: number) => {
    setLitCandles((prev) => prev.map((v, i) => (i === index ? !v : v)));
    setWishTriggered(false);
  };

  const handleLightAll = () => {
    setLitCandles([true, true, true, true, true]);
    setWishTriggered(false);
  };

  const handleMakeWish = () => {
    setLitCandles([false, false, false, false, false]);
    setWishTriggered(true);
  };

  return (
    <section className="chapter-view" aria-labelledby="celebration-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.celebration.eyebrow}</span>
          <h1 id="celebration-title" className="editorial-heading">
            {dreamWorldConfig.celebration.birthdayHeading}
          </h1>
          {dreamWorldConfig.celebration.optionalDateLine && (
            <span className="eyebrow">
              {dreamWorldConfig.celebration.optionalDateLine}
            </span>
          )}
          <p className="chapter-header__lead">
            {dreamWorldConfig.celebration.subtitle}
          </p>
        </header>

        <div
          className={`dream-stage dream-stage--candle ${litCount > 0 && !wishTriggered ? 'dream-stage--dimmed' : ''}`.trim()}
        >
          <div className="dream-hud-top">
            <span className="dream-pill">
              {litCount > 0
                ? `${litCount} of 5 Candles Lit`
                : wishTriggered
                  ? 'Wish Released'
                  : 'All Candles Extinguished'}
            </span>
            <button type="button" className="dream-chip" onClick={handleLightAll}>
              Relight Candles
            </button>
          </div>

          {webglReady ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Lighting the Pavilion…</span>
                </div>
              }
            >
              <LazyCakeCanvas
                litCandles={litCandles}
                wishTriggered={wishTriggered}
                reducedMotion={prefersReducedMotion}
                onToggleCandle={toggleCandle}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          ) : (
            <div className="dream-fallback">
              <span className="eyebrow">Birthday Celebration · Quiet View</span>
              <div className="dream-action-row">
                {litCandles.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`dream-chip ${isLit ? 'dream-chip--active' : ''}`.trim()}
                    onClick={() => toggleCandle(idx)}
                  >
                    Candle {idx + 1}: {isLit ? 'Lit' : 'Off'}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="dream-hud-bottom">
            <span className="dream-pill dream-pill--accent">
              {dreamWorldConfig.celebration.wishPrompt}
            </span>

            <div className="dream-action-row">
              {litCount > 0 ? (
                <AtelierButton
                  variant="primary"
                  trailingHeart
                  onClick={handleMakeWish}
                >
                  Make a Wish & Blow Out
                </AtelierButton>
              ) : (
                <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                  {dreamWorldConfig.celebration.continueLabel}
                </AtelierButton>
              )}
            </div>
          </div>
        </div>

        {wishTriggered && (
          <div className="editorial-card dream-reveal-card">
            <span className="eyebrow">{dreamWorldConfig.celebration.afterWishTitle}</span>
            <p className="hand-note">{dreamWorldConfig.celebration.afterWishMessage}</p>
            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {dreamWorldConfig.celebration.continueLabel}
            </AtelierButton>
          </div>
        )}

        <ChapterNavFooter
          prevLabel="Sakura Dream Garden"
          nextLabel="Birthday Wish & Voice"
        />
      </div>
    </section>
  );
}
