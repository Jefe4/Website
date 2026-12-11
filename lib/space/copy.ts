// Space home: every new visible string in one place (DRAFT, 11 Dec 2026). None of this is approved yet:
// Jeffrey approves the wording before any push. The headline, eyebrow, intro, roles line and calls to action are the
// live home's own words, unchanged.

// DRAFT, not used (r2, 11 Dec 2026): proposed wording if the globe's news becomes AI only (Jeffrey, 9:52 AM ET). The hero logic stays as it is.
//   pHeading   'Today’s news on a globe'                         -> 'Today’s AI news on a globe'
//   aiTitle    'AI today'                                         -> 'Latest AI stories'  (the whole globe is AI, so "AI today" no longer sets this list apart)
//   revealText 'The news on the globe was Perspective. ...'       -> 'The AI news on the globe was Perspective. ...'
//   emptyStories 'No stories in this window.'                     -> 'No AI stories in this window.'
//   emptyAi    'No AI stories in this window.'                    (same)
//   chips (TOPICS in data.ts: Top stories, AI, Tech, Science, Economy, World) -> Perspective's own AI topics: All AI, Models & LLMs,
//   Agents & tooling, Chips & compute, Robotics, Policy & safety, Research & papers (src/topics/aiTopics.ts in Perspective).
//   A note under the globe: 'Dots sit where the company or place named in the story is, not where the news happened.'
export const COPY = {
  eyebrow: 'Interactive software, security tools and hardware · Arlington, Virginia',
  title1: 'Software you can ',
  title2: 'step inside.',
  skip: 'Skip past the globe',
  scrollHint: 'Scroll to step inside',
  pKicker: 'Perspective · a small live view',
  pHeading: 'Today’s news on a globe',
  aiTitle: 'AI today',
  placeKicker: 'Selected place',
  stories: (n: number) => (n === 1 ? '1 story' : n + ' stories'),
  allPlaces: (n: number) => 'All ' + n + ' places on the globe, as a list',
  topicsLabel: 'Topics',
  turnLabel: 'Turn to',
  miniNote: 'A small live view. Open the full app.',
  openPerspective: 'Open Perspective →',
  statusSample: (date: string) => 'Sample from ' + date + '. Headlines are placeholders until the live feed is switched on.',
  statusFallback: (date: string) => 'Sample from ' + date + '. Live data did not load.',
  statusLoading: 'Loading today’s data…',
  statusLiveP: (time: string, n: number) => 'Updated ' + time + ' · ' + n + ' stories · sources named below',
  statusLiveW: (time: string) => 'Updated ' + time + ' · from Watchtower’s public feed',
  emptyStories: 'No stories in this window.',
  emptyAi: 'No AI stories in this window.',
  wKicker: 'Watchtower',
  wHeading: 'Outages and security flaws',
  downTitle: 'Down right now',
  // Down right now: filled from Watchtower's public status feed (DRAFT, 11 Dec 2026, r2). Counts come from the feed, never from this file.
  downLoading: 'Checking service status…',
  downSummary: (up: number, total: number) => (up === total ? 'All ' + total + ' services up.' : up + ' of ' + total + ' services up'),
  downNone: 'Down: none.',
  downGroup: { outage: 'Down', degraded: 'Degraded', maintenance: 'Maintenance', unknown: 'Unknown' },
  downMore: (n: number) => ' and ' + n + ' more',
  downChecked: (time: string) => 'Checked ' + time + ' · from Watchtower’s public status feed',
  downFail: 'Service status did not load just now.',
  downNoscript: 'Service status needs scripts.',
  exploitedTitle: 'Being exploited now',
  exploitedCountLive: (n: number) => n + ' added to CISA’s exploited list in the last 7 days',
  exploitedCountSample: (n: number) => n + ' added to CISA’s exploited list in the 7 days before this sample',
  exploitedEmpty: 'Nothing on the exploited list right now.',
  todoLabel: 'What to do, for every item above: ',
  openWatchtower: 'Open Watchtower →',
  revealTitle: 'You just used two of my apps.',
  revealText: 'The news on the globe was Perspective. The service status and security flaws are Watchtower.',
  // DRAFT (r2, 11 Dec 2026): replaces the live home's old line, which said every screen on the page is a real capture.
  intro: 'The globe above is a small live version of two of my apps, drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.',
  revealP: 'Perspective case study →',
  revealW: 'Watchtower case study →',
  noscript: 'A real capture of Perspective, the app this globe comes from.',
  globeLabel: 'Globe drawn in code. Every place on it is also in the list below.',
} as const;
