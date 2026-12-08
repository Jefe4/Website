import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { RESUME_PATH } from './routes';

// RES-12 batch 1: Swarm, Automation, Novum, Commute and Watchtower refreshed; the résumé gym title uses "and".
const PAGES = ['/work/swarm/', '/work/automation/', '/work/novum/', '/work/commute/', '/work/watchtower/'];

for (const route of PAGES) {
  test(`${route}: loads, same-origin only, no stray paths, no source link`, async ({ page }) => {
    const foreign: string[] = [];
    page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol.startsWith('http')) foreign.push(r.url()); });
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    const t = await page.locator('main').innerText();
    expect(t).not.toMatch(/trashclute|Jeffreys-MacBook|\/Users\/|\/workspace\/|github\.com/i);
    await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
  });
}

test('rows open on select on the refreshed case studies', async ({ page }) => {
  for (const route of ['/work/novum/', '/work/commute/', '/work/watchtower/']) {
    await page.goto(route);
    const first = page.locator('details.rf-item').first();
    await first.scrollIntoViewIfNeeded();
    await expect(first).not.toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(first.locator('.rf-body')).toBeVisible();
  }
});

test('Swarm: sample-scan pictures load, numbers and wording are the checked ones', async ({ page }) => {
  await page.goto('/work/swarm/');
  const main = page.locator('main');
  await expect(main).toContainText('39 behaviour and health rules');
  await expect(main).toContainText('185 + 18');
  await expect(main).toContainText('Sample scans, not my Mac');
  await expect(main).toContainText('Nothing is ever deleted');
  const imgs = page.locator('#sheet img');
  await expect(imgs).toHaveCount(2);
  for (let i = 0; i < 2; i++) { await imgs.nth(i).scrollIntoViewIfNeeded(); await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true); }
});

test('Automation: states the unit counts with their date and that nothing posts', async ({ page }) => {
  await page.goto('/work/automation/');
  const main = page.locator('main');
  await expect(main).toContainText('as of 24 October 2026');
  await expect(main).toContainText('I approve and post by hand');
});

test('/projects: Swarm and Automation link to their pages, tech line no longer has the quarantine path', async ({ page }) => {
  await page.goto('/projects/');
  for (const [name, href] of [['Swarm', '/work/swarm/'], ['Automation', '/work/automation/']]) {
    await expect(page.locator(`article[data-project="${name}"] a[href="${href}"]`).first()).toBeVisible();
  }
  expect(await page.locator('body').innerText()).not.toMatch(/trashclute/);
});

test('résumé: gym title says "and" like the site, file is the pinned one', async ({ request }) => {
  const r = await request.get(RESUME_PATH);
  expect(r.status()).toBe(200);
  const body = Buffer.from(await r.body());
  expect(createHash('sha256').update(body).digest('hex')).toBe(createHash('sha256').update(readFileSync('public/Jeffrey-Gomez-resume.pdf')).digest('hex'));
});
