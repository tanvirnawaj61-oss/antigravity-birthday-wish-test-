import type { ReactNode } from 'react';
import { useExperience } from '../app/ExperienceContext';
import { INITIAL_CHAPTER_ID } from '../app/chapterRegistry';
import { siteConfig } from '../data/siteConfig';
import { AmbientBackdrop } from './AmbientBackdrop';
import { AudioToggle } from './AudioToggle';
import { ChapterProgress } from './ChapterProgress';

interface AtelierShellProps {
  children: ReactNode;
}

export function AtelierShell({ children }: AtelierShellProps) {
  const { currentChapter, isTransitioning, goToChapter } = useExperience();

  return (
    <>
      <AmbientBackdrop />

      <div className="atelier-shell">
        <header className="atelier-header">
          <button
            type="button"
            className="atelier-wordmark"
            onClick={() => goToChapter(INITIAL_CHAPTER_ID)}
            aria-label={`Return to ${siteConfig.brandName} opening cover`}
          >
            <span className="atelier-wordmark__dot" aria-hidden="true" />
            <span>{siteConfig.brandName}</span>
          </button>

          <div className="atelier-header__controls">
            <AudioToggle />
          </div>
        </header>

        <main
          className={`atelier-main ${isTransitioning ? 'atelier-main--exiting' : ''}`.trim()}
          data-chapter={currentChapter.id}
        >
          {children}
        </main>

        <ChapterProgress />
      </div>
    </>
  );
}
