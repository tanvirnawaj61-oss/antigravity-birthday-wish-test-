import { finalExperienceConfig } from '../data/finalExperience';
import { getConfirmedGifts } from '../data/giftInventory';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const MOTES = [
  { left: '14%', top: '76%', delay: '0s' },
  { left: '26%', top: '62%', delay: '1.8s' },
  { left: '42%', top: '80%', delay: '3.2s' },
  { left: '58%', top: '68%', delay: '1.1s' },
  { left: '72%', top: '78%', delay: '2.5s' },
  { left: '84%', top: '60%', delay: '0.6s' },
];

export function GiftGatewayScene() {
  const { goNext, goToChapter } = useExperience();
  const confirmedCount = getConfirmedGifts().length;

  return (
    <section className="chapter-view" aria-labelledby="gift-gateway-title">
      <div className="chapter-view__inner">
        <div className="gateway-hall">
          <div className="gateway-arch" aria-hidden="true" />
          <div className="gateway-particles" aria-hidden="true">
            {MOTES.map((m, idx) => (
              <span
                key={idx}
                className="gateway-mote"
                style={{ left: m.left, top: m.top, animationDelay: m.delay }}
              />
            ))}
          </div>

          <span className="eyebrow" style={{ position: 'relative', zIndex: 2 }}>
            {finalExperienceConfig.gateway.eyebrow}
          </span>

          <h1 id="gift-gateway-title" className="gateway-title">
            {finalExperienceConfig.gateway.title}
          </h1>

          <div className="gateway-ribbon" aria-hidden="true" />

          <p className="editorial-subtitle" style={{ position: 'relative', zIndex: 2 }}>
            {finalExperienceConfig.gateway.subtitle}
          </p>

          <p
            className="body-lead"
            style={{ position: 'relative', zIndex: 2, maxWidth: '46ch' }}
          >
            {finalExperienceConfig.gateway.invitationLine}
          </p>

          <div
            className="dream-action-row"
            style={{ position: 'relative', zIndex: 2, marginTop: '0.5rem' }}
          >
            <AtelierButton variant="primary" trailingHeart onClick={goNext}>
              {finalExperienceConfig.gateway.ctaLabel}
            </AtelierButton>
            <AtelierButton
              variant="ghost"
              onClick={() => goToChapter('gift-collection')}
            >
              {finalExperienceConfig.gateway.skipLabel}
            </AtelierButton>
          </div>

          <span className="dream-pill" style={{ position: 'relative', zIndex: 2 }}>
            {confirmedCount > 0
              ? `${confirmedCount} Confirmed ${confirmedCount === 1 ? 'Gift' : 'Gifts'} Ready`
              : 'Private Setup Mode · 0 Confirmed Gifts'}
          </span>
        </div>

        <ChapterNavFooter
          prevLabel="Ultimate 3D Treasure Box"
          nextLabel="Individual Gift Reveal"
        />
      </div>
    </section>
  );
}
