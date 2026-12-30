/**
 * Living Photo Collection Configuration
 *
 * All entries start as editable placeholder slots — no fake or AI-generated
 * memories are included. Drop real photos into public/assets/memories/ and
 * update imagePath, captions, dates, locations, and backside notes here.
 */

export type FrameFamily =
  | 'heirloom'
  | 'instant-print'
  | 'floating-gallery'
  | 'scrapbook';

export type AspectOrientation = 'portrait' | 'landscape' | 'square';

export type GalleryWall = 'west' | 'north' | 'east';

export interface MemoryItem {
  id: string;
  order: number;
  title: string;
  /** Relative path under public/, e.g. './assets/memories/memory-01.jpg', or null for placeholder */
  imagePath: string | null;
  /** Expected filename hint shown gracefully in placeholder states */
  suggestedFilename: string;
  alt: string;
  frameFamily: FrameFamily;
  orientation: AspectOrientation;
  dateLabel: string;
  location?: string;
  caption: string;
  /** Secret cotton-paper backside message revealed on 3D flip */
  backsideNote: string;
  backsideSealLabel?: string;
  /** Optional wall placement inside the 3D Memory Museum */
  galleryWall: GalleryWall;
}

export const memories: MemoryItem[] = [
  {
    id: 'memory-01',
    order: 1,
    title: '[MEMORY TITLE 01]',
    imagePath: null,
    suggestedFilename: 'memory-01.jpg',
    alt: 'Placeholder slot for personal photograph 01',
    frameFamily: 'heirloom',
    orientation: 'portrait',
    dateLabel: '[DATE 01]',
    location: '[LOCATION 01]',
    caption: '[HANDWRITTEN CAPTION 01]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 01 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'I',
    galleryWall: 'north',
  },
  {
    id: 'memory-02',
    order: 2,
    title: '[MEMORY TITLE 02]',
    imagePath: null,
    suggestedFilename: 'memory-02.jpg',
    alt: 'Placeholder slot for personal photograph 02',
    frameFamily: 'instant-print',
    orientation: 'square',
    dateLabel: '[DATE 02]',
    location: '[LOCATION 02]',
    caption: '[HANDWRITTEN CAPTION 02]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 02 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'II',
    galleryWall: 'west',
  },
  {
    id: 'memory-03',
    order: 3,
    title: '[MEMORY TITLE 03]',
    imagePath: null,
    suggestedFilename: 'memory-03.jpg',
    alt: 'Placeholder slot for personal photograph 03',
    frameFamily: 'floating-gallery',
    orientation: 'landscape',
    dateLabel: '[DATE 03]',
    location: '[LOCATION 03]',
    caption: '[HANDWRITTEN CAPTION 03]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 03 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'III',
    galleryWall: 'north',
  },
  {
    id: 'memory-04',
    order: 4,
    title: '[MEMORY TITLE 04]',
    imagePath: null,
    suggestedFilename: 'memory-04.jpg',
    alt: 'Placeholder slot for personal photograph 04',
    frameFamily: 'scrapbook',
    orientation: 'portrait',
    dateLabel: '[DATE 04]',
    location: '[LOCATION 04]',
    caption: '[HANDWRITTEN CAPTION 04]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 04 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'IV',
    galleryWall: 'east',
  },
  {
    id: 'memory-05',
    order: 5,
    title: '[MEMORY TITLE 05]',
    imagePath: null,
    suggestedFilename: 'memory-05.jpg',
    alt: 'Placeholder slot for personal photograph 05',
    frameFamily: 'heirloom',
    orientation: 'landscape',
    dateLabel: '[DATE 05]',
    location: '[LOCATION 05]',
    caption: '[HANDWRITTEN CAPTION 05]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 05 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'V',
    galleryWall: 'west',
  },
  {
    id: 'memory-06',
    order: 6,
    title: '[MEMORY TITLE 06]',
    imagePath: null,
    suggestedFilename: 'memory-06.jpg',
    alt: 'Placeholder slot for personal photograph 06',
    frameFamily: 'scrapbook',
    orientation: 'square',
    dateLabel: '[DATE 06]',
    location: '[LOCATION 06]',
    caption: '[HANDWRITTEN CAPTION 06]',
    backsideNote: '[HIDDEN BACKSIDE MESSAGE 06 — Add your personal note in src/data/memories.ts]',
    backsideSealLabel: 'VI',
    galleryWall: 'east',
  },
];

export const FRAME_FAMILY_LABELS: Record<FrameFamily, string> = {
  heirloom: 'Heirloom Frame',
  'instant-print': 'Instant Memory Print',
  'floating-gallery': 'Floating Gallery Frame',
  scrapbook: 'Memory Scrapbook Frame',
};
