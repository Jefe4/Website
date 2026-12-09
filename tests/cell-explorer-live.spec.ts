import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The Cell Explorer app is a static build at /work/cell-explorer/app/ (scripts/cell-explorer/README.md).
const APP = '/work/cell-explorer/app/';

function watch(page: Page) {
  const outside: string[] = [], failed: string[] = [], errors: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.host !== '127.0.0.1:4174') outside.push(r.url()); });
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return { outside, failed, errors };
}

test('case study: a clear "Open the 3D explorer" link, reachable by keyboard', async ({ page }) => {
  await page.goto('/work/cell-explorer/');
  const link = page.getByRole('link', { name: /Open the 3D explorer/ });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute('href', APP);
  await link.focus();
  await expect(link).toBeFocused();
  await expect(page.getByRole('link', { name: 'Credits and licenses' })).toHaveAttribute('href', APP + 'credits.html');
  await expect(page.locator('#try-h')).toHaveText('Try it yourself');
});

test('app: loads with WebGL, no outside requests, no failed requests, no errors', async ({ page }) => {
  const w = watch(page);
  const res = await page.goto(APP);
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: 'Cell Explorer' })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(1);
  await expect(page.locator('.nogl')).toHaveCount(0);
  await expect(page.getByText('Research and education only — not medical advice.')).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(w.outside).toEqual([]);
  expect(w.failed).toEqual([]);
  expect(w.errors.filter((e) => !/THREE\.Clock|deprecated/i.test(e))).toEqual([]);
});

test('app: keyboard only: skip link, cell keys, parts list, process, dialogs and Esc', async ({ page }) => {
  await page.goto(APP);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to parts list' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#parts-list button').first()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('.info-panel')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.info-panel')).toHaveCount(0);
  await page.keyboard.press('4');
  await expect(page.getByRole('button', { name: 'Neuron' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('p');
  await expect(page.getByText(/Step 1 \//)).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText(/Step 2 \//)).toBeVisible();
  await page.keyboard.press('Escape');
  await page.keyboard.press('s');
  await expect(page.getByRole('dialog')).toBeVisible();
  for (let i = 0; i < 14; i++) await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('app: with reduced motion Motion and Glow start off', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(APP);
  await expect(page.getByRole('button', { name: /Motion: Off/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('button', { name: /Glow: Off/ })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: /Glow: Off/ }).click();
  await expect(page.getByRole('button', { name: /Glow: On/ })).toBeVisible(); // still a toggle
  await ctx.close();
});

for (const [name, width] of [['desktop', 1440], ['phone', 390]] as const) {
  test(`app: without WebGL a clear message shows and the parts list and descriptions still work (${name})`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    await ctx.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...a: unknown[]) {
        if (/webgl/i.test(type)) return null;
        return (orig as (...x: unknown[]) => unknown).call(this, type, ...a);
      } as typeof orig;
    });
    const page = await ctx.newPage();
    const w = watch(page);
    await page.goto(APP);
    await expect(page.locator('.nogl')).toBeVisible();
    await expect(page.locator('.nogl')).toContainText('needs WebGL');
    await expect(page.locator('canvas')).toHaveCount(0);
    const part = page.locator('#parts-list button').nth(1);
    await expect(part).toBeVisible();
    await part.click();
    await expect(page.locator('.info-panel')).toBeVisible();
    await expect(page.getByText('Research and education only — not medical advice.')).toBeVisible();
    expect(w.outside).toEqual([]);
    expect(w.errors).toEqual([]);
    await ctx.close();
  });
}

test('app: without JavaScript a message explains why', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(APP);
  expect(await page.content()).toContain('<noscript><p style="margin:0;padding:24px;color:#eef0ff;font:16px/1.5 system-ui,sans-serif">The Cell Explorer needs JavaScript and WebGL, and neither is available here.</p></noscript>');
  // without scripting the noscript content is ordinary page text, so it shows
  expect(await page.evaluate(() => (document.querySelector('noscript') as HTMLElement).innerText)).toBe('The Cell Explorer needs JavaScript and WebGL, and neither is available here.');
  await ctx.close();
});

test('app: footer links to the case study and the credits page; credits lists licenses and the sources', async ({ page }) => {
  await page.goto(APP);
  const back = page.locator('.site-links a', { hasText: 'Case study' });
  await expect(back).toHaveAttribute('href', '../');
  await back.click();
  await expect(page).toHaveURL(/\/work\/cell-explorer\/$/);
  await page.goto(APP);
  await page.locator('.site-links a', { hasText: 'Credits and licenses' }).click();
  await expect(page).toHaveURL(/credits\.html$/);
  const main = page.locator('main');
  for (const t of ['three', 'MIT', 'Zlib', 'SIL Open Font License 1.1', 'OpenStax', 'CC BY 4.0', 'Cell Biology by the Numbers', 'Research and education only']) await expect(main).toContainText(t);
  await expect(page.locator('script')).toHaveCount(0);
});

test('app: the build holds no local paths, secrets or personal details', async ({ request }) => {
  const idx = await (await request.get(APP)).text();
  const files = [APP, APP + 'credits.html', ...[...idx.matchAll(/(?:src|href)="(?:\.\/|\/work\/cell-explorer\/app\/)(assets\/[^"]+\.(?:js|css))"/g)].map((m) => APP + m[1])];
  expect(files.length).toBeGreaterThan(3);
  for (const f of files) {
    const body = await (await request.get(f)).text();
    for (const bad of ['/Users/', '/workspace/', '/home/', 'jeffgomez4010', 'AIza', 'GOOGLE_API_KEY', 'sourceMappingURL']) expect(body, `${f} contains ${bad}`).not.toContain(bad);
  }
});

for (const width of [1440, 390]) {
  test(`axe: app and credits page @${width}: no serious or critical issues`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [APP, APP + 'credits.html']) {
      await page.goto(route);
      await page.waitForTimeout(600);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.impact} ${v.id}: ${v.nodes.length} e.g. ${v.nodes[0]?.target.join(' ')}`), `${route} @${width}`).toEqual([]);
      const minor = results.violations.filter((v) => !bad.includes(v)).map((v) => `${v.impact} ${v.id} (${v.nodes.length})`);
      if (minor.length) console.log(`[axe minor] ${route} @${width}: ${minor.join('; ')}`);
    }
  });
}

test('app: draws on demand under reduced motion (Glow off), always when Glow or Motion is on, and never while the tab is hidden', async ({ browser }) => {
  const loop = (page: Page) => page.evaluate(() => (window as any).__ce.get().frameloop as string);
  const calm = await browser.newContext({ reducedMotion: 'reduce' });
  const p1 = await calm.newPage();
  await p1.goto(APP + '?capture=1');
  await p1.waitForFunction(() => !!(window as any).__ce);
  expect(await loop(p1)).toBe('demand');
  await p1.getByRole('button', { name: /Glow: Off/ }).click();
  await expect.poll(() => loop(p1)).toBe('always');
  await calm.close();
  const normal = await browser.newContext();
  const p2 = await normal.newPage();
  await p2.goto(APP + '?capture=1');
  await p2.waitForFunction(() => !!(window as any).__ce);
  expect(await loop(p2)).toBe('always');
  await p2.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
  await expect.poll(() => loop(p2)).toBe('never');
  await p2.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
  await expect.poll(() => loop(p2)).toBe('always');
  await normal.close();
});
