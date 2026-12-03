import { test, expect } from '@playwright/test';
import projects from '../data/projects.json';
import { ROUTES } from './routes';

// Showcase slice 1, step 4: thumbnails on the featured /projects cards, the two stale links in
// projects.json, and the Perspective page's lazy fourth picture (it loads when scrolled to).
test('/projects: all eight featured cards have a real thumbnail', async ({ page }) => {
  await page.goto('/projects/');
  const featured = page.locator('article').filter({ has: page.locator('.sc-thumb') });
  await expect(featured).toHaveCount(8);
  await expect(page.locator('article').filter({ hasText: 'Quantum lab' }).locator('img')).toHaveCount(1);
  await expect(page.locator('article').filter({ hasText: 'Commute' }).locator('img')).toHaveCount(1);
  for (const img of await page.locator('.sc-thumb').all()) { await img.scrollIntoViewIfNeeded(); await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true); }
});

test('projects.json: every internal link is a real route', async () => {
  for (const p of projects.projects) for (const l of p.links) {
    if (!l.href.startsWith('/')) continue;
    const route = l.href.endsWith('/') ? l.href : `${l.href}/`;
    expect([...ROUTES, '/prompt-builder/', '/workflow-bench/'], `${p.name}: ${l.href}`).toContain(route);
  }
});

test('Perspective: the fourth "What it does" picture loads once scrolled to', async ({ page }) => {
  await page.goto('/work/perspective/');
  const img = page.locator('img[alt="Graph of AI labs, topics and papers connected by lines"]').last();
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
});

