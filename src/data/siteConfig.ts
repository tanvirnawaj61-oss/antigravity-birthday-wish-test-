/**
 * PINK ÉLÉGANCE — THE ROSEGLASS ATELIER
 * Centralized Personal Content Configuration
 *
 * Replace bracketed placeholders (e.g. [HER NAME]) with your personal details.
 * No personal names, dates, or relationship memories are invented here.
 */

export interface AudioConfig {
  /** Optional background music path placed inside public/assets/audio/ */
  ambientMusicPath: string | null;
  /** Optional voice note path placed inside public/assets/audio/ */
  voiceMessagePath: string | null;
  /** Optional enchanted music box melody placed inside public/assets/audio/ */
  musicBoxAudioPath: string | null;
  /** Optional subtle paper rustle sound placed inside public/assets/audio/ */
  paperSoundPath: string | null;
  /** Display label for optional background music */
  trackTitle: string;
  /** Display label for optional music box track */
  musicBoxTrackTitle: string;
}

export interface SiteConfig {
  brandName: string;
  subtitle: string;
  tagline: string;

  /** Personal placeholders — edit these when ready */
  recipientName: string;
  senderName: string;
  birthdayDate: string;

  opening: {
    eyebrow: string;
    supportingText: string;
    invitationLabel: string;
    invitationNote: string;
    ctaLabel: string;
    microHint: string;
    editionLabel: string;
    chapterStamp: string;
    plaqueTop: string;
    plaqueBottom: string;
  };

  secretInvitation: {
    eyebrow: string;
    openingMessage: string;
    supportingMessage: string;
    recipientLine: string;
    cardTitle: string;
    cardSubtitle: string;
    waxInitial: string;
    openHint: string;
    ctaLabel: string;
    resealLabel: string;
  };

  loveLetter: {
    eyebrow: string;
    heading: string;
    dateLabel: string;
    envelopeLabel: string;
    sealInitial: string;
    openHint: string;
    salutation: string;
    bodyParagraphs: string[];
    closingLine: string;
    signature: string;
    revealAllLabel: string;
    rereadLabel: string;
  };

  artAtelier: {
    headline: string;
    supportingText: string;
  };

  collection: {
    headline: string;
    supportingText: string;
  };

  finalLetter: {
    heading: string;
    supportingText: string;
    recipientPlaceholder: string;
    personalMessage: string;
    signature: string;
  };

  audio: AudioConfig;
}

export const siteConfig: SiteConfig = {
  brandName: 'PINK ÉLÉGANCE',
  subtitle: 'The Roseglass Atelier',
  tagline: 'A Private World of Memories, Love & Art.',

  recipientName: '[HER NAME]',
  senderName: '[SENDER NAME]',
  birthdayDate: '[BIRTHDAY DATE]',

  opening: {
    eyebrow: 'Private Birthday Edition',
    supportingText: 'A little world, made with all my love.',
    invitationLabel: 'Prepared for',
    invitationNote: '[HER NAME] — something quiet & luminous awaits',
    ctaLabel: 'Enter Our Little World',
    microHint: 'Tap to begin the experience · Audio remains optional',
    editionLabel: 'Roseglass Atelier',
    chapterStamp: 'Chapter I · Opening Cover',
    plaqueTop: 'Memories & Art',
    plaqueBottom: 'Made for one person',
  },

  secretInvitation: {
    eyebrow: 'Chapter II · Secret Invitation',
    openingMessage: 'A little world, made only for you.',
    supportingMessage:
      'Something beautiful is waiting behind this little envelope.',
    recipientLine: 'Private Invitation · [HER NAME]',
    cardTitle: 'The Memory Museum',
    cardSubtitle: 'A private exhibition of moments, quiet light & handwritten notes.',
    waxInitial: 'R',
    openHint: 'Tap the wax seal to open your invitation',
    ctaLabel: 'Enter the Memory Museum',
    resealLabel: 'Close Envelope',
  },

  loveLetter: {
    eyebrow: 'Chapter VII · Handwritten Love Letter',
    heading: 'A Letter in Quiet Ink',
    dateLabel: '[BIRTHDAY DATE]',
    envelopeLabel: 'For [HER NAME]',
    sealInitial: 'R',
    openHint: 'Break the wax seal to unfold this letter',
    salutation: 'My dearest [HER NAME],',
    bodyParagraphs: [
      '[PERSONAL MESSAGE — PARAGRAPH 1: Write your first reflection here.]',
      '[PERSONAL MESSAGE — PARAGRAPH 2: Share a quiet moment or wish you hold dear.]',
      '[PERSONAL MESSAGE — PARAGRAPH 3: Close with your birthday promise or blessing.]',
    ],
    closingLine: 'With all my love,',
    signature: '[FINAL SIGNATURE]',
    revealAllLabel: 'Show Full Letter',
    rereadLabel: 'Read Again',
  },

  artAtelier: {
    headline: 'A Little World of Colours, Just for You.',
    supportingText:
      'Because every beautiful idea deserves the chance to come to life.',
  },

  collection: {
    headline: 'Your Little Art Collection.',
    supportingText:
      'A little something for all the beautiful things you have yet to create.',
  },

  finalLetter: {
    heading: 'Happy Birthday, My Love.',
    supportingText:
      'May your days always be filled with colours, happiness, endless creativity, and beautiful little moments.',
    recipientPlaceholder: '[HER NAME]',
    personalMessage: '[PERSONAL MESSAGE]',
    signature: '[FINAL SIGNATURE]',
  },

  audio: {
    ambientMusicPath: null,
    voiceMessagePath: null,
    musicBoxAudioPath: null,
    paperSoundPath: null,
    trackTitle: 'Optional Ambient Score',
    musicBoxTrackTitle: 'Optional Music Box Melody',
  },
};
