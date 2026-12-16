// Types for lib/globe-data.js (the handoff package's data layer, kept as is).
declare const GlobeData: {
  CC: Record<string, [number, number]>;
  placesIn: (title: string) => unknown[];
  newsToPoints: (headlines: { title: string; source?: string }[]) => unknown;
  fromWatchtower: (feed: unknown, status: unknown, breaches: unknown) => unknown;
  claimPoints: (claims: Record<string, number>, max?: number) => unknown[];
  SNAPSHOT: { at: string; headlines: { title: string; source: string }[]; ai: { title: string; source: string }[]; wt: unknown };
};
export = GlobeData;
