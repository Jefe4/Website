// Space home: every visible string in one place (11 Dec 2026, r3). The hero shows no live data and makes no outside request,
// so nothing here claims a feed, a sample or "live". Wording marked r3 was changed on 11 Dec 2026 after Jeffrey removed the
// live parts of the hero ("Ok remove the live stats portion", 10:45 AM ET); the headline, eyebrow, roles line and calls to
// action are the live home's own words, unchanged. If a live feed ever comes back, its wording is added here with it.
export const COPY = {
  eyebrow: 'Interactive software, security tools and hardware · Arlington, Virginia',
  title1: 'Software you can ',
  title2: 'step inside.',
  skip: 'Skip past the globe',
  scrollHint: 'Scroll to step inside',
  // r3: the two app steps now describe the apps in the site's own words ("world news on a globe", "outages and security news").
  pKicker: 'Perspective',
  pHeading: 'World news on a globe',
  pTitle: 'Perspective',
  pText: 'A news app built around a 3D globe, with regional maps.',
  turnTitle: 'Turn the globe',
  turnLabel: 'Turn to',
  openPerspective: 'Open Perspective →',
  wKicker: 'Watchtower',
  wHeading: 'Outages and security news',
  wTitle: 'Watchtower',
  wText: 'A public site for service outages and security news.',
  moreTitle: 'Take a look',
  openWatchtower: 'Open Watchtower →',
  revealTitle: 'Two apps I built.',
  revealText: 'Perspective puts world news on a globe. Watchtower tracks outages and security news. Both are public, and each has a case study.',
  intro: 'The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.',
  revealP: 'Perspective case study →',
  revealW: 'Watchtower case study →',
  noscript: 'A real capture of Perspective, a news app I built around a globe.',
  globeLabel: 'Globe drawn in code. Drag to turn it.',
} as const;
