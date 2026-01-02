export const PaperFormat = {
  A4: 'A4',
  US_LETTER: 'US_LETTER',
} as const;

export type PaperFormat = (typeof PaperFormat)[keyof typeof PaperFormat];

export const Margin = {
  A4_STANDARD: 'A4_STANDARD',
  A4_NARROW: 'A4_NARROW',
  US_LETTER_STANDARD: 'US_LETTER_STANDARD',
} as const;

export type Margin = (typeof Margin)[keyof typeof Margin];
