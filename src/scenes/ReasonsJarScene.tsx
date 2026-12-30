import { useRef, useState } from 'react';
import { reasonNotes } from '../data/reasons';
import { siteConfig } from '../data/siteConfig';
import { useExperience } from '../app/ExperienceContext';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

export function ReasonsJarScene() {
  const { goNext } = useExperience();
  const [lidOpen, setLidOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const soundRef = useRef<HTMLAudioElement | null>(null);

  const playPaperSound = () => {
    const path = siteConfig.audio.paperSoundPath;
    if (!path) {
      return;
    }
    try {
      if (!soundRef.current) {
        soundRef.current = new Audio(path);
        soundRef.current.volume = 0.35;
      }
      soundRef.current.currentTime = 0;
      void soundRef.current.play().catch(() => {});
    } catch {
      // Optional sound never blocks interaction
    }
  };

  const revealIndex = (idx: number) => {
    setLidOpen(true);
    setCurrentIndex(idx);
    setAnimKey((k) => k + 1);
    playPaperSound();
  };

  const handleOpenOrNext = () => {
    if (reasonNotes.length === 0) {
      return;
    }
    if (currentIndex === null) {
      revealIndex(0);
    } else {
      revealIndex((currentIndex + 1) % reasonNotes.length);
    }
  };

  const handlePrev = () => {
    if (reasonNotes.length === 0 || currentIndex === null) {
      return;
    }
    revealIndex((currentIndex - 1 + reasonNotes.length) % reasonNotes.length);
  };

  const activeNote =
    currentIndex !== null ? reasonNotes[currentIndex] ?? null : null;

  return (
    <section className="chapter-view" aria-labelledby="reasons-jar-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">Chapter XIV · Jar of a Thousand Reasons</span>
          <h1 id="reasons-jar-title" className="editorial-heading">
            Little Folded Notes
          </h1>
          <p className="chapter-header__lead">
            Lift the rose-gold lid to draw a tiny note from the glass jar. All
            messages are editable inside <code>src/data/reasons.ts</code>.
          </p>
        </header>

        <div className="jar-layout">
          <div className="jar-visual">
            <button
              type="button"
              className={`jar-lid ${lidOpen ? 'jar-lid--open' : ''}`.trim()}
              onClick={handleOpenOrNext}
              aria-label={lidOpen ? 'Draw another note from the jar' : 'Open jar lid'}
            />
            <div className="jar-body" onClick={handleOpenOrNext} role="button" tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenOrNext();
                }
              }}
              aria-label="Tap jar to draw a folded note"
            >
              <div className="jar-ribbon" aria-hidden="true" />
              <div className="jar-notes-pile" aria-hidden="true">
                {reasonNotes.map((note, idx) => (
                  <span
                    key={note.id}
                    className={`jar-mini-note jar-mini-note--${note.tone}`}
                    style={{
                      transform: `rotate(${((idx * 17) % 24) - 12}deg) ${currentIndex === idx ? 'translateY(-14px)' : ''}`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="jar-pedestal" aria-hidden="true" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {reasonNotes.length === 0 ? (
              <div className="reason-paper-card reason-paper-card--pearl">
                <span className="eyebrow">Ready for Your Notes</span>
                <p className="hand-note">
                  Add your personal reasons inside src/data/reasons.ts to fill the jar.
                </p>
              </div>
            ) : activeNote ? (
              <article
                key={animKey}
                className={`reason-paper-card reason-paper-card--${activeNote.tone}`}
                aria-live="polite"
              >
                <span className="eyebrow">
                  Note {activeNote.order} of {reasonNotes.length}
                  {activeNote.category ? ` · ${activeNote.category}` : ''}
                </span>
                <p className="hand-note" style={{ fontSize: 'clamp(1.42rem, 1.25rem + 0.6vw, 1.8rem)', color: 'var(--color-soft-ink)' }}>
                  {activeNote.message}
                </p>
                <div className="dream-action-row">
                  <AtelierButton variant="secondary" onClick={handlePrev}>
                    ← Previous Note
                  </AtelierButton>
                  <AtelierButton variant="primary" trailingHeart onClick={handleOpenOrNext}>
                    Draw Another Note
                  </AtelierButton>
                </div>
              </article>
            ) : (
              <div className="reason-paper-card reason-paper-card--blush">
                <span className="eyebrow">
                  {reasonNotes.length} Editable Notes Waiting
                </span>
                <p className="editorial-subtitle">
                  Tap the rose-gold lid or button below to unfold your first reason.
                </p>
                <AtelierButton variant="primary" trailingHeart onClick={handleOpenOrNext}>
                  Open Jar & Read Note
                </AtelierButton>
              </div>
            )}

            <div className="dream-action-row">
              {lidOpen && (
                <AtelierButton
                  variant="ghost"
                  onClick={() => {
                    setLidOpen(false);
                    setCurrentIndex(null);
                  }}
                >
                  Close Jar Lid
                </AtelierButton>
              )}
              <AtelierButton variant="secondary" onClick={goNext}>
                Enter Secret Artist Atelier →
              </AtelierButton>
            </div>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="The Love Meter"
          nextLabel="Secret Artist Atelier"
        />
      </div>
    </section>
  );
}
