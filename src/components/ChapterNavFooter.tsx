import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from './AtelierButton';

interface ChapterNavFooterProps {
  prevLabel?: string;
  nextLabel?: string;
  hideNext?: boolean;
}

/**
 * Shared editorial footer bar delegating navigation directly to ExperienceContext.
 * Keeps a single coherent navigation system across all chapters.
 */
export function ChapterNavFooter({
  prevLabel,
  nextLabel,
  hideNext = false,
}: ChapterNavFooterProps) {
  const { previousChapter, nextChapter, goPrevious, goNext } = useExperience();

  return (
    <div className="chapter-nav-footer">
      <div>
        {previousChapter && (
          <AtelierButton variant="ghost" onClick={goPrevious}>
            ← {prevLabel ?? previousChapter.shortTitle}
          </AtelierButton>
        )}
      </div>

      <div>
        {!hideNext && nextChapter && (
          <AtelierButton variant="secondary" onClick={goNext}>
            {nextLabel ?? nextChapter.shortTitle} →
          </AtelierButton>
        )}
      </div>
    </div>
  );
}
