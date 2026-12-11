// Space home: the production guard (r2, 11 Dec 2026). My own code. Server side only, runs while the pages are built.
// The hero ships a dated sample with bracketed placeholder text ("[sample AI headline 1]") for local work and tests.
// A production build must never publish that. "Production" is decided exactly as scripts/check-placeholders.mjs decides it:
// VERCEL_ENV=production or VERCEL_GIT_COMMIT_REF=main. There is no switch that turns this off on a production build;
// local builds, previews and the Playwright gate builds simply do not set those two variables (that is "test mode").
import { LIVE_FEEDS } from './feeds';

export function isProtectedBuild(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_GIT_COMMIT_REF === 'main' || env.VERCEL_ENV === 'production';
}

export function assertNoSampleInProduction(env: Record<string, string | undefined> = process.env): void {
  if (isProtectedBuild(env) && !LIVE_FEEDS) {
    throw new Error(
      'Space home guard: this is a production build (VERCEL_ENV=production or VERCEL_GIT_COMMIT_REF=main) and LIVE_FEEDS is false in lib/space/feeds.ts, ' +
        'so the hero would publish the dated sample with its placeholder text. Turn the live feeds on (and remove the sample from the page) before a production build.',
    );
  }
}

