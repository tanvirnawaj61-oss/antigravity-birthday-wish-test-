import { useExperience } from '../app/ExperienceContext';

export function ChapterProgress() {
  const { chapters, currentChapter, visitedChapterIds, goToChapter } =
    useExperience();

  const implementedChapters = chapters.filter((chapter) => chapter.implemented);

  return (
    <nav className="chapter-progress" aria-label="Experience progress">
      <span className="chapter-progress__label">
        {currentChapter.label}
      </span>
      <span className="chapter-progress__track">
        {implementedChapters.map((chapter) => {
          const isActive = chapter.id === currentChapter.id;
          const isVisited = visitedChapterIds.includes(chapter.id);

          return (
            <button
              key={chapter.id}
              type="button"
              className={[
                'chapter-progress__dot',
                isActive ? 'chapter-progress__dot--active' : '',
                !isActive && isVisited ? 'chapter-progress__dot--ready' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={`Go to ${chapter.label}: ${chapter.shortTitle}`}
              aria-current={isActive ? 'step' : undefined}
              title={`${chapter.label} · ${chapter.shortTitle}`}
              onClick={() => goToChapter(chapter.id)}
            />
          );
        })}
      </span>
    </nav>
  );
}
