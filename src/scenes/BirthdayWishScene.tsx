import { useEffect, useRef, useState } from 'react';
import { dreamWorldConfig } from '../data/dreamWorld';
import { siteConfig } from '../data/siteConfig';
import { AtelierButton } from '../components/AtelierButton';
import { ChapterNavFooter } from '../components/ChapterNavFooter';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function BirthdayWishScene() {
  const voicePath = siteConfig.audio.voiceMessagePath;
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [audioError, setAudioError] = useState(false);

  const [wishText, setWishText] = useState('');
  const [savedWish, setSavedWish] = useState<string | null>(null);

  useEffect(() => {
    if (!voicePath) {
      return;
    }

    const audio = new Audio(voicePath);
    audio.preload = 'metadata';
    audio.volume = volume;
    audioRef.current = audio;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setProgress(audio.currentTime || 0);
    const onEnded = () => setPlaying(false);
    const onError = () => {
      setAudioError(true);
      setPlaying(false);
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audioRef.current = null;
    };
  }, [voicePath]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || audioError) {
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setAudioError(true);
        setPlaying(false);
      }
    }
  };

  const handleReplay = async () => {
    const audio = audioRef.current;
    if (!audio || audioError) {
      return;
    }
    audio.currentTime = 0;
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setAudioError(true);
    }
  };

  const pct = duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <section className="chapter-view" aria-labelledby="birthday-wish-title">
      <div className="chapter-view__inner">
        <header className="chapter-header">
          <span className="eyebrow">{dreamWorldConfig.birthdayWish.eyebrow}</span>
          <h1 id="birthday-wish-title" className="editorial-heading">
            {dreamWorldConfig.birthdayWish.title}
          </h1>
          <p className="chapter-header__lead">
            {dreamWorldConfig.birthdayWish.subtitle}
          </p>
        </header>

        <div className="wish-grid">
          {/* Handwritten Birthday Message Stationery */}
          <article className="wish-stationery">
            <span className="eyebrow">Birthday Note</span>
            <p className="hand-note" style={{ fontSize: '1.65rem' }}>
              {dreamWorldConfig.birthdayWish.messageSalutation}
            </p>
            <p className="body-lead" style={{ fontFamily: 'var(--font-hand)', fontSize: '1.42rem', color: 'var(--color-soft-ink)' }}>
              {dreamWorldConfig.birthdayWish.messageBody}
            </p>
            <span className="signature-mark" style={{ alignSelf: 'flex-end' }}>
              {dreamWorldConfig.birthdayWish.messageSignature}
            </span>
          </article>

          {/* Optional Voice Player & Interactive Wish Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div className="voice-player">
              <span className="eyebrow">{dreamWorldConfig.birthdayWish.voiceTitle}</span>

              <div
                className={`voice-waveform ${playing ? 'voice-waveform--playing' : ''}`.trim()}
                aria-hidden="true"
              >
                {[0, 120, 240, 80, 320, 160, 40, 280, 140, 200, 60, 260].map((d, i) => (
                  <span
                    key={i}
                    className="voice-bar"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>

              {voicePath && !audioError ? (
                <>
                  <div className="voice-progress">
                    <div className="voice-progress__fill" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="voice-meta-row">
                    <span>{formatTime(progress)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div className="dream-action-row">
                    <AtelierButton variant="primary" onClick={handleTogglePlay}>
                      {playing ? 'Pause' : 'Play Voice Note'}
                    </AtelierButton>
                    <AtelierButton variant="secondary" onClick={handleReplay}>
                      Replay
                    </AtelierButton>
                  </div>
                  <label className="dream-slider-wrap" style={{ width: '100%' }}>
                    <span>Vol</span>
                    <input
                      type="range"
                      className="dream-range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      aria-label="Voice message volume"
                    />
                  </label>
                </>
              ) : (
                <p className="body-lead" style={{ fontSize: 'var(--text-sm)' }}>
                  {audioError
                    ? 'The configured voice file could not be loaded. Check the path inside src/data/siteConfig.ts.'
                    : dreamWorldConfig.birthdayWish.voiceMissingNote}
                </p>
              )}
            </div>

            <div className="editorial-card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <label htmlFor="visitor-wish-input" className="eyebrow">
                {dreamWorldConfig.birthdayWish.wishFormLabel}
              </label>
              <textarea
                id="visitor-wish-input"
                className="wish-textarea"
                maxLength={dreamWorldConfig.birthdayWish.wishMaxLength}
                placeholder={dreamWorldConfig.birthdayWish.wishPlaceholder}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <span className="eyebrow">
                  {wishText.length} / {dreamWorldConfig.birthdayWish.wishMaxLength}
                </span>
                <AtelierButton
                  variant="primary"
                  trailingHeart
                  disabled={!wishText.trim()}
                  onClick={() => setSavedWish(wishText.trim())}
                >
                  Seal My Wish
                </AtelierButton>
              </div>

              {savedWish && (
                <div className="wish-kept-card" aria-live="polite">
                  <span className="eyebrow">Wish Held in This Session</span>
                  <p className="hand-note" style={{ marginTop: 6 }}>
                    “{savedWish}”
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <ChapterNavFooter
          prevLabel="Birthday Celebration"
          nextLabel="Enchanted Music Box"
        />
      </div>
    </section>
  );
}
