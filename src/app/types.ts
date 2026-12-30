/**
 * Core Experience Controller Types — Roseglass Atelier
 */

export type ChapterId =
  | 'opening-cover'
  | 'secret-invitation'
  | 'memory-museum'
  | 'photo-collection'
  | 'photo-experience'
  | 'scrapbook'
  | 'love-letter'
  | 'cupids-dream'
  | 'sakura-garden'
  | 'birthday-celebration'
  | 'birthday-wish'
  | 'music-box'
  | 'love-meter'
  | 'reasons-jar'
  | 'secret-art-atelier'
  | 'treasure-box'
  | 'gift-gateway'
  | 'gift-reveal'
  | 'gift-collection'
  | 'final-letter'
  | 'grand-finale';

export type TransitionDirection = 'forward' | 'backward';

export interface ChapterDefinition {
  id: ChapterId;
  /** Roadmap phase number where this chapter is built (01–04) */
  phase: 1 | 2 | 3 | 4;
  order: number;
  label: string;
  shortTitle: string;
  description: string;
  optional?: boolean;
  /** True only when the chapter's real implementation exists */
  implemented: boolean;
}

export interface ExperienceState {
  currentChapterId: ChapterId;
  visitedChapterIds: ChapterId[];
  isTransitioning: boolean;
  transitionDirection: TransitionDirection;
  audioEnabled: boolean;
  audioAvailable: boolean;
  prefersReducedMotion: boolean;
}
