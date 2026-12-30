import { useExperience } from '../app/ExperienceContext';
import { siteConfig } from '../data/siteConfig';

export function AudioToggle() {
  const { audioEnabled, audioAvailable, toggleAudio } = useExperience();

  const label = !audioAvailable
    ? audioEnabled
      ? 'Sound Ready'
      : 'Sound Off'
    : audioEnabled
      ? 'Sound On'
      : 'Sound Off';

  const ariaLabel = audioAvailable
    ? `${audioEnabled ? 'Mute' : 'Play'} ${siteConfig.audio.trackTitle}`
    : `Audio preference: ${label}. No audio file has been added yet.`;

  return (
    <button
      type="button"
      className={`audio-toggle ${audioEnabled && audioAvailable ? 'audio-toggle--active' : ''}`.trim()}
      onClick={toggleAudio}
      aria-pressed={audioEnabled}
      aria-label={ariaLabel}
      title={
        audioAvailable
          ? siteConfig.audio.trackTitle
          : 'Optional audio can be added in public/assets/audio/'
      }
    >
      <span className="audio-toggle__bars" aria-hidden="true">
        <span className="audio-toggle__bar" />
        <span className="audio-toggle__bar" />
        <span className="audio-toggle__bar" />
      </span>
      <span>{label}</span>
    </button>
  );
}
