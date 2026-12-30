/**
 * Phase 04 — Grand Gift Reveal, Collection, Final Letter & Finale Configuration
 *
 * All text remains editable with clear placeholders.
 * No personal names, dates, memories, or declarations are fabricated here.
 */

export const finalExperienceConfig = {
  gateway: {
    eyebrow: 'Chapter XVII · Presentation Hall',
    title: 'THE FINAL SURPRISES',
    subtitle: 'A little world of thoughtful gifts, gathered with love.',
    invitationLine:
      'Step beyond the chamber light into the private gift atelier, where every confirmed keepsake awaits its own quiet unveiling.',
    ctaLabel: 'Begin the Reveal',
    skipLabel: 'Skip to Collection',
  },

  giftReveal: {
    eyebrow: 'Chapter XVIII · Individual Gift Reveal',
    title: 'Presented One Keepsake at a Time',
    subtitle:
      'Untie each ribbon slowly to reveal the genuine photograph and personal note prepared for you.',
    emptyTitle: 'Private Setup Preview — No Confirmed Gifts Yet',
    emptyMessage:
      'No gifts currently meet both eligibility requirements: status set to "confirmed" and a valid real photograph path in public/assets/gifts/.',
    emptyInstruction:
      'Update src/data/giftInventory.ts only after purchasing and photographing the real items. Planned, optional, and unconfirmed entries stay strictly excluded.',
    continueToCollectionLabel: 'View Complete Collection',
  },

  collection: {
    eyebrow: 'Chapter XIX · Private Exhibition',
    title: 'THE LITTLE COLLECTION OF LOVE',
    subtitle:
      'A little something for all the beautiful things you have yet to create.',
    emptyTitle: 'Collection Waiting for Confirmed Photographs',
    emptyMessage:
      'Once real gifts are photographed and marked "confirmed" inside src/data/giftInventory.ts, they will appear here in a staggered editorial gallery.',
    continueLabel: 'Open Final Birthday Letter',
  },

  finalLetter: {
    eyebrow: 'Chapter XX · Final Birthday Letter',
    heading: 'Happy Birthday, My Love.',
    supportingText:
      'May your days always be filled with colours, happiness, endless creativity, and beautiful little moments.',
    envelopeLabel: 'For [HER NAME]',
    sealInitial: 'R',
    dateLabel: '[BIRTHDAY DATE]',
    openHint: 'Break the rose-gold seal to unfold your final birthday letter',
    salutation: 'My dearest [HER NAME],',
    paragraphs: [
      '[FINAL LETTER — PARAGRAPH 1: Write your opening birthday reflection here.]',
      '[FINAL LETTER — PARAGRAPH 2: Add what you hope this coming year brings.]',
      '[FINAL LETTER — PARAGRAPH 3: Close with your genuine words from the heart.]',
    ],
    closingLine: 'Forever yours,',
    signature: '[FINAL SIGNATURE]',
    senderLabel: '[SENDER NAME]',
    revealAllLabel: 'Show Full Letter',
    rereadLabel: 'Read Again',
    foldLabel: 'Fold Letter',
    continueLabel: 'Step Into the Finale',
  },

  finale: {
    eyebrow: 'Chapter XXI · The Grand Finale',
    title: 'A WORLD MADE OF LITTLE MOMENTS',
    subtitle:
      'From a quiet opening crest through memories, twilight gardens, music, colour, and heartfelt words—every chapter was gathered for one person.',
    closingWish: '[FINAL SHORT WISH OR DEDICATION — Edit in src/data/finalExperience.ts]',
    signature: '[FINAL SIGNATURE]',
    replayLetterLabel: 'Replay Final Letter',
    revisitCollectionLabel: 'Revisit Collection',
    reliveJourneyLabel: 'Relive Our Journey',
  },
};
