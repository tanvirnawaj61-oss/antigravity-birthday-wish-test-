import { Suspense, lazy, useEffect, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazyCupidCanvas = lazy(() => import('../three/CupidDreamCanvas'));

export function CupidsDreamScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [aimAngle, setAimAngle] = useState(0.14);
  const [drawPower, setDrawPower] = useState(0.55);
  const [fired, setFired] = useState(false);
  const [hit, setHit] = useState(false);
  const [missed, setMissed] = useState(false);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
    }
  }, []);

  const handleReset = () => {
    setFired(false);
    setHit(false);
    setMissed(false);
    setDrawPower(0.55);
  };

  const handleRelease = () => {
    setMissed(false);
    setHit(false);
    setFired(true);
  };

  return (
    <section className="chapter-view" aria-labelledby="cupid-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.cupid.eyebrow}</span>
          <h1 id="cupid-title" className="editorial-heading">
            {dreamWorldConfig.cupid.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.cupid.subtitle}
          </p>
        </header>

        <div className="dream-stage">
          <div className="dream-hud-top">
            <span className="dream-pill">
              {hit
                ? 'Target Illuminated'
                : fired
                  ? 'Arrow in Flight…'
                  : 'Adjust Aim & Release'}
            </span>
            <button
              type="button"
              className="dream-chip"
              onClick={handleReset}
            >
              Restart
            </button>
          </div>

          {webglReady ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Awakening Cupid’s Sanctuary…</span>
                </div>
              }
            >
              <LazyCupidCanvas
                aimAngle={aimAngle}
                drawPower={drawPower}
                fired={fired}
                hit={hit}
                reducedMotion={prefersReducedMotion}
                onHit={() => setHit(true)}
                onMiss={() => {
                  setMissed(true);
                  setFired(false);
                }}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          ) : (
            <div className="dream-fallback">
              <span className="eyebrow">Cupid’s Sanctuary · Quiet Mode</span>
              <p className="editorial-subtitle">
                WebGL is unavailable on this device — use the bow control below
                to unlock the garden path.
              </p>
              <AtelierButton
                variant="primary"
                trailingHeart
                onClick={() => {
                  setFired(true);
                  setHit(true);
                }}
              >
                Send Arrow of Light
              </AtelierButton>
            </div>
          )}

          <div className="dream-hud-bottom">
            <div className="dream-controls-grid">
              <label className="dream-slider-wrap">
                <span>Aim</span>
                <input
                  type="range"
                  className="dream-range"
                  min={-0.18}
                  max={0.48}
                  step={0.01}
                  value={aimAngle}
                  disabled={fired && !hit}
                  onChange={(e) => setAimAngle(Number(e.target.value))}
                  aria-label="Aim bow angle"
                />
              </label>

              <label className="dream-slider-wrap">
                <span>Draw</span>
                <input
                  type="range"
                  className="dream-range"
                  min={0.25}
                  max={1}
                  step={0.05}
                  value={drawPower}
                  disabled={fired && !hit}
                  onChange={(e) => setDrawPower(Number(e.target.value))}
                  aria-label="Bow draw strength"
                />
              </label>
            </div>

            <div className="dream-action-row">
              {!hit ? (
                <AtelierButton
                  variant="primary"
                  trailingHeart
                  onClick={handleRelease}
                  disabled={fired}
                >
                  Release Arrow
                </AtelierButton>
              ) : (
                <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                  {dreamWorldConfig.cupid.continueLabel}
                </AtelierButton>
              )}
              {missed && (
                <span className="dream-pill dream-pill--accent">
                  Almost — aim a touch higher!
                </span>
              )}
            </div>
          </div>
        </div>

        {hit && (
          <div className="editorial-card dream-reveal-card">
            <span className="eyebrow">{dreamWorldConfig.cupid.revealTitle}</span>
            <p className="hand-note">{dreamWorldConfig.cupid.revealMessage}</p>
            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {dreamWorldConfig.cupid.continueLabel}
            </AtelierButton>
          </div>
        )}

        <ChapterNavFooter
          prevLabel="Love Letter Experience"
          nextLabel="Sakura Dream Garden"
        />
      </div>
    </section>
  );
}
