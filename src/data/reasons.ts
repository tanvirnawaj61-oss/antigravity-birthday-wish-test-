/**
 * Jar of a Thousand Reasons — Editable Data Configuration
 *
 * Replace placeholders below with your genuine personal reasons.
 * Do not invent memories or claim placeholder entries are real.
 */

export type ReasonTone = 'pearl' | 'blush' | 'lavender' | 'champagne';

export interface ReasonNote {
  id: string;
  order: number;
  message: string;
  category?: string;
  tone: ReasonTone;
}

export const reasonNotes: ReasonNote[] = [
  {
    id: 'reason-01',
    order: 1,
    message: '[REASON 01 — Add a genuine reason in src/data/reasons.ts]',
    category: 'Presence',
    tone: 'blush',
  },
  {
    id: 'reason-02',
    order: 2,
    message: '[REASON 02 — Add a small habit or kindness you appreciate]',
    category: 'Kindness',
    tone: 'pearl',
  },
  {
    id: 'reason-03',
    order: 3,
    message: '[REASON 03 — Add a quiet memory or shared laugh]',
    category: 'Laughter',
    tone: 'lavender',
  },
  {
    id: 'reason-04',
    order: 4,
    message: '[REASON 04 — Add something inspiring about their creativity]',
    category: 'Creativity',
    tone: 'champagne',
  },
  {
    id: 'reason-05',
    order: 5,
    message: '[REASON 05 — Add a comfort they bring to ordinary days]',
    category: 'Warmth',
    tone: 'blush',
  },
  {
    id: 'reason-06',
    order: 6,
    message: '[REASON 06 — Add a wish you hold for your future together]',
    category: 'Future',
    tone: 'lavender',
  },
  {
    id: 'reason-07',
    order: 7,
    message: '[REASON 07 — Add another handwritten note anytime]',
    category: 'Little Things',
    tone: 'pearl',
  },
  {
    id: 'reason-08',
    order: 8,
    message: '[REASON 08 — Expand this array with as many notes as you wish]',
    category: 'Always',
    tone: 'champagne',
  },
];
