import { test, expect } from '@playwright/test';

// Addendum 13: picture history with a then / now compare, and the frozen Classic copy at /classic/.
const HISTORY: [string, number, number][] = [
  ['/work/novum/', 3, 0],
  ['/work/mission-control/', 4, 1],
  ['/work/watchtower/', 4, 2],
  ['/work/quantum-lab/', 4, 1],
];

for (const [route, items, compares] of HISTORY) {
  test(`${route}: dated history strip with ${items} real pictures and ${compares} then / now compare(s)`, async ({ page }) => {
    await page.goto(route);
    const sec = page.locator('section#history');
    await expect(sec.getByRole('heading', { level: 2, name: 'How it looked over time' })).toBeVisible();
    await expect(sec.locator('.hi-item')).toHaveCount(items);
    const dates = await sec.locator('.hi-item time').evaluateAll((els) => els.map((e) => e.getAttribute('datetime')));
    expect(dates.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d || ''))).toBe(true);
    expect([...dates].sort()).toEqual(dates); // oldest first
    for (const img of await sec.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
      expect(await img.getAttribute('alt')).toBeTruthy();
      expect(await img.getAttribute('src')).toMatch(/^\/assets\/history\//);
    }
    await expect(sec.locator('input[type="range"]')).toHaveCount(compares);
  });
}

test('then / now compare works from the keyboard and moves the clip', async ({ page }) => {
  await page.goto('/work/mission-control/');
  const range = page.locator('#history input[type="range"]');
  await range.scrollIntoViewIfNeeded();
  await expect(range).toHaveAttribute('aria-label', /Compare: slide right to show more of 30 Nov 2026, left to show more of 2 Dec 2026/);
  await range.focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await expect(range).toHaveValue('55');
  await expect(page.locator('#history .tnw-then')).toHaveAttribute('style', /inset\(0px? 45% 0px? 0px?\)/);
  await page.keyboard.press('Home');
  await expect(range).toHaveValue('0');
  await page.keyboard.press('End');
  await expect(range).toHaveValue('100');
});

test('then / now falls back to two still pictures under reduced motion and without scripting', async ({ browser }) => {
  for (const opts of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    await page.goto('/work/watchtower/');
    await expect(page.locator('#history input[type="range"]')).toHaveCount(0);
    await expect(page.locator('#history .tnw-pair')).toHaveCount(2);
    await expect(page.locator('#history .tnw-pair').first().locator('figure')).toHaveCount(2);
    await ctx.close();
  }
});

test('every page of the new site has one "Earlier version" link to /classic/, and is indexable', async ({ page }) => {
  for (const route of ['/', '/projects/', '/work/novum/', '/es/', '/one-page/']) {
    await page.goto(route);
    const link = page.getByRole('link', { name: 'Earlier version' });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', '/classic/');
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  }
});

for (const route of ['/classic/', '/classic/projects/', '/classic/work/novum/', '/classic/work/board-lab/', '/classic/es/', '/classic/workflow-bench/', '/classic/prompt-builder/']) {
  test(`${route}: Classic banner, noindex, and nothing leads out to the new site but the banner`, async ({ page }) => {
    const outside: string[] = [];
    page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && !u.pathname.startsWith('/classic/')) outside.push(u.pathname); });
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    const banner = page.locator('.classic-banner');
    await expect(banner).toHaveCount(1);
    await expect(banner).toContainText('You are viewing the earlier version of this site.');
    await expect(banner.getByRole('link', { name: 'Go to the new version.' })).toHaveAttribute('href', '/');
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
    const hrefs = await page.locator('a[href^="/"]:not(.classic-banner a)').evaluateAll((els) => els.map((e) => e.getAttribute('href') || ''));
    expect(hrefs.filter((h) => !h.startsWith('/classic/'))).toEqual([]);
    const srcs = await page.locator('[src^="/"], link[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('src') || e.getAttribute('href') || ''));
    expect(srcs.filter((s) => !s.startsWith('/classic/'))).toEqual([]);
    await page.waitForLoadState('networkidle');
    expect(outside).toEqual([]);
  });
}

test('Classic is the frozen site: no Addendum 12 or 13 sections inside it', async ({ page }) => {
  await page.goto('/classic/work/board-lab/');
  await expect(page.locator('#depth, #clip, #history, .site-earlier')).toHaveCount(0);
  await expect(page.locator('main')).toContainText('Board Lab');
});
