import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { EditorialCard } from '../components/EditorialCard';

/**
 * Clean transition placeholder shown only when navigating to a chapter whose
 * assigned development phase has not been implemented yet.
 * Replaced automatically as each future phase ships its real scene.
 */
export function UpcomingChapterNotice() {
  const { currentChapter, chapters, goPrevious, goToChapter } = useExperience();

  const nextUpcoming = chapters
    .filter((chapter) => !chapter.implemented)
    .slice(0, 4);

  return (
    <section
      className="upcoming-scene"
      aria-labelledby="upcoming-chapter-title"
    >
      <EditorialCard className="upcoming-scene__card">
        <span className="upcoming-scene__meta">
          Phase {String(currentChapter.phase).padStart(2, '0')} · Coming Next
        </span>

        <div>
          <h1 id="upcoming-chapter-title" className="editorial-heading">
            {currentChapter.shortTitle}
          </h1>
          <p className="editorial-subtitle" style={{ marginTop: '0.4rem' }}>
            {currentChapter.label} of The Roseglass Atelier
          </p>
        </div>

        <p className="body-lead" style={{ maxWidth: '42ch' }}>
          {currentChapter.description} This chapter is registered in the
          experience controller and ready to be crafted in its dedicated build
          phase.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <AtelierButton variant="primary" onClick={goPrevious}>
            Return to Opening Cover
          </AtelierButton>
          <AtelierButton
            variant="ghost"
            onClick={() => goToChapter('opening-cover')}
          >
            Atelier Home
          </AtelierButton>
        </div>

        <div className="upcoming-scene__roadmap" aria-label="Upcoming chapters">
          {nextUpcoming.map((chapter) => (
            <div key={chapter.id} className="upcoming-scene__pill">
              <span className="upcoming-scene__pill-num">
                Phase {String(chapter.phase).padStart(2, '0')}
              </span>
              <span className="upcoming-scene__pill-title">
                {chapter.shortTitle}
              </span>
            </div>
          ))}
        </div>
      </EditorialCard>
    </section>
  );
}
