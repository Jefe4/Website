// Content for the project showcase (slice 1): numbers, clip chapters, numbered points,
// pictures and captions. The copy lives in data/showcase.json (brief section 4).
import raw from '@/data/showcase.json';

export type Evidence = { items: [string, string][]; asOf: string };
export type Chapter = { chip: string; caption: string; clip: string; alt: string };
export type Run = { heading: string; sub: string; note: string; width: number; height: number; chapters: Chapter[] };
export type Point = { x: number; y: number; title: string; body: string };
export type Points = { heading: string; image: string; width: number; height: number; alt: string; points: Point[] };
export type SheetItem = { image: string; caption: string; alt: string };
export type Sheet = { heading: string; sub: string; width: number; height: number; items: SheetItem[] };
export type BeforeAfterData = { heading: string; before: string; after: string; width: number; height: number; beforeAlt: string; afterAlt: string; caption: string };
export type Terminal = { heading: string; sub: string; title: string; lines: string[]; steps: number[]; side: string[] };

type Showcase = {
  watchtower: { evidence: Evidence; run: Run; points: Points; how: string[]; sheet: Sheet };
  missionControl: { evidence: Evidence; run: Run; points: Points; beforeAfter: BeforeAfterData; how: string[] };
  pentesting: { evidence: Evidence; terminal: Terminal; how: [string, string][] };
};

export const showcase = raw as unknown as Showcase;

/** srcset for a still saved as name-640/-1024/-1440.webp in /assets. */
export const stillSet = (name: string) =>
  `/assets/${name}-640.webp 640w, /assets/${name}-1024.webp 1024w, /assets/${name}-1440.webp 1440w`;
/** srcset for a clip poster saved as name-poster-640/-1024/-1280.webp in /media. */
export const posterSet = (clip: string) =>
  `/media/${clip}-poster-640.webp 640w, /media/${clip}-poster-1024.webp 1024w, /media/${clip}-poster-1280.webp 1280w`;
