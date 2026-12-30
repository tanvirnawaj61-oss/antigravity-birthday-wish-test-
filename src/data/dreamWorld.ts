/**
 * Phase 03 — Birthday Dream World Configuration
 *
 * All personal messages, dates, ages, and audio notes remain editable placeholders.
 * No real names, ages, dates, or invented stories are hardcoded here.
 */

export const dreamWorldConfig = {
  cupid: {
    eyebrow: "Chapter VIII · Cupid's Dream",
    title: 'A Quiet Arrow of Light',
    subtitle:
      'Draw the rose-gold bow and release a gentle arrow toward the illuminated heart to open the garden path.',
    revealTitle: 'The Garden Awakens',
    revealMessage: '[PERSONAL ROMANTIC NOTE — Edit in src/data/dreamWorld.ts]',
    continueLabel: 'Follow Path to Sakura Garden',
  },

  sakura: {
    eyebrow: 'Chapter IX · Sakura Dream Garden',
    title: 'Twilight Under the Blossoms',
    subtitle:
      'Explore a calm golden-pink garden. Tap the glowing lantern, special bloom, cherry tree, or pond to awaken quiet ripples.',
    discoveries: {
      lantern: 'Soft twilight lantern illuminated along the stone path.',
      flower: 'A special sakura bloom opens quietly beneath the evening sky.',
      tree: 'A gentle breeze releases a shower of drifting petals.',
      pond: 'Pearl ripples shimmer across the calm garden reflection.',
    },
    continueLabel: 'Proceed to Celebration Pavilion',
  },

  celebration: {
    eyebrow: 'Chapter X · Magical Birthday Celebration',
    title: 'A Table Set in Soft Candlelight',
    subtitle:
      'Tap any candle to toggle its flame, or activate the wish moment to dim the room and send a shower of blush petals skyward.',
    birthdayHeading: 'Happy Birthday, [HER NAME]',
    /** Leave null if you prefer to omit the age or date */
    optionalDateLine: null as string | null,
    wishPrompt: 'Close your eyes, hold a gentle wish, and extinguish the flames.',
    afterWishTitle: 'Wish Carried Into the Light',
    afterWishMessage: '[SHORT BIRTHDAY BLESSING — Edit in src/data/dreamWorld.ts]',
    continueLabel: 'Enter the Wish Pavilion',
  },

  birthdayWish: {
    eyebrow: 'Chapter XI · Birthday Wish & Voice Message',
    title: 'Words Kept in Pearl Paper',
    subtitle:
      'Read the birthday message, listen to an optional personal voice note, and leave a wish for the year ahead.',
    messageSalutation: 'For [HER NAME],',
    messageBody:
      '[PERSONAL BIRTHDAY MESSAGE — Replace this placeholder inside src/data/dreamWorld.ts with your own heartfelt birthday note.]',
    messageSignature: '[SENDER NAME]',
    voiceTitle: 'Optional Voice Message',
    voiceMissingNote:
      'Place a user-provided audio file at public/assets/audio/voice-message.mp3 and set siteConfig.audio.voiceMessagePath to enable playback.',
    wishFormLabel: 'Write a Birthday Wish',
    wishPlaceholder: 'Write a quiet hope or dream for this new year…',
    wishMaxLength: 220,
    continueLabel: 'Visit the Enchanted Music Box',
  },

  musicBox: {
    eyebrow: 'Chapter XII · The Enchanted Music Box',
    title: 'An Heirloom Keepsake in Motion',
    subtitle:
      'Turn the rose-gold winding key to unlock the pearl-enamel box and reveal its rotating crystalline rose.',
    openCaption: 'Wound & Playing · Optional audio stays strictly user-triggered.',
    missingAudioNote:
      'Mechanical animation works independently. Add optional audio at siteConfig.audio.musicBoxAudioPath.',
    continueLabel: 'Discover the Love Meter',
  },

  loveMeter: {
    eyebrow: 'Chapter XIII · The Love Meter',
    title: 'A Roseglass Keepsake Gauge',
    subtitle:
      'Slide the champagne control to illuminate the heart. A playful symbolic reflection—never a real measurement.',
    disclaimer: 'Symbolic & playful · Adjustable anytime',
    tiers: [
      { min: 0, max: 24, label: 'Quiet Spark', message: '[EDITABLE MESSAGE — TIER 1]' },
      { min: 25, max: 49, label: 'Warm Glow', message: '[EDITABLE MESSAGE — TIER 2]' },
      { min: 50, max: 74, label: 'Luminous Blush', message: '[EDITABLE MESSAGE — TIER 3]' },
      { min: 75, max: 94, label: 'Deep Rose Radiance', message: '[EDITABLE MESSAGE — TIER 4]' },
      { min: 95, max: 100, label: 'Endless Roseglass', message: '[EDITABLE MESSAGE — TIER 5]' },
    ],
    continueLabel: 'Open the Jar of Reasons',
  },

  atelier: {
    eyebrow: 'Chapter XV · Secret Artist Atelier',
    title: 'A Private Studio of Colours',
    subtitle:
      'Choose a brush, blend acrylic-inspired hues on the mixing palette, and paint freely on textured canvas. Export your finished work anytime.',
    defaultTitle: 'Untitled Atelier Study',
    defaultCaption: '[OPTIONAL HANDWRITTEN CAPTION]',
    paletteSwatches: [
      '#8C2F4B',
      '#B76E79',
      '#E0AD9A',
      '#F0CDD4',
      '#D9C4DC',
      '#EADFF2',
      '#4D2C36',
      '#FFFDFB',
      '#C89B7B',
      '#8EA49B',
    ],
    continueLabel: 'Enter the Hidden Chamber',
  },

  treasureBox: {
    eyebrow: 'Chapter XVI · Ultimate 3D Treasure Box',
    title: 'The Hidden Roseglass Chamber',
    subtitle:
      'Unlock the rose-gold clasp to lift the lid and close the Birthday Dream World with light.',
    openingHeading: 'The Light Within',
    openingMessage:
      'Every memory, wish, melody, and stroke of colour has led to this quiet threshold.',
    teaserLabel: 'THE FINAL SURPRISES AWAIT',
    teaserCopy:
      'Step through into the private Gift Atelier to unveil each confirmed keepsake and read the final birthday letter.',
    continueLabel: 'Enter Grand Gift Gateway',
  },
};
