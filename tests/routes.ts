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
// 6starswanted.com, the Prompt Builder link and github.com/jefe4.
export const EXTERNAL_ALLOW = [
  /^https:\/\/perspective-web-azure\.vercel\.app\/?$/,
  /^https:\/\/perspective-mac\.vercel\.app\/?$/,
  /^https:\/\/watchtower-web-rust\.vercel\.app\/?$/,
  /^https:\/\/6starswanted\.com\/?$/,
  /^https:\/\/claude\.ai\/artifact\/GoHJphWe1PBj7H5B77zqRx$/,
  /^https:\/\/github\.com\/jefe4\/?$/,
  /^mailto:jefebot0@gmail\.com(\?.*)?$/,
];
