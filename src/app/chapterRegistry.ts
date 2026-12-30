import type { ChapterDefinition, ChapterId } from './types';

/**
 * Single Source of Truth Chapter Registry
 *
 * Organized strictly under the 4-phase development roadmap.
 * Future phases flip `implemented: true` only when their real scene is built.
 */
export const CHAPTER_REGISTRY: readonly ChapterDefinition[] = [
  // Phase 01 — Foundation & Initial Experience (Completed)
  {
    id: 'opening-cover',
    phase: 1,
    order: 1,
    label: 'Chapter I',
    shortTitle: 'Opening Cover',
    description: 'The private entrance to Pink Élégance — The Roseglass Atelier.',
    implemented: true,
  },

  // Phase 02 — Complete 3D Memory Museum (Completed)
  {
    id: 'secret-invitation',
    phase: 2,
    order: 2,
    label: 'Chapter II',
    shortTitle: 'Secret Invitation',
    description:
      'A sealed pearl-white invitation with a rose-gold wax seal waiting to be opened.',
    implemented: true,
  },
  {
    id: 'memory-museum',
    phase: 2,
    order: 3,
    label: 'Chapter III',
    shortTitle: '3D Memory Museum',
    description:
      'An immersive virtual gallery illuminated in soft pearl and blush architectural light.',
    implemented: true,
  },
  {
    id: 'photo-collection',
    phase: 2,
    order: 4,
    label: 'Chapter IV',
    shortTitle: 'Living Photo Collection',
    description:
      'Four distinct frame families: Heirloom, Instant Print, Floating Gallery, and Scrapbook.',
    implemented: true,
  },
  {
    id: 'photo-experience',
    phase: 2,
    order: 5,
    label: 'Chapter V',
    shortTitle: 'Photo Morph & Flip',
    description:
      'Interactive foreground morphing with 3D flips revealing cotton-paper secret notes.',
    implemented: true,
  },
  {
    id: 'scrapbook',
    phase: 2,
    order: 6,
    label: 'Chapter VI',
    shortTitle: 'Interactive Scrapbook',
    description:
      'A handcrafted two-page memory journal with realistic 3D page turning.',
    implemented: true,
  },
  {
    id: 'love-letter',
    phase: 2,
    order: 7,
    label: 'Chapter VII',
    shortTitle: 'Love Letter Experience',
    description:
      'A sealed cotton letter revealed line by line in quiet handwritten ink.',
    implemented: true,
  },

  // Phase 03 — Complete Birthday Dream World (Completed)
  {
    id: 'cupids-dream',
    phase: 3,
    order: 8,
    label: 'Chapter VIII',
    shortTitle: "Cupid's Dream",
    description:
      'A sculpted 3D Cupid sanctuary with an interactive bow-and-arrow sequence.',
    implemented: true,
  },
  {
    id: 'sakura-garden',
    phase: 3,
    order: 9,
    label: 'Chapter IX',
    shortTitle: 'Sakura Dream Garden',
    description:
      'A golden-pink twilight garden with cherry blossom trees, bridge, reflective pond, and drifting petals.',
    implemented: true,
  },
  {
    id: 'birthday-celebration',
    phase: 3,
    order: 10,
    label: 'Chapter X',
    shortTitle: 'Magical Birthday Celebration',
    description:
      'An editorial 3D tiered birthday cake with interactive candle flames and a wish moment.',
    implemented: true,
  },
  {
    id: 'birthday-wish',
    phase: 3,
    order: 11,
    label: 'Chapter XI',
    shortTitle: 'Birthday Wish & Voice',
    description:
      'A quiet message pavilion featuring an optional voice message player and handwritten wish card.',
    implemented: true,
  },
  {
    id: 'music-box',
    phase: 3,
    order: 12,
    label: 'Chapter XII',
    shortTitle: 'Enchanted Music Box',
    description:
      'An heirloom 3D pearl-enamel music box with a mechanical winding key and rotating sculpture.',
    implemented: true,
  },
  {
    id: 'love-meter',
    phase: 3,
    order: 13,
    label: 'Chapter XIII',
    shortTitle: 'The Love Meter',
    description:
      'An illuminated roseglass heart gauge with playful symbolic reflections.',
    implemented: true,
  },
  {
    id: 'reasons-jar',
    phase: 3,
    order: 14,
    label: 'Chapter XIV',
    shortTitle: 'Jar of Reasons',
    description:
      'A dimensional glass jar filled with tiny folded notes ready to unfold.',
    implemented: true,
  },
  {
    id: 'secret-art-atelier',
    phase: 3,
    order: 15,
    label: 'Chapter XV',
    shortTitle: 'Secret Artist Atelier',
    description:
      'A private painter studio with an interactive Canvas 2D easel, acrylic colour mixing, and PNG export.',
    implemented: true,
  },
  {
    id: 'treasure-box',
    phase: 3,
    order: 16,
    label: 'Chapter XVI',
    shortTitle: 'Ultimate 3D Treasure Box',
    description:
      'A mysterious hidden treasure chamber crowning the Birthday Dream World and teasing Phase 04.',
    implemented: true,
  },

  // Phase 04 — The Grand Gift Reveal & Final Website (Completed)
  {
    id: 'gift-gateway',
    phase: 4,
    order: 17,
    label: 'Chapter XVII',
    shortTitle: 'Grand Gift Gateway',
    description:
      'A pearl-and-roseglass presentation hall opening into the final surprises.',
    implemented: true,
  },
  {
    id: 'gift-reveal',
    phase: 4,
    order: 18,
    label: 'Chapter XVIII',
    shortTitle: 'Individual Gift Reveal',
    description:
      'Every confirmed real gift unveiled individually with genuine photographs and personal notes.',
    implemented: true,
  },
  {
    id: 'gift-collection',
    phase: 4,
    order: 19,
    label: 'Chapter XIX',
    shortTitle: 'Complete Gift Collection',
    description:
      'An editorial exhibition presenting all confirmed gifts together.',
    implemented: true,
  },
  {
    id: 'final-letter',
    phase: 4,
    order: 20,
    label: 'Chapter XX',
    shortTitle: 'Final Birthday Letter',
    description:
      'An intimate sealed birthday letter on cotton paper with line-by-line reveal and signature.',
    implemented: true,
  },
  {
    id: 'grand-finale',
    phase: 4,
    order: 21,
    label: 'Chapter XXI',
    shortTitle: 'The Grand Finale',
    description:
      'A serene closing sanctuary honoring the entire Roseglass Atelier journey.',
    implemented: true,
  },
];

export const INITIAL_CHAPTER_ID: ChapterId = 'opening-cover';

export function getChapterById(id: ChapterId): ChapterDefinition {
  const found = CHAPTER_REGISTRY.find((chapter) => chapter.id === id);
  return found ?? CHAPTER_REGISTRY[0];
}

export function getChapterIndex(id: ChapterId): number {
  return Math.max(
    0,
    CHAPTER_REGISTRY.findIndex((chapter) => chapter.id === id),
  );
}

export function getNextChapter(id: ChapterId): ChapterDefinition | null {
  const index = getChapterIndex(id);
  return CHAPTER_REGISTRY[index + 1] ?? null;
}

export function getPreviousChapter(id: ChapterId): ChapterDefinition | null {
  const index = getChapterIndex(id);
  if (index <= 0) {
    return null;
  }
  return CHAPTER_REGISTRY[index - 1] ?? null;
}
