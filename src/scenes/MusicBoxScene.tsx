import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { siteConfig } from '../data/siteConfig';
import { useExperience } from '../app/ExperienceContext';
import { isWebGLAvailable } from '../three/webglSupport';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

const LazyMusicBoxCanvas = lazy(() => import('../three/MusicBoxCanvas'));

export function MusicBoxScene() {
  const { prefersReducedMotion, goNext } = useExperience();
  const [webglReady, setWebglReady] = useState(true);
  const [wound, setWound] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const musicPath = siteConfig.audio.musicBoxAudioPath;

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    if (!musicPath) {
      return;
    }
    const audio = new Audio(musicPath);
    audio.loop = true;
    audio.volume = 0.45;
    audio.muted = muted;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [musicPath]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const handleWindAndOpen = () => {
    setWound(true);
    window.setTimeout(() => {
      setIsOpen(true);
    }, prefersReducedMotion ? 0 : 480);
  };

  const handleToggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      try {
        await audio.play();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
    }
  };

  return (
    <section className="chapter-view" aria-labelledby="music-box-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.musicBox.eyebrow}</span>
          <h1 id="music-box-title" className="editorial-heading">
            {dreamWorldConfig.musicBox.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.musicBox.subtitle}
          </p>
        </header>

        <div className="dream-stage">
          <div className="dream-hud-top">
            <span className="dream-pill">
              {isOpen ? 'Open & Turning' : wound ? 'Unlocking…' : 'Drag to Rotate · Tap to Open'}
            </span>
            <button
              type="button"
              className="dream-chip"
              onClick={() => {
                setIsOpen((prev) => !prev);
                setWound((prev) => !prev);
              }}
            >
              {isOpen ? 'Close Lid' : 'Open Lid'}
            </button>
          </div>

          {webglReady ? (
            <Suspense
              fallback={
                <div className="museum-loading">
                  <div className="museum-loading__ring" aria-hidden="true" />
                  <span className="eyebrow">Preparing Heirloom Music Box…</span>
                </div>
              }
            >
              <LazyMusicBoxCanvas
                wound={wound}
                isOpen={isOpen}
                reducedMotion={prefersReducedMotion}
                onToggleOpen={() => {
                  if (!isOpen) {
                    handleWindAndOpen();
                  } else {
                    setIsOpen(false);
                    setWound(false);
                  }
                }}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          ) : (
            <div className="dream-fallback">
              <span className="eyebrow">Enchanted Music Box · Quiet View</span>
              <p className="editorial-subtitle">
                {isOpen
                  ? 'The crystalline rose turns softly in golden light.'
                  : 'Tap Wind Key & Open below to unlock the keepsake.'}
              </p>
            </div>
          )}

          <div className="dream-hud-bottom">
            <div className="dream-action-row">
              {!isOpen ? (
                <AtelierButton
                  variant="primary"
                  trailingHeart
                  onClick={handleWindAndOpen}
                >
                  Wind Key & Open
                </AtelierButton>
              ) : (
                <>
                  {musicPath ? (
                    <>
                      <AtelierButton variant="secondary" onClick={handleToggleAudio}>
                        {audioPlaying ? 'Pause Melody' : 'Play Melody'}
                      </AtelierButton>
                      <button
                        type="button"
                        className={`dream-chip ${muted ? 'dream-chip--active' : ''}`.trim()}
                        onClick={() => setMuted((m) => !m)}
                      >
                        {muted ? 'Unmute' : 'Mute'}
                      </button>
                    </>
                  ) : (
                    <span className="dream-pill dream-pill--accent">
                      {dreamWorldConfig.musicBox.openCaption}
                    </span>
                  )}
                  <AtelierButton variant="primary" trailingHeart onClick={goNext}>
                    {dreamWorldConfig.musicBox.continueLabel}
                  </AtelierButton>
                </>
              )}
            </div>
          </div>
        </div>

        <p className="gallery-note">
          {dreamWorldConfig.musicBox.missingAudioNote}
        </p>

        <ChapterNavFooter
          prevLabel="Birthday Wish & Voice"
          nextLabel="The Love Meter"
        />
      </div>
    </section>
  );
}
