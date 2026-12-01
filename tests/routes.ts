export const ROUTES = [
  '/', '/control-room/', '/board/', '/zoom/', '/projects/', '/how-i-work/',
  '/work/perspective/', '/work/watchtower/', '/work/novum/', '/work/mission-control/',
  '/work/pentesting/', '/work/quantum-lab/',
  '/story/', '/es/', '/one-page/',
];
// Dark mode applies everywhere except the control room (already dark) and the print sheet.
export const THEMED = ROUTES.filter((r) => r !== '/control-room/' && r !== '/one-page/');
export const TOURS: Record<string, number> = {
  '/work/perspective/': 5, '/work/watchtower/': 4, '/work/novum/': 3, '/work/mission-control/': 3,
};
// External links the brief allows: the two live projects (and the Perspective Mac page),
// 6starswanted.com and github.com/jefe4. Prompt Builder is now hosted at /prompt-builder/ (Addendum 1),
// so no claude.ai address is allowed.
export const EXTERNAL_ALLOW = [
  /^https:\/\/perspective-web-azure\.vercel\.app\/?$/,
  /^https:\/\/perspective-mac\.vercel\.app\/?$/,
  /^https:\/\/watchtower-web-rust\.vercel\.app\/?$/,
  /^https:\/\/6starswanted\.com\/?$/,
  /^https:\/\/github\.com\/jefe4\/?$/,
  /^mailto:jefebot0@gmail\.com(\?.*)?$/,
];

// Addendum 1: Prompt Builder is a copied, unchanged HTML file (not a Next route).
export const PROMPT_BUILDER = '/prompt-builder/';
// The one exception Jeffrey approved (2026-12-01 8:18 AM ET): the file's own Google Fonts stylesheet,
// on /prompt-builder/ only, plus the font files that stylesheet loads. Nothing else, and on no other route.
export const PROMPT_BUILDER_FONT_CSS =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=IBM+Plex+Mono:wght@400;500&display=swap';
export const PROMPT_BUILDER_ALLOWED_REQUESTS = [
  (u: string, type: string) => u === PROMPT_BUILDER_FONT_CSS && type === 'stylesheet',
  // Google serves the files as /s/<family>/...woff2 or /l/font?kit=...; either way they must be fonts from fonts.gstatic.com.
  (u: string, type: string) => type === 'font' && /^https:\/\/fonts\.gstatic\.com\/(s|l)\//.test(u),
];
