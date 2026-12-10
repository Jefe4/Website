// Content for the Mission Control office sections: the design timeline and the six office-style concepts.
// The copy lives in data/mc-office.json. Dates come from the Mission Control repository's git log (Eastern time).
import raw from '@/data/mc-office.json';

export type Change = { kind: 'new' | 'changed'; text: string };
export type EvoImage = { key: string; w: number; h: number; sizes: number[]; alt: string; caption: string };
export type Compare = { before: string; after: string; width: number; height: number; beforeAlt: string; afterAlt: string; caption: string };
export type Step = {
  n: number; title: string; date: string | null; dateLabel: string; commit: string | null; text: string;
  changes: Change[]; image: EvoImage | null; compare?: Compare; gap?: string; interlude?: string; source: string;
};
export type StartNow = { heading: string; before: string; after: string; width: number; height: number; beforeAlt: string; afterAlt: string; caption: string };
export type Source = { label: string; url: string };
export type StyleCard = {
  key: 'japan' | 'nordic' | 'germany' | 'usa' | 'italy' | 'china'; country: string; name: string; figureLabel: string; figureAlt: string;
  defines: string; concept: string[]; sources: Source[]; caution: string | null;
};
export type Teaser = { heading: string; sub: string; note: string; cta: string; ctaSub: string; thumbsLabel: string };
type McOffice = {
  teaser: Teaser;
  evolution: { heading: string; sub: string; startNow: StartNow; steps: Step[]; branchNote: string; gapsHeading: string; gaps: string[] };
  styles: { heading: string; sub: string; legend: string; note: string; cards: StyleCard[] };
};

export const mcOffice = raw as unknown as McOffice;

/** srcset for a picture saved as mc-evo-<key>-<width>.webp in /assets. */
export const evoSet = (key: string, sizes: number[]) => sizes.map((w) => '/assets/mc-evo-' + key + '-' + w + '.webp ' + w + 'w').join(', ');
