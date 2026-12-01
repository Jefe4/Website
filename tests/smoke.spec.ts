import { test, expect, type Page } from '@playwright/test';
import { ROUTES, TOURS } from './routes';

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return errors;
}

for (const route of ROUTES) {
  test(`loads ${route} with no console errors and no outside requests`, async ({ page }) => {
    const errors = watchErrors(page);
    const outside: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1')) outside.push(r.url()); });
    await page.goto(route);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1').first()).toBeVisible();
    expect(errors).toEqual([]);
    expect(outside).toEqual([]);
    await expect(page.locator('body')).not.toContainText('{{');
  });
}

test('threat demo: Play, Next step, Reset, keyboard, stops at 5', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const demo = page.locator('#demo');
  await expect(demo).toContainText('Concept simulation');
  const status = demo.getByText(/^Step \d of 5$/);
  await expect(status).toHaveText('Step 0 of 5');
  await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 1 of 5');
  await expect(demo).toContainText('Watchtower: new vulnerability published.');
  await demo.getByRole('button', { name: 'Reset' }).click();
  await expect(status).toHaveText('Step 0 of 5');
  // keyboard only: focus Play and press Enter
  const play = demo.getByRole('button', { name: 'Play' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Step 1 of 5');
  await expect(demo.getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.clock.runFor(2400);
  await expect(status).toHaveText('Step 2 of 5');
  await page.clock.runFor(2400 * 5);
  await expect(status).toHaveText('Step 5 of 5');
  await expect(demo.getByRole('button', { name: 'Replay' })).toBeVisible();
  await expect(demo).toContainText('Fix is waiting for your approval.');
});

test('control room: filter dims to 22% and units open one at a time', async ({ page }) => {
  await page.goto('/control-room/');
  const status = page.getByRole('status');
  await expect(status).toHaveText('showing 39 of 39 units');
  const units = page.locator('button[aria-expanded]');
  await expect(units).toHaveCount(39);
  await expect(units.first()).toHaveAttribute('aria-expanded', 'true');
  const live = page.getByRole('button', { name: /^Live/ });
  await live.click();
  await expect(live).toHaveAttribute('aria-pressed', 'true');
  await expect(status).toHaveText('showing 3 of 39 units');
  const novum = page.getByRole('button', { name: /^U03 Novum Working build/ });
  const dimmed = () => novum.evaluate((el) => {
    let n: HTMLElement | null = el as HTMLElement;
    while (n) { if (getComputedStyle(n).opacity !== '1') return getComputedStyle(n).opacity; n = n.parentElement; }
    return '1';
  });
  await expect.poll(dimmed).toBe('0.22');
  await page.getByRole('button', { name: /^All/ }).click();
  await expect(status).toHaveText('showing 39 of 39 units');
  // keyboard: open Novum, first unit closes
  await novum.focus();
  await page.keyboard.press('Enter');
  await expect(novum).toHaveAttribute('aria-expanded', 'true');
  await expect(units.first()).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Space');
  await expect(novum).toHaveAttribute('aria-expanded', 'false');
});

test('projects: plain/technical switch, default Both', async ({ page }) => {
  await page.goto('/projects/');
  const plainLine = page.getByText('A calm way to follow world news: a 3D globe', { exact: false }).first();
  const techLine = page.getByText('Electron and React desktop app with a web build on Vercel', { exact: false }).first();
  const both = page.getByRole('button', { name: 'Both' });
  await expect(both).toHaveAttribute('aria-pressed', 'true');
  await expect(plainLine).toBeVisible();
  await expect(techLine).toBeVisible();
  await page.getByRole('button', { name: 'Plain words' }).click();
  await expect(techLine).toBeHidden();
  await expect(plainLine).toBeVisible();
  const tech = page.getByRole('button', { name: 'Technical detail' });
  await tech.focus();
  await page.keyboard.press('Enter');
  await expect(plainLine).toBeHidden();
  await expect(techLine).toBeVisible();
  await expect(tech).toHaveAttribute('aria-pressed', 'true');
});

test('zoom: advances through six scenes and starts over', async ({ page }) => {
  await page.goto('/zoom/');
  const status = page.getByText(/^Project \d of 6$/);
  await expect(status).toHaveText('Project 1 of 6');
  const zoomIn = page.getByRole('button', { name: 'Zoom in →' });
  await zoomIn.click();
  await expect(status).toHaveText('Project 2 of 6', { timeout: 3000 });
  await zoomIn.focus();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Project 3 of 6', { timeout: 3000 });
  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(status).toHaveText('Project 1 of 6');
});

for (const [route, n] of Object.entries(TOURS)) {
  test(`tour on ${route}: Next and Back wrap around`, async ({ page }) => {
    await page.goto(route);
    const status = page.getByText(new RegExp(`^\\d of ${n}$`));
    await expect(status).toHaveText(`1 of ${n}`);
    const shown = () => page.locator('img').evaluateAll((imgs) => imgs.filter((i) => getComputedStyle(i).display !== 'none' && i.closest('[aria-live], section')).length);
    expect(await shown()).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await expect(status).toHaveText(`${n} of ${n}`);
    const next = page.getByRole('button', { name: 'Next', exact: true });
    await next.focus();
    await page.keyboard.press('Enter');
    await expect(status).toHaveText(`1 of ${n}`);
    await page.keyboard.press('Enter');
    await expect(status).toHaveText(`2 of ${n}`);
  });
}

test('contact is a mailto link with the chosen address', async ({ page }) => {
  await page.goto('/');
  const send = page.locator('#contact').getByRole('link', { name: 'Send message' });
  await expect(send).toHaveAttribute('href', 'mailto:jefebot0@gmail.com');
  await page.locator('#c-name').fill('Ada');
  await page.locator('#c-msg').fill('Hello');
  await send.focus();
  await expect(send).toHaveAttribute('href', /^mailto:jefebot0@gmail\.com\?subject=Portfolio%20note%20from%20Ada&body=Hello/);
});

test('reduced motion turns transitions and animations off', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/zoom/');
  await page.getByRole('button', { name: 'Zoom in →' }).click();
  await expect(page.getByText(/^Project \d of 6$/)).toHaveText('Project 2 of 6', { timeout: 300 });
  const moving = await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => {
    const s = getComputedStyle(e);
    return (s.transitionDuration.split(',').some((d) => parseFloat(d) > 0) || (s.animationName !== 'none' && parseFloat(s.animationDuration) > 0));
  }).length);
  expect(moving).toBe(0);
  await page.goto('/control-room/');
  const anim = await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).animationName !== 'none').length);
  expect(anim).toBe(0);
  await ctx.close();
});

test('no résumé, #ask or source-code links ship', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of hrefs) {
      expect(h, route).not.toMatch(/\.pdf|_blob|#ask$|github\.com\/jefe4\/./i);
    }
    await expect(page.locator('#ask')).toHaveCount(0);
  }
});
