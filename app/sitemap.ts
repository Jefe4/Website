import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE = 'https://mynameisjeff.info';
const PATHS = [
  '/', '/match/', '/one-page/', '/projects/', '/how-i-work/', '/story/', '/es/',
  '/for/data-center-it/', '/for/software/', '/for/embedded-hardware/', '/for/aerospace/', '/for/healthcare-tech/', '/for/frontier-ai/',
  '/work/perspective/', '/work/watchtower/', '/work/novum/', '/work/mission-control/', '/work/pentesting/', '/work/surveyor/',
  '/work/quantum-lab/', '/work/commute/', '/work/dog-watchdog/', '/work/drone/', '/work/board-lab/', '/work/health/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: SITE + path }));
}
