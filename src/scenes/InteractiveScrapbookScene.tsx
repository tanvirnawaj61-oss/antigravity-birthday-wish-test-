import { useCallback, useEffect, useRef, useState } from 'react';
import { memories } from '../data/memories';
import {
  scrapbookConfig,
  type ScrapbookPageData,
} from '../data/scrapbook';
import { useExperience } from '../app/ExperienceContext';
import { MemoryMedia } from '../components/MemoryMedia';
import { BotanicalAccent } from '../components/BotanicalAccent';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

function ScrapbookPageContent({ page }: { page: ScrapbookPageData }) {
  const linkedMemory = page.memoryId
    ? memories.find((m) => m.id === page.memoryId)
    : undefined;

  const imgSrc = page.imagePath ?? linkedMemory?.imagePath ?? null;
  const filename = page.suggestedFilename ?? linkedMemory?.suggestedFilename;
  const orientation = linkedMemory?.orientation ?? 'portrait';
  const slotNum = linkedMemory?.order;

  return (
    <>
      <div className="scrapbook-page__header">
        <span className="scrapbook-page__folio">
          {page.folioLabel} · {page.dateLabel}
        </span>
        <span className="scrapbook-page__stamp">{page.stampLabel}</span>
      </div>

      <div
        className="scrapbook-photo-mount"
        style={{ transform: `rotate(${page.tiltDeg}deg)` }}
      >
        <span
          className={`scrapbook-tape scrapbook-tape--${page.tapeTone}`}
          aria-hidden="true"
        />
        <MemoryMedia
          src={imgSrc}
          alt={linkedMemory?.alt ?? page.heading}
          orientation={orientation}
          slotNumber={slotNum}
          suggestedFilename={filename}
        />
      </div>

      <div className="scrapbook-page__body">
        <h2 className="scrapbook-page__title">{page.heading}</h2>
        <p className="scrapbook-page__note">{page.handwrittenNote}</p>
        {page.footnote && (
          <span className="scrapbook-page__footnote">{page.footnote}</span>
        )}
      </div>

      <BotanicalAccent
        variant={page.flower}
        className="scrapbook-flower-deco"
      />
    </>
  );
}

export function InteractiveScrapbookScene() {
  const { prefersReducedMotion } = useExperience();
  const { spreads } = scrapbookConfig;

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  );
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [turnAnim, setTurnAnim] = useState<{
    direction: 'next' | 'prev';
    frontPage: ScrapbookPageData;
    backPage: ScrapbookPageData;
  } | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const turningRef = useRef(false);

  const allPages = spreads.flatMap((spread) => [spread.left, spread.right]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const turnNext = useCallback(() => {
    if (turningRef.current) {
      return;
    }

    if (isMobile) {
      if (mobilePageIndex >= allPages.length - 1) {
        return;
      }
      const nextIdx = mobilePageIndex + 1;
      if (prefersReducedMotion) {
        setMobilePageIndex(nextIdx);
        return;
      }
      turningRef.current = true;
      setTurnAnim({
        direction: 'next',
        frontPage: allPages[mobilePageIndex],
        backPage: allPages[nextIdx],
      });
      setMobilePageIndex(nextIdx);
      window.setTimeout(() => {
        setTurnAnim(null);
        turningRef.current = false;
      }, 620);
      return;
    }

    if (spreadIndex >= spreads.length - 1) {
      return;
    }
    const nextIdx = spreadIndex + 1;
    if (prefersReducedMotion) {
      setSpreadIndex(nextIdx);
      return;
    }
    turningRef.current = true;
    setTurnAnim({
      direction: 'next',
      frontPage: spreads[spreadIndex].right,
      backPage: spreads[nextIdx].left,
    });
    window.setTimeout(() => {
      setSpreadIndex(nextIdx);
    }, 360);
    window.setTimeout(() => {
      setTurnAnim(null);
      turningRef.current = false;
    }, 760);
  }, [isMobile, mobilePageIndex, spreadIndex, allPages, spreads, prefersReducedMotion]);

  const turnPrev = useCallback(() => {
    if (turningRef.current) {
      return;
    }

    if (isMobile) {
      if (mobilePageIndex <= 0) {
        return;
      }
      const prevIdx = mobilePageIndex - 1;
      if (prefersReducedMotion) {
        setMobilePageIndex(prevIdx);
        return;
      }
      turningRef.current = true;
      setTurnAnim({
        direction: 'prev',
        frontPage: allPages[prevIdx],
        backPage: allPages[mobilePageIndex],
      });
      setMobilePageIndex(prevIdx);
      window.setTimeout(() => {
        setTurnAnim(null);
        turningRef.current = false;
      }, 620);
      return;
    }

    if (spreadIndex <= 0) {
      return;
    }
    const prevIdx = spreadIndex - 1;
    if (prefersReducedMotion) {
      setSpreadIndex(prevIdx);
      return;
    }
    turningRef.current = true;
    setTurnAnim({
      direction: 'prev',
      frontPage: spreads[spreadIndex].left,
      backPage: spreads[prevIdx].right,
    });
    window.setTimeout(() => {
      setSpreadIndex(prevIdx);
    }, 360);
    window.setTimeout(() => {
      setTurnAnim(null);
      turningRef.current = false;
    }, 760);
  }, [isMobile, mobilePageIndex, spreadIndex, allPages, spreads, prefersReducedMotion]);

  const canGoPrev = isMobile ? mobilePageIndex > 0 : spreadIndex > 0;
  const canGoNext = isMobile
    ? mobilePageIndex < allPages.length - 1
    : spreadIndex < spreads.length - 1;

  const activeSpread = spreads[spreadIndex];

  return (
    <section
      className="chapter-view"
      aria-labelledby="scrapbook-title"
    >
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">Chapter VI · Interactive 3D Scrapbook</span>
          <h1 id="scrapbook-title" className="editorial-heading">
            {scrapbookConfig.coverTitle}
          </h1>
          <p className="chapter-header__lead">
            Turn the paper leaves using the controls below, tapping a page edge,
            or swiping horizontally on mobile. Edit spreads inside{' '}
            <code>src/data/scrapbook.ts</code>.
          </p>
        </header>

        <div className="scrapbook-shell">
          <div
            className="scrapbook-book"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) {
                return;
              }
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (delta < -46) {
                turnNext();
              } else if (delta > 46) {
                turnPrev();
              }
            }}
          >
            <div className="scrapbook-spread">
              {isMobile ? (
                <article
                  className="scrapbook-page"
                  onClick={canGoNext ? turnNext : turnPrev}
                >
                  <ScrapbookPageContent page={allPages[mobilePageIndex]} />
                </article>
              ) : (
                <>
                  <article
                    className="scrapbook-page scrapbook-page--left"
                    onClick={canGoPrev ? turnPrev : undefined}
                    style={{ cursor: canGoPrev ? 'pointer' : 'default' }}
                  >
                    <ScrapbookPageContent page={activeSpread.left} />
                  </article>

                  <article
                    className="scrapbook-page scrapbook-page--right"
                    onClick={canGoNext ? turnNext : undefined}
                    style={{ cursor: canGoNext ? 'pointer' : 'default' }}
                  >
                    <ScrapbookPageContent page={activeSpread.right} />
                  </article>
                </>
              )}

              {/* Realistic 3D turning sheet overlay */}
              {turnAnim && (
                <div
                  className={`scrapbook-turn-leaf scrapbook-turn-leaf--${turnAnim.direction}`}
                  aria-hidden="true"
                >
                  <div className="scrapbook-turn-face">
                    <ScrapbookPageContent page={turnAnim.frontPage} />
                  </div>
                  <div className="scrapbook-turn-face scrapbook-turn-face--back">
                    <ScrapbookPageContent page={turnAnim.backPage} />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="scrapbook-controls">
            <AtelierButton
              variant="secondary"
              onClick={turnPrev}
              disabled={!canGoPrev}
              aria-label="Turn to previous scrapbook page"
            >
              ← Previous Page
            </AtelierButton>

            <span className="scrapbook-progress">
              {isMobile
                ? `Page ${mobilePageIndex + 1} of ${allPages.length}`
                : `Spread ${spreadIndex + 1} of ${spreads.length} · ${activeSpread.title}`}
            </span>

            <AtelierButton
              variant="primary"
              onClick={turnNext}
              disabled={!canGoNext}
              aria-label="Turn to next scrapbook page"
            >
              Next Page →
            </AtelierButton>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Photo Morph & Flip"
          nextLabel="Love Letter Experience"
        />
      </div>
    </section>
  );
}
