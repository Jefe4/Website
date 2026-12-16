import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { execFileSync } from 'node:child_process';
import { ALL_PAGES, ALL_THEMED } from './routes';

// Liquid design (second, visitor-selectable look). Classic stays the default.
const html = (page: Page) => page.locator('html');
const design = (page: Page) => page.evaluate(() => document.documentElement.dataset.design ?? 'classic');

test('public/liquid/liquid.css matches its sources (styles/liquid-design.css + the generated surface map)', () => {
  expect(() => execFileSync('node', ['scripts/liquid-surfaces.mjs', '--check'])).not.toThrow();
});

test('the switch is on every page and Standard (stored as classic) is the default', async ({ page }) => {
  for (const route of ['/', '/projects/', '/work/board-lab/', '/es/', '/control-room/']) {
    await page.goto(route);
    // Standard r3: on Standard's home the switch is inside the menu bar's Menu
    if (route === '/') await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('group', { name: 'Site design' })).toBeVisible();
    expect(await design(page)).toBe('classic');
    await expect(page.getByRole('button', { name: 'Standard', exact: true })).toHaveAttribute('aria-pressed', 'true');
  }
});

test('the switch toggles both ways and remembers the choice', async ({ page }) => {
  await page.goto('/');
  await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click(); // Standard r3: on Standard's home the switch is in the Menu
  await page.getByRole('button', { name: 'Liquid', exact: true }).click();
  await expect(html(page)).toHaveAttribute('data-design', 'liquid');
  await expect(page.getByRole('button', { name: 'Liquid', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => localStorage.getItem('design'))).toBe('liquid');
  await page.goto('/projects/');
  await expect(html(page)).toHaveAttribute('data-design', 'liquid');
  await expect(page.getByRole('button', { name: 'Liquid', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Standard', exact: true }).click();
  await expect(html(page)).not.toHaveAttribute('data-design', /.+/);
  await page.reload();
  expect(await design(page)).toBe('classic');
});

test('a saved Liquid choice is applied before first paint (no Classic flash)', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('design', 'liquid');
    // the first animation frame runs just before the first paint: the Liquid styles must already apply
    requestAnimationFrame(() => {
      (window as unknown as { atFrame: string }).atFrame = getComputedStyle(document.documentElement).getPropertyValue('--lq-fill').trim();
    });
    // record the design at the moment <body> is first created, before anything can paint
    const seen = new MutationObserver(() => {
      if (document.body) { (window as unknown as { atBody: string }).atBody = document.documentElement.dataset.design ?? 'classic'; seen.disconnect(); }
    });
    seen.observe(document, { childList: true, subtree: true });
  });
  for (const route of ['/', '/projects/', '/work/board-lab/']) {
    await page.goto(route);
    expect(await page.evaluate(() => (window as unknown as { atBody: string }).atBody)).toBe('liquid');
    expect(await page.evaluate(() => (window as unknown as { atFrame: string }).atFrame)).not.toBe('');
  }
});

test('Classic visitors never download the Liquid stylesheets', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => { if (r.url().includes('/liquid/')) asked.push(r.url()); });
  for (const route of ['/', '/projects/', '/work/board-lab/']) await page.goto(route);
  expect(asked).toEqual([]);
  await page.getByRole('button', { name: 'Liquid', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
  expect(asked.length).toBe(1);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--lq-fill').trim())).not.toBe('');
});

test('?design=liquid and ?design=classic set and remember the design', async ({ page }) => {
  await page.goto('/work/board-lab/?design=liquid');
  await expect(html(page)).toHaveAttribute('data-design', 'liquid');
  await page.goto('/');
  await expect(html(page)).toHaveAttribute('data-design', 'liquid');
  await page.goto('/?design=classic');
  expect(await design(page)).toBe('classic');
  await page.goto('/projects/');
  expect(await design(page)).toBe('classic');
});

test('Liquid draws glass: blurred header, see-through panels, the backdrop behind', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects/?design=liquid');
  const header = page.locator('.theme-root > header').first();
  expect(await header.evaluate((el) => getComputedStyle(el).backdropFilter)).toContain('blur');
  expect(await header.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  const bg = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toMatch(/rgba\(.+, 0\.\d+\)/);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.theme-root')!, '::before').position)).toBe('fixed');
});

test('the light follows the pointer on glass, and rests when it leaves', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/previous-home/?design=liquid'); // globe home: the glass hero is on /previous-home/
  const header = page.locator('.theme-root > header').first();
  const box = (await header.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2);
  await expect.poll(() => header.evaluate((el) => el.style.getPropertyValue('--mx'))).toMatch(/^2\d(\.\d)?%$/);
  await page.mouse.move(700, 600);
  await page.mouse.move(720, 620);
  await expect.poll(() => header.evaluate((el) => el.style.getPropertyValue('--mx'))).toBe('');
});

test('reduced motion: no scroll drift, no sliding marker, no pointer light', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?design=liquid');
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.theme-root')!, '::before').animationName)).toBe('none');
  expect(await page.locator('.ds-drop').evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s');
  const header = page.locator('.theme-root > header').first();
  const box = (await header.boundingBox())!;
  await page.mouse.move(box.x + 100, box.y + 20);
  await page.waitForTimeout(150);
  expect(await header.evaluate((el) => el.style.getPropertyValue('--mx'))).toBe('');
});

for (const scheme of ['light', 'dark'] as const) {
  test('reduced transparency (' + scheme + '): solid panels, no blur', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }, { name: 'prefers-color-scheme', value: scheme }] });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/projects/?design=liquid');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-transparency: reduce)').matches)).toBe(true);
    for (const sel of ['.theme-root > header', '.ds']) {
      const el = page.locator(sel).first();
      expect(await el.evaluate((n) => getComputedStyle(n).backdropFilter)).toBe('none');
      expect(await el.evaluate((n) => getComputedStyle(n).backgroundColor)).toMatch(/^rgb\(/);
    }
  });
}

// axe in the Liquid design, same pages, widths and themes as tests/a11y.spec.ts runs for Classic.
// Prompt Builder and Workflow Bench are standalone HTML tools outside the site shell, so they have no design switch.
const inShell = (r: string) => !r.startsWith('/prompt-builder/') && !r.startsWith('/workflow-bench/');
const RUNS: { width: number; theme: 'light' | 'dark'; routes: string[] }[] = [
  { width: 1440, theme: 'light', routes: ALL_PAGES.filter(inShell) },
  { width: 390, theme: 'light', routes: ALL_PAGES.filter(inShell) },
  { width: 1440, theme: 'dark', routes: ALL_THEMED.filter(inShell) },
  { width: 390, theme: 'dark', routes: ALL_THEMED.filter(inShell) },
];
for (const { width, theme, routes } of RUNS) {
  for (const route of routes) {
    test('axe Liquid ' + route + ' @' + width + ' ' + theme + ': no serious or critical issues', async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('design', 'liquid'));
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(html(page)).toHaveAttribute('data-design', 'liquid');
      await page.evaluate(async () => {
        const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
        for (let y = 0; y <= document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
      });
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity && a.timeline === document.timeline).map((a) => a.finished.catch(() => undefined))));
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => v.impact + ' ' + v.id + ': ' + v.nodes.length + ' node(s) e.g. ' + v.nodes[0]?.target.join(' '))).toEqual([]);
    });
  }
}

// Live fixes, 10 Dec 2026 (review round 1, A1, A2, A3, A5).
for (const theme of ['light', 'dark'] as const) {
  test('Liquid ' + theme + ': the clip Pause/Play button keeps its solid fill and readable text (contrast at least 4.5)', async ({ page }) => {
    await page.addInitScript((t) => { localStorage.setItem('design', 'liquid'); localStorage.setItem('theme', t); }, theme);
    await page.goto('/work/board-lab/');
    await page.getByRole('heading', { name: 'In motion' }).scrollIntoViewIfNeeded();
    const btn = page.locator('.sc-btn-dark').first();
    await expect(btn).toBeVisible();
    const ratio = await btn.evaluate((el) => {
      const rgb = (s: string) => (s.match(/[\d.]+/g) || []).map(Number);
      const lum = (c: number[]) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
      const cs = getComputedStyle(el); const bg = rgb(cs.backgroundColor); const fg = rgb(cs.color);
      if (bg.length === 4 && bg[3] < 1) return 0; // a see-through fill is the bug
      const a = lum(fg), b = lum(bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
}

test('Liquid header: no SVG ripple, docked at the top with no gap, fill at least 0.7', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => { localStorage.setItem('design', 'liquid'); localStorage.setItem('theme', 'dark'); });
  await page.goto('/work/board-lab/');
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(200);
  const h = await page.locator('.theme-root > header').evaluate((el) => { const cs = getComputedStyle(el); return { top: el.getBoundingClientRect().top, bf: cs.backdropFilter, bg: cs.backgroundColor }; });
  expect(h.top).toBe(0);
  expect(h.bf).not.toContain('url(');
  expect(Number((h.bg.match(/[\d.]+/g) || [])[3])).toBeGreaterThanOrEqual(0.7);
  await expect(page.locator('#lq-refract')).toHaveCount(0);
});

// Round 2 (11 Dec): the switch sits in the header next to Search on every page, at every width, except home below 1280 px.
test('the switch sits in the header, before Search, with no overlap (all pages, control room too, desktop and phone)', async ({ page }) => {
  const cases: [string, string, number][] = [
    ['/work/board-lab/', 'liquid', 1440], ['/projects/', 'liquid', 1000], ['/control-room/', 'classic', 1440], ['/control-room/', 'liquid', 1440],
    ['/control-room/', 'classic', 390], ['/work/board-lab/', 'classic', 390], ['/', 'liquid', 1440], // Standard r3: Standard's home has the switch in its Menu (tests/space-home.spec.ts)
  ];
  for (const [route, design, w] of cases) {
    await page.setViewportSize({ width: w, height: w < 500 ? 844 : 900 });
    await page.addInitScript((d) => localStorage.setItem('design', d), design);
    await page.goto(route);
    const ds = (await page.locator('.ds').boundingBox())!;
    const hd = (await page.locator('header').first().boundingBox())!;
    const search = (await page.locator('header .sb-button').boundingBox())!;
    expect(ds.y, route + ' ' + w).toBeGreaterThanOrEqual(hd.y - 1);
    expect(ds.y + ds.height, route + ' ' + w).toBeLessThanOrEqual(hd.y + hd.height + 1);
    if (Math.abs(ds.y - search.y) < 30) expect(ds.x + ds.width, route + ' ' + w).toBeLessThanOrEqual(search.x + 1);
    else expect(ds.y + ds.height <= search.y + 1 || search.y + search.height <= ds.y + 1, route + ' ' + w).toBe(true);
  }
});

test('home between 900 and 1279 px: the switch floats, smaller, without the word Design; phones keep a compact one', async ({ page }) => {
  // Standard r3: on Standard's home the switch lives in the Menu (tests/space-home.spec.ts); Liquid's home keeps the floating one
  await page.addInitScript(() => localStorage.setItem('design', 'liquid'));
  await page.setViewportSize({ width: 1100, height: 800 });
  await page.goto('/');
  await expect(page.locator('.ds-label')).toBeHidden();
  expect((await page.locator('.ds').boundingBox())!.width).toBeLessThan(180);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  expect((await page.locator('.ds').boundingBox())!.width).toBeLessThan(180);
  expect(await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom))).toBe(76);
});
