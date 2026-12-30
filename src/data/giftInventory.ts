/**
 * Gift Collection Inventory Configuration
 *
 * CRITICAL AUTHENTICITY RULE:
 * A gift will ONLY appear in the public reveal (Chapters XVIII & XIX) when:
 *   1. status === 'confirmed'
 *   2. imagePath is a non-empty path to a genuine real photograph
 *
 * Existing draft items below are preserved exactly as planned/optional.
 * No items are automatically marked purchased or confirmed.
 * Do not invent exact product variants, sizes, brands, or prices.
 */

export type GiftStatus = 'planned' | 'optional' | 'purchased' | 'confirmed';

export type GiftRevealStyle =
  | 'satin-ribbon'
  | 'pearl-paper'
  | 'roseglass-display'
  | 'floating-frame'
  | 'presentation-stand';

export interface GiftItem {
  id: string;
  order: number;
  name: string;
  status: GiftStatus;
  /** Real photograph path under public/assets/gifts/ once photographed */
  imagePath: string | null;
  /** Optional secondary real photograph paths */
  secondaryImages?: string[];
  alt: string;
  caption: string;
  hiddenNote?: string;
  /** Optional factual metadata — leave omitted unless verified */
  brand?: string;
  variant?: string;
  description?: string;
  galleryLabel?: string;
  revealStyle?: GiftRevealStyle;
  accentTone?: 'blush' | 'champagne' | 'lavender' | 'pearl';
}

export const giftInventory: GiftItem[] = [
  {
    id: 'gift-acrylic-paints',
    order: 1,
    name: 'Mont Marte Acrylic Paint Collection',
    status: 'planned',
    imagePath: null,
    alt: 'Photograph placeholder for Mont Marte Acrylic Paint Collection',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'satin-ribbon',
    accentTone: 'blush',
  },
  {
    id: 'gift-artist-brush',
    order: 2,
    name: 'Keep Smiling Artist Brush',
    status: 'planned',
    imagePath: null,
    alt: 'Photograph placeholder for Keep Smiling Artist Brush',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'pearl-paper',
    accentTone: 'pearl',
  },
  {
    id: 'gift-palette-knife',
    order: 3,
    name: 'Palette Knife',
    status: 'planned',
    imagePath: null,
    alt: 'Photograph placeholder for Palette Knife',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'roseglass-display',
    accentTone: 'champagne',
  },
  {
    id: 'gift-gloss-medium',
    order: 4,
    name: 'Gloss Medium',
    status: 'planned',
    imagePath: null,
    alt: 'Photograph placeholder for Gloss Medium',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'floating-frame',
    accentTone: 'lavender',
  },
  {
    id: 'gift-mixing-palette',
    order: 5,
    name: 'Mixing Palette',
    status: 'optional',
    imagePath: null,
    alt: 'Photograph placeholder for Mixing Palette',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'presentation-stand',
    accentTone: 'pearl',
  },
  {
    id: 'gift-brush-washer',
    order: 6,
    name: 'Mont Marte Plastic Brush Washer',
    status: 'optional',
    imagePath: null,
    alt: 'Photograph placeholder for Mont Marte Plastic Brush Washer',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'pearl-paper',
    accentTone: 'blush',
  },
  {
    id: 'gift-gloss-varnish',
    order: 7,
    name: 'Mont Marte Gloss Acrylic Varnish 250 ml',
    status: 'optional',
    imagePath: null,
    alt: 'Photograph placeholder for Mont Marte Gloss Acrylic Varnish 250 ml',
    caption: '[SHORT EMOTIONAL CAPTION]',
    hiddenNote: '[OPTIONAL HIDDEN NOTE]',
    revealStyle: 'roseglass-display',
    accentTone: 'champagne',
  },
];

/**
 * Returns ONLY gifts that are explicitly confirmed AND have a non-empty real photo path.
 * Planned, optional, purchased-but-unconfirmed, or unphotographed items are strictly excluded.
 */
export function getConfirmedGifts(): GiftItem[] {
  return giftInventory
    .filter(
      (item) =>
        item.status === 'confirmed' &&
        typeof item.imagePath === 'string' &&
        item.imagePath.trim().length > 0,
    )
    .sort((a, b) => a.order - b.order);
}

/**
 * Read-only summary counts used strictly for private setup placeholders.
 */
export function getInventoryStatusSummary() {
  return {
    total: giftInventory.length,
    confirmed: getConfirmedGifts().length,
    purchased: giftInventory.filter((i) => i.status === 'purchased').length,
    planned: giftInventory.filter((i) => i.status === 'planned').length,
    optional: giftInventory.filter((i) => i.status === 'optional').length,
  };
}
