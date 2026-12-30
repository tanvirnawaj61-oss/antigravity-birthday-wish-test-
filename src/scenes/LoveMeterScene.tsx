import { useMemo, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

export function LoveMeterScene() {
  const { goNext } = useExperience();
  const [activated, setActivated] = useState(false);
  const [level, setLevel] = useState(64);

  const activeTier = useMemo(() => {
    return (
      dreamWorldConfig.loveMeter.tiers.find(
        (t) => level >= t.min && level <= t.max,
      ) ?? dreamWorldConfig.loveMeter.tiers[0]
    );
  }, [level]);

  const fillY = 100 - level;
  const readoutColor = level >= 58 ? '#FFFDFB' : '#4D2C36';

  return (
    <section className="chapter-view" aria-labelledby="love-meter-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.loveMeter.eyebrow}</span>
          <h1 id="love-meter-title" className="editorial-heading">
            {dreamWorldConfig.loveMeter.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.loveMeter.subtitle}
          </p>
        </header>

        <div className="love-meter-wrap">
          <div className="love-meter-artifact">
            <div className="love-meter-ring" aria-hidden="true" />
            <svg
              viewBox="0 0 120 112"
              className="love-meter-heart-svg"
              role="img"
              aria-label={`Symbolic love meter at ${level}% — ${activeTier.label}`}
              style={{
                transform: `scale(${activated ? 1 + (level / 100) * 0.08 : 0.96})`,
                filter: `drop-shadow(0 16px ${16 + level * 0.25}px rgba(140, 47, 75, ${0.14 + level * 0.0028}))`,
              }}
            >
              <defs>
                <clipPath id="roseglassHeartClip">
                  <path d="M60 100 C20 74, 8 52, 8 34 C8 16, 22 6, 36 6 C46 6, 54 12, 60 22 C66 12, 74 6, 84 6 C98 6, 112 16, 112 34 C112 52, 100 74, 60 100 Z" />
                </clipPath>
                <linearGradient id="heartFillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0AD9A" />
                  <stop offset="48%" stopColor="#B76E79" />
                  <stop offset="100%" stopColor="#8C2F4B" />
                </linearGradient>
              </defs>

              <path
                d="M60 100 C20 74, 8 52, 8 34 C8 16, 22 6, 36 6 C46 6, 54 12, 60 22 C66 12, 74 6, 84 6 C98 6, 112 16, 112 34 C112 52, 100 74, 60 100 Z"
                fill="#FFFDFB"
                stroke="#B76E79"
                strokeWidth="2"
              />

              <rect
                x="0"
                y={activated ? fillY : 86}
                width="120"
                height="112"
                fill="url(#heartFillGrad)"
                clipPath="url(#roseglassHeartClip)"
                style={{ transition: 'y 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
            </svg>

            <div className="love-meter-readout">
              <span
                className="love-meter-value"
                style={{ color: activated ? readoutColor : '#8C2F4B' }}
              >
                {activated ? `${level}%` : '—'}
              </span>
              <span
                className="love-meter-tier"
                style={{ color: activated ? readoutColor : '#B76E79' }}
              >
                {activated ? activeTier.label : 'Tap Activate'}
              </span>
            </div>
          </div>

          {!activated ? (
            <AtelierButton
              variant="primary"
              trailingHeart
              onClick={() => setActivated(true)}
            >
              Activate Roseglass Meter
            </AtelierButton>
          ) : (
            <div className="editorial-card dream-reveal-card">
              <label
                htmlFor="love-meter-slider"
                className="dream-slider-wrap"
                style={{ width: '100%', maxWidth: 420 }}
              >
                <span>Glow</span>
                <input
                  id="love-meter-slider"
                  type="range"
                  className="dream-range"
                  min={0}
                  max={100}
                  step={1}
                  value={level}
                  onChange={(e) => setLevel(Number(e.target.value))}
                  aria-label="Adjust symbolic love meter intensity"
                />
              </label>

              <p className="hand-note" style={{ fontSize: '1.52rem' }}>
                {activeTier.message}
              </p>

              <span className="eyebrow">
                {dreamWorldConfig.loveMeter.disclaimer}
              </span>

              <div className="dream-action-row">
                <AtelierButton
                  variant="ghost"
                  onClick={() => {
                    setActivated(false);
                    setLevel(64);
                  }}
                >
                  Reset Meter
                </AtelierButton>
                <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                  {dreamWorldConfig.loveMeter.continueLabel}
                </AtelierButton>
              </div>
            </div>
          )}
        </div>

        <ChapterNavFooter
          prevLabel="Enchanted Music Box"
          nextLabel="Jar of Reasons"
        />
      </div>
    </section>
  );
}
