import { test, expect } from '@playwright/test';

// Addendum 9 item 2: small fixes found on the live site.
test('home: the PenTesting card shows the recorded terminal poster, not the old drawing', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#p5');
  await expect(card.locator('img')).toHaveCount(1);
  await expect(card.locator('img')).toHaveAttribute('src', /pt-terminal-poster/);
  await expect(card.locator('svg[role="img"]')).toHaveCount(0);
  await expect(page.getByText('Illustration', { exact: true })).toHaveCount(0);
});

test('home contact row: the résumé link appears once', async ({ page }) => {
  await page.goto('/');
  const row = page.locator('#contact a[href="/Jeffrey-Gomez-resume.pdf"]');
  await expect(row).toHaveCount(1);
  await expect(row).toHaveText('Download résumé (PDF)');
});

test('/projects: the Swarm cover says "Sample scan" on the card and in its alt text', async ({ page }) => {
  await page.goto('/projects/');
  const card = page.locator('article[data-project="Swarm"]');
  await expect(card.locator('.sc-thumb-cap')).toHaveText('Sample scan');
  await expect(card.locator('img.sc-thumb')).toHaveAttribute('alt', /^Sample scan:/);
});

// Item 5: Ruta is removed everywhere; the project count is 36.
test('Ruta is gone from the data, the pages, the search list and the chat; Go is no longer a skill', async ({ page }) => {
  const portfolio = require('../data/portfolio-data.json') as { projects: { name: string; skills: string[] }[]; skills: { items: string[]; proof: string[]; group: string }[] };
  expect(portfolio.projects.some((p) => p.name === 'Ruta')).toBe(false);
  expect(portfolio.projects).toHaveLength(36);
  expect(JSON.stringify(require('../data/snippets.json'))).not.toMatch(/Ruta|paths\.go/);
  const langs = portfolio.skills.find((g) => g.group === 'Languages')!;
  expect(langs.items).not.toContain('Go');
  expect(langs.proof).toEqual(['Bitácora', 'Mission Control', 'Llave']);
  for (const route of ['/', '/projects/', '/control-room/', '/board/', '/zoom/', '/story/', '/es/', '/one-page/']) {
    await page.goto(route);
    expect((await page.locator('body').innerText()), route).not.toMatch(/\bRuta\b/);
  }
  await page.goto('/projects/');
  await expect(page.locator('article[data-project="Ruta"]')).toHaveCount(0);
  await page.goto('/story/');
  await expect(page.getByText('Bitácora, Llave and Puerta')).toBeVisible();
});

// Item 3: Drone page.
test.describe('/work/drone', () => {
  test('page: reason, evidence strip, clip, simulator sheet; every picture is labelled Simulation', async ({ page }) => {
    await page.goto('/work/drone/');
    await expect(page.getByRole('heading', { name: 'Why I am building it' })).toBeVisible();
    await expect(page.getByText('I want to work on autonomous drones.')).toBeVisible();
    const strip = page.getByRole('region', { name: /Drone simulation results/ }).or(page.locator('[aria-label*="Drone simulation results"]'));
    for (const t of ['100%', '82%', '32%', '4%']) await expect(strip.first()).toContainText(t);
    await expect(page.getByRole('heading', { name: 'From the simulator' })).toBeVisible();
    const items = page.locator('#sheet button, #sheet a').filter({ has: page.locator('img') });
    await expect(items).toHaveCount(7);
    const imgs = page.locator('#sheet img');
    for (let i = 0; i < 7; i++) await expect(imgs.nth(i)).toHaveAttribute('alt', /^Simulation:/);
    await expect(page.locator('#sheet')).toContainText('Simulation ·');
    await expect(page.locator('#clips video')).toHaveCount(0); // nothing loads or plays until Play
    await expect(page.locator('#clips img').first()).toBeVisible();
    await page.locator('#clips').getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.locator('#clips video')).toHaveCount(1);
  });
  test('features appear once: planned items only under "What is not done"', async ({ page }) => {
    const d = (require('../data/portfolio-data.json') as { projects: { name: string; features: { text?: string; name?: string; state: string }[] }[] }).projects.find((p) => p.name === 'Drone')!;
    expect(d.features.length).toBeGreaterThan(0);
    await page.goto('/work/drone/');
    const body = await page.locator('main').innerText();
    const [works, rest] = body.split('What is not done');
    expect(works).toContain('What works so far');
    expect(rest).toBeTruthy();
    for (const f of d.features.filter((x) => x.state === 'planned')) {
      const label = (f.text || f.name) as string;
      expect(works.includes(label), label).toBe(false);
      expect(rest.includes(label), label).toBe(true);
    }
    for (const f of d.features.filter((x) => x.state !== 'planned')) {
      const label = (f.text || f.name) as string;
      expect(rest.includes(label), label).toBe(false);
    }
  });
  test('no outside requests on load', async ({ page }) => {
    const out: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) out.push(r.url()); });
    await page.goto('/work/drone/');
    await page.waitForLoadState('networkidle');
    expect(out).toEqual([]);
  });
});
