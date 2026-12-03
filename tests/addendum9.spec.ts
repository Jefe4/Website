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
