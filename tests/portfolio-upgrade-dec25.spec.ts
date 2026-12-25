import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const FRESH_12 = [
  'Perspective', 'Watchtower', 'Quantum lab', 'Commute', '6StarsWanted',
  'Quotes', 'Podcasts', 'Anchor', 'Human OS', 'Novum', 'Board Lab', 'Mission Control',
];

test('upgraded globe: denser desktop dots and lazy self-hosted 110m TopoJSON borders', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const ge = page.locator('section.ge');
  await expect.poll(async () => Number((await ge.getAttribute('data-ge-dots')) ?? '0')).toBeGreaterThan(15000);
  await expect.poll(async () => await ge.getAttribute('data-ge-detail')).toBe('1');
});

test('Resonance vertical-snap showcase on /: approved copy, CSS scroll-snap, controls, and excluded from /previous-home/', async ({ page }) => {
  await page.goto('/');
  const sec = page.locator('#resonance-showcase');
  await expect(sec).toBeVisible();
  await expect(sec).toContainText('One quote a swipe, the way Resonance does it.');
  await expect(sec).toContainText('Resonance is the phone web version of my Quotes app.');
  const snapType = await sec.locator('.res-feed').evaluate((el) => getComputedStyle(el).scrollSnapType);
  expect(snapType).toContain('y');
  expect(snapType).toContain('mandatory');
  await expect(sec.locator('.res-slot')).toHaveCount(5);
  await expect(sec.locator('[data-res-counter]')).toHaveText('1/5');
  await sec.getByRole('button', { name: /Next/ }).click();
  await expect(sec.locator('[data-res-counter]')).toHaveText('2/5');
  await expect(sec.locator('[data-res-source]')).toContainText('Charles Eames');
  await expect(sec.locator('a[href="https://quotes-preview.vercel.app"]')).toBeVisible();
  await page.goto('/previous-home/');
  await expect(page.locator('#resonance-showcase')).toHaveCount(0);
});

test('/projects/ Layout A: uniform 16:10 frames, full-width row drawer on desktop without stretching neighbors, Escape closes, and axe clean', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects/');
  await expect(page.locator('main')).toContainText('Grouped by field, one frame size, details on demand.');
  for (const name of FRESH_12) {
    const img = page.locator('article[data-project="' + name + '"] img.sc-thumb');
    await expect(img, name).toHaveCount(1);
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
  const grid = page.locator('#embedded .la-grid');
  const cards = grid.locator('article.la-card');
  const c0Before = (await cards.nth(0).boundingBox())!;
  const c1Before = (await cards.nth(1).boundingBox())!;
  const btn = cards.nth(0).locator('button.la-det-btn');
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  const drawerId = await btn.getAttribute('aria-controls');
  const drawer = page.locator('#' + drawerId);
  await expect(drawer).toBeVisible();
  const gBox = (await grid.boundingBox())!;
  const dBox = (await drawer.boundingBox())!;
  const c0After = (await cards.nth(0).boundingBox())!;
  const c1After = (await cards.nth(1).boundingBox())!;
  expect(Math.abs(dBox.width - gBox.width)).toBeLessThan(4);
  expect(Math.abs(c0After.height - c0Before.height)).toBeLessThan(4);
  expect(Math.abs(c1After.height - c1Before.height)).toBeLessThan(4);
  expect(dBox.y).toBeGreaterThanOrEqual(c0After.y + c0After.height - 2);
  const axe = await new AxeBuilder({ page }).analyze();
  const bad = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(bad).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(drawer).toHaveCount(0);
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
});