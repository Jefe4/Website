// Space home: every visible string in one place (11 Dec 2026). The hero shows no live data and makes no outside request.
// r4: the globe is not a view of any app, so no hero line names Perspective or Watchtower.
// The headline, eyebrow, roles line and calls to action are the live home's own words, unchanged.
export const COPY = {
  eyebrow: 'Interactive software, security tools and hardware · Arlington, Virginia',
  title1: 'Software you can ',
  title2: 'step inside.',
  skip: 'Skip past the globe',
  scrollHint: 'Scroll to step inside',
  intro: 'The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.',
  // DRAFT (Phase 1, 11 Dec 2026): the honest line under the hero from DESIGN-layered-scenes.md. Not approved yet.
  // Split in two so Standard, which shows no generated scene, can hide the first sentence and keep the two that are true for it.
  scenesGen: 'Background scenes are generated.',
  scenesTrue: 'The globe is drawn in code. Every app screen is a real capture.',
  // The roles line (live home wording). Liquid shows it under the hero; Standard r3 shows it in the "What I am open to" column.
  roles: 'Open to roles in embedded and hardware, AI and software engineering, security and infrastructure · Arlington, Virginia · Open to onsite, hybrid and remote · can start within a few weeks',
  // DRAFT (Standard r3, 13 Dec 2026, Claude's review r2 wording): the caption on Standard's hero recording. Not approved yet.
  videoCaption: 'Screen recording of Perspective, an app I built.',
} as const;
