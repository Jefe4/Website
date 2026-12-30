export const ROUTES = [
  '/', '/control-room/', '/board/', '/zoom/', '/projects/', '/how-i-work/',
  '/work/perspective/', '/work/watchtower/', '/work/novum/', '/work/mission-control/', '/work/mission-control/office/',
  '/work/pentesting/', '/work/surveyor/', '/work/quantum-lab/', '/work/commute/', '/work/dog-watchdog/', '/work/drone/', '/work/radar/', '/work/gamecast/', '/work/health/', '/work/swarm/', '/work/automation/', '/work/anchor/', '/work/human-os/', '/work/grid-down/', '/work/supply/', '/work/publish-kit/', '/work/iron-brief/', '/work/decompiler-desk/', '/work/board-lab/', '/work/cell-explorer/',
  '/story/', '/es/', '/one-page/', '/match/', '/for/data-center-it/', '/for/software/', '/for/embedded-hardware/', '/for/aerospace/', '/for/healthcare-tech/', '/for/frontier-ai/',
];
// Dark mode applies everywhere except the control room (already dark) and the print sheet.
export const THEMED = ROUTES.filter((r) => r !== '/control-room/' && r !== '/one-page/');
export const TOURS: Record<string, number> = {
  '/work/perspective/': 5, '/work/novum/': 3,
};
// External links the brief allows: the two live projects (and the Perspective Mac page),
// 6starswanted.com, github.com/jefe4 and Jeffrey's LinkedIn profile (Addendum 4). Prompt Builder is now hosted at /prompt-builder/ (Addendum 1),
// so no claude.ai address is allowed.
export const EXTERNAL_ALLOW = [
  /^https:\/\/perspective-web-azure\.vercel\.app\/?$/,
  /^https:\/\/perspective-mac\.vercel\.app\/?$/,
  /^https:\/\/watchtower-web-rust\.vercel\.app\/?$/,
  /^https:\/\/commute-dmv\.vercel\.app\/?$/,
  /^https:\/\/quantum-lab-phi\.vercel\.app\/?$/,
  // New projects, Dec 23: public web previews for Anchor, Human OS, Quotes and Podcasts (exact URLs only).
  /^https:\/\/anchor-preview\.vercel\.app\/?$/,
  /^https:\/\/human-os-preview\.vercel\.app\/?$/,
  /^https:\/\/quotes-preview\.vercel\.app\/?$/,
  /^https:\/\/podcasts-preview\.vercel\.app\/?$/, 
  /^https:\/\/6starswanted\.com\/?$/,
  /^https:\/\/github\.com\/jefe4\/?$/,
  /^https:\/\/www\.linkedin\.com\/in\/jeffrey-gomez-961520169\/?$/, // Addendum 4
  // Addendum 9 item 6: Radar page. Sources of three real findings, and credit for the open-source projects behind the planned ideas (exact URLs only).
  /^https:\/\/releases\.electronjs\.org\/releases\.json$/,
  /^https:\/\/osv\.dev\/vulnerability\/GHSA-7hp6-4w63-5g45$/,
  /^https:\/\/github\.com\/mrdoob\/three\.js\/releases\/tag\/r187$/,
  /^https:\/\/github\.com\/google\/osv-scanner$/,
  /^https:\/\/github\.com\/JakeWharton\/dependency-watch$/,
  /^https:\/\/github\.com\/electron\/release-status$/,
  /^https:\/\/github\.com\/corrancho\/npm-security-mcp$/,
  /^https:\/\/releasealert\.dev\/$/,
  /^https:\/\/github\.com\/mvanhorn\/last30days-skill$/,
  // Mission Control office styles: the sources cited for the six world office styles (exact URLs only).
  /^https:\/\/www\.haradaeigo\.com\/japanese-culture\/en\/island-desks$/,
  /^https:\/\/officeprinciples\.com\/insights\/scandinavian-interior-design-modern-workplace-benefits$/,
  /^https:\/\/en\.wikipedia\.org\/wiki\/Office_landscape$/,
  /^https:\/\/www\.wired\.com\/2014\/04\/how-offices-accidentally-became-hellish-cubicle-farms\/$/,
  /^https:\/\/en\.wikipedia\.org\/wiki\/Olivetti$/,
  /^https:\/\/whc\.unesco\.org\/en\/list\/1538$/,
  /^https:\/\/en\.wikipedia\.org\/wiki\/Siheyuan$/,
  /^https:\/\/www\.referchina\.com\/2019\/08\/from-office-desks-to-public-parks_96\.html$/,
  /^mailto:jeffgomez4010@gmail\.com(\?.*)?$/,
];

// Prompt Builder (Addenda 1 and 3) is a copied, unchanged HTML file (not a Next route).
export const PROMPT_BUILDER = '/prompt-builder/';
// Addendum 3 (v0.3): no font exception any more. /prompt-builder/ is under the same zero-outside-requests rule,
// the Google Fonts scan, the axe gate (light and dark: the file has its own dark scheme) and the no-sideways-scroll check.
// Workflow Bench (Addendum 8, release 1) is a copied, unchanged HTML file at /workflow-bench/, under the same rules as Prompt Builder.
export const WORKFLOW_BENCH = '/workflow-bench/';
export const WORKFLOW_BENCH_SHA256 = 'f2e8a4a77605b8745c3848571bf3c7cb6df1f1336018a75a31b0dcf7f1e04c75';
export const ALL_PAGES = [...ROUTES, PROMPT_BUILDER, WORKFLOW_BENCH];
export const ALL_THEMED = [...THEMED, PROMPT_BUILDER, WORKFLOW_BENCH];
export const PROMPT_BUILDER_SHA256 = 'a9de70600ed2aa7fe2084443eb1252b02838d3a8bc043715e4aa31da0c3bb474';

// Addendum 6: the public résumé, from public/. Phone number removed 2026-12-01 at Jeffrey's request; gym title changed from '&' to 'and' 2026-12-08 (RES-12) to match the site.
// 2026-12-13: regenerated from data/resume/resume.html by scripts/resume-pdf.mjs with the new contact address jeffgomez4010@gmail.com (wording otherwise unchanged).
// 2026-12-17: Google Data Center Technician III version, regenerated from data/resume/resume.html (Approved: Jeffrey 2026-12-17 10:12 ET Resume chat).
export const RESUME_PATH = '/Jeffrey-Gomez-resume.pdf';
export const RESUME_SHA256 = '6d07e683746b0299d569df8096d853e47236ae2a2a0c8ef38f660ea65b0013da';
export const RESUME_BYTES = 109246;
