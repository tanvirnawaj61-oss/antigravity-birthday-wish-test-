import { Suspense, lazy, useEffect, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import type { SakuraInteractable } from '../three/SakuraGardenCanvas';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazySakuraCanvas = lazy(() => import('../three/SakuraGardenCanvas'));

export function SakuraGardenScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [lanternLit, setLanternLit] = useState(false);
  const [flowerBloomed, setFlowerBloomed] = useState(false);
  const [petalShowerTick, setPetalShowerTick] = useState(0);
  const [rippleTick, setRippleTick] = useState(0);
  const [lastNote, setLastNote] = useState<string | null>(null);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
    }
  }, []);

  const handleInteract = (element: SakuraInteractable) => {
    if (element === 'lantern') {
      setLanternLit((prev) => !prev);
      setLastNote(dreamWorldConfig.sakura.discoveries.lantern);
    } else if (element === 'flower') {
      setFlowerBloomed((prev) => !prev);
      setLastNote(dreamWorldConfig.sakura.discoveries.flower);
    } else if (element === 'tree') {
      setPetalShowerTick((t) => t + 1);
      setLastNote(dreamWorldConfig.sakura.discoveries.tree);
    } else {
      setRippleTick((t) => t + 1);
      setLastNote(dreamWorldConfig.sakura.discoveries.pond);
    }
  };

  return (
    <section className="chapter-view" aria-labelledby="sakura-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.sakura.eyebrow}</span>
          <h1 id="sakura-title" className="editorial-heading">
            {dreamWorldConfig.sakura.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.sakura.subtitle}
          </p>
        </header>

        <div className="dream-stage dream-stage--twilight">
          <div className="dream-hud-top">
            <span className="dream-pill">
              Drag to glance · Tap garden objects
            </span>
            {lastNote && (
              <span className="dream-pill dream-pill--accent">{lastNote}</span>
            )}
          </div>

          {webglReady ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Entering Sakura Twilight…</span>
                </div>
              }
            >
              <LazySakuraCanvas
                lanternLit={lanternLit}
                flowerBloomed={flowerBloomed}
                petalShowerTick={petalShowerTick}
                rippleTick={rippleTick}
                reducedMotion={prefersReducedMotion}
                onInteract={handleInteract}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          ) : (
            <div className="dream-fallback">
              <span className="eyebrow">Sakura Dream Garden · Quiet View</span>
              <p className="editorial-subtitle">
                Explore each blossom interaction using the garden buttons below.
              </p>
            </div>
          )}

          <div className="dream-hud-bottom">
            <div className="dream-action-row">
              <button
                type="button"
                className={`dream-chip ${lanternLit ? 'dream-chip--active' : ''}`.trim()}
                onClick={() => handleInteract('lantern')}
              >
                {lanternLit ? 'Lantern Lit' : 'Light Lantern'}
              </button>
              <button
                type="button"
                className={`dream-chip ${flowerBloomed ? 'dream-chip--active' : ''}`.trim()}
                onClick={() => handleInteract('flower')}
              >
                {flowerBloomed ? 'Bloom Open' : 'Bloom Flower'}
              </button>
              <button
                type="button"
                className="dream-chip"
                onClick={() => handleInteract('tree')}
              >
                Petal Shower
              </button>
              <button
                type="button"
                className="dream-chip"
                onClick={() => handleInteract('pond')}
              >
                Pond Ripple
              </button>
            </div>

            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {dreamWorldConfig.sakura.continueLabel}
            </AtelierButton>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Cupid's Dream"
          nextLabel="Birthday Celebration"
        />
      </div>
    </section>
  );
}
