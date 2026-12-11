// Space home: the production guard (r2 11 Dec 2026, r3 same day). My own code. Server side only, runs while the pages are built.
// A production build must never publish sample or placeholder text in the hero. "Production" is decided exactly as
// scripts/check-placeholders.mjs decides it: VERCEL_ENV=production or VERCEL_GIT_COMMIT_REF=main. There is no switch that
// turns this off; local builds, previews and the Playwright gate builds do not set those two variables ("test mode").
//
// r3: the hero now renders no sample at all, so SpaceHero passes an empty list and the guard lets the build through because
// there is nothing to refuse, not because the check was loosened. Any future part of the hero that renders sample or
// placeholder text must add its name to that list, and a production build then fails with this error. The built pages are
// checked separately, after the build, by scripts/check-placeholders.mjs (lowercase bracket text, the data-feed-*="sample"
// marker, LIVE_FEEDS = false), so declaring nothing while rendering a sample is caught there too.
export function isProtectedBuild(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_GIT_COMMIT_REF === 'main' || env.VERCEL_ENV === 'production';
}

export function assertNoSampleInProduction(
  sampleParts: readonly string[],
  env: Record<string, string | undefined> = process.env,
): void {
  if (isProtectedBuild(env) && sampleParts.length > 0) {
    throw new Error(
      'Space home guard: this is a production build (VERCEL_ENV=production or VERCEL_GIT_COMMIT_REF=main) and the hero would publish sample text for: ' +
        sampleParts.join(', ') +
        '. Replace it with real data, or remove it from the page, before a production build.',
    );
  }
}
