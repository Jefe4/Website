// Space home: shapes the globe script needs (branch space-home, 11 Dec 2026; r3). My own code.
// r3: the hero shows no news, status or exploited-flaw data, so the sample feeds, their shapes and their checks were removed.
// What is left is the land outline and the three "turn to" views.
export type Land = { q: number; rings: number[][]; holes?: number[][] };

// "Turn to" regions: the globe turns to face each one (longitude, latitude of the view centre).
export const REGIONS = [
  { label: 'Americas', lon: -78, lat: 18 },
  { label: 'Europe and Africa', lon: 16, lat: 24 },
  { label: 'Asia and Pacific', lon: 118, lat: 12 },
] as const;
