/**
 * Interactive Scrapbook Configuration
 *
 * Editable two-page spread entries with clearly marked placeholders.
 * No personal stories or memories are fabricated here.
 */

export type ScrapbookFlower = 'rose' | 'lavender' | 'cosmos' | 'leaf';
export type ScrapbookTapeTone = 'blush' | 'champagne' | 'lilac';

export interface ScrapbookPageData {
  id: string;
  folioLabel: string;
  heading: string;
  dateLabel: string;
  /** Optional link to an entry id in src/data/memories.ts */
  memoryId?: string;
  /** Direct image path override if not reusing a memoryId */
  imagePath?: string | null;
  suggestedFilename?: string;
  handwrittenNote: string;
  footnote?: string;
  stampLabel: string;
  flower: ScrapbookFlower;
  tapeTone: ScrapbookTapeTone;
  tiltDeg: number;
}

export interface ScrapbookSpread {
  id: string;
  title: string;
  left: ScrapbookPageData;
  right: ScrapbookPageData;
}

export const scrapbookConfig = {
  coverTitle: 'Our Little Scrapbook',
  coverSubtitle: 'Collected Pages · [HER NAME]',
  coverEdition: 'Roseglass Atelier Journal · Edition I',
  spreads: [
    {
      id: 'spread-01',
      title: 'Opening Leaves',
      left: {
        id: 'page-01',
        folioLabel: 'Page 01',
        heading: '[CHAPTER TITLE 01]',
        dateLabel: '[DATE 01]',
        memoryId: 'memory-01',
        handwrittenNote:
          '[HANDWRITTEN NOTE — Edit this page in src/data/scrapbook.ts to record a treasured beginning.]',
        footnote: '[OPTIONAL LOCATION OR DETAIL]',
        stampLabel: 'FOLIO I',
        flower: 'rose',
        tapeTone: 'blush',
        tiltDeg: -2.2,
      },
      right: {
        id: 'page-02',
        folioLabel: 'Page 02',
        heading: '[CHAPTER TITLE 02]',
        dateLabel: '[DATE 02]',
        memoryId: 'memory-02',
        handwrittenNote:
          '[HANDWRITTEN NOTE — A favourite snapshot tucked safely beneath soft washi tape.]',
        footnote: '[OPTIONAL KEEPSAKE NOTE]',
        stampLabel: 'KEEPSAKE',
        flower: 'lavender',
        tapeTone: 'champagne',
        tiltDeg: 1.8,
      },
    },
    {
      id: 'spread-02',
      title: 'Quiet Moments',
      left: {
        id: 'page-03',
        folioLabel: 'Page 03',
        heading: '[CHAPTER TITLE 03]',
        dateLabel: '[DATE 03]',
        memoryId: 'memory-03',
        handwrittenNote:
          '[HANDWRITTEN NOTE — Reserve this spread for a calm day, a conversation, or a place worth remembering.]',
        footnote: '[OPTIONAL DETAIL]',
        stampLabel: 'ARCHIVE',
        flower: 'cosmos',
        tapeTone: 'lilac',
        tiltDeg: -1.4,
      },
      right: {
        id: 'page-04',
        folioLabel: 'Page 04',
        heading: '[CHAPTER TITLE 04]',
        dateLabel: '[DATE 04]',
        memoryId: 'memory-04',
        handwrittenNote:
          '[HANDWRITTEN NOTE — Add a line in your own voice to complete this paper spread.]',
        footnote: '[OPTIONAL MEMORY DATE]',
        stampLabel: 'FOLIO IV',
        flower: 'leaf',
        tapeTone: 'blush',
        tiltDeg: 2.1,
      },
    },
    {
      id: 'spread-03',
      title: 'Held in Warm Light',
      left: {
        id: 'page-05',
        folioLabel: 'Page 05',
        heading: '[CHAPTER TITLE 05]',
        dateLabel: '[DATE 05]',
        memoryId: 'memory-05',
        handwrittenNote:
          '[HANDWRITTEN NOTE — Another open page ready for your own photographs and handwriting.]',
        footnote: '[OPTIONAL LOCATION]',
        stampLabel: 'EDITION I',
        flower: 'rose',
        tapeTone: 'champagne',
        tiltDeg: 1.5,
      },
      right: {
        id: 'page-06',
        folioLabel: 'Page 06',
        heading: '[CHAPTER TITLE 06]',
        dateLabel: '[DATE 06]',
        memoryId: 'memory-06',
        handwrittenNote:
          '[HANDWRITTEN NOTE — And many more blank pages waiting for the days still ahead.]',
        footnote: '[TO BE CONTINUED]',
        stampLabel: 'FIN · I',
        flower: 'lavender',
        tapeTone: 'lilac',
        tiltDeg: -1.9,
      },
    },
  ] satisfies ScrapbookSpread[],
};
