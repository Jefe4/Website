import { test, expect } from '@playwright/test';

// Addendum 10: Quantum lab page matches the live light-design app.
const LIVE = 'https://quantum-lab-phi.vercel.app';

test.describe('Quantum lab refresh', () => {
  test('page: what it does, four live-site pictures, hero is lab 2 at the CNOT step', async ({ page }) => {
    await page.goto('/work/quantum-lab/');
    await expect(page.getByRole('heading', { name: 'What it does' })).toBeVisible();
    for (const t of ['Guided labs', 'Circuit editor', 'Gallery', 'Interference Bench', 'Compare', 'Σ Sheet', 'Print', 'Optional local tutor']) {
      await expect(page.locator('#does')).toContainText(t);
    }
    await expect(page.getByRole('heading', { name: 'What it looks like' })).toBeVisible();
    const imgs = page.locator('#sheet img');
    await expect(imgs).toHaveCount(4);
    await expect(imgs.nth(0)).toHaveAttribute('alt', /lab 2 of 82.*CNOT/i);
    await expect(imgs.nth(1)).toHaveAttribute('alt', /circuit editor/i);
    await expect(imgs.nth(2)).toHaveAttribute('alt', /Gallery/i);
    await expect(imgs.nth(3)).toHaveAttribute('alt', /Interference Bench/i);
    const hero = page.locator('.d2178183 img').first();
    await expect(hero).toHaveAttribute('src', /quantum-lab-circuit-1440/);
    await expect(hero).toHaveAttribute('width', '1440');
    await expect(hero).toHaveAttribute('height', '900');
    await expect(hero).toHaveAttribute('alt', /lab 2 of 82.*CNOT/i);
    await expect(page.getByRole('link', { name: /Open the live site/ })).toHaveAttribute('href', LIVE);
    const body = await page.locator('main').innerText();
    expect(body).toContain('763');
    expect(body).not.toMatch(/kalshi|betting|sportsbook|slatescores?|collaborat/i);
  });

  test('only the approved Quantum live host is linked, and the cover on /projects and home is the new lab-2 shot', async ({ page }) => {
    for (const route of ['/work/quantum-lab/', '/', '/projects/', '/control-room/', '/es/', '/one-page/']) {
      await page.goto(route);
      const hrefs = await page.locator('a[href^="http"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs.filter((h) => /quantum/i.test(h))) {
        expect(h, route + ' ' + h).toMatch(/^https:\/\/quantum-lab-phi\.vercel\.app\/?$/);
      }
    }
    await page.goto('/projects/');
    const card = page.locator('article[data-project="Quantum lab"]');
    await expect(card.locator('img.sc-thumb')).toHaveAttribute('src', /quantum-lab-circuit-640/);
    await expect(card.locator('img.sc-thumb')).toHaveAttribute('alt', /Superposition with H/i);
    await page.goto('/');
    // 17 Dec 2026: the See all grid in #work also has a (decorative) Quantum lab thumbnail, so look at the featured tile
    await expect(page.locator('#work article img[src*="quantum-lab-circuit"]')).toHaveAttribute('alt', /lab 2 of 82.*CNOT/i);
  });

  test('no outside requests on load of the case page', async ({ page }) => {
    const out: string[] = [];
    page.on('request', (r) => { if (!/^(http:\/\/(127\.0\.0\.1|localhost)|data:)/.test(r.url())) out.push(r.url()); });
    await page.goto('/work/quantum-lab/');
    await page.waitForLoadState('networkidle');
    expect(out).toEqual([]);
  });
});
