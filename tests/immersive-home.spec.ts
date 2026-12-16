import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import PROV from '../data/image-provenance.json';

// Immersive home (10 Dec 2026). Space home (branch space-home, 11 Dec 2026): the layered capture hero, the "Three rooms"
// section and the bench were replaced by the five-step globe hero (tests/space-home.spec.ts covers it). What stays here:
// the ?home= switch, the theme rules from live fixes 4 and 5 for the page around the hero, the generated-art record, and
// the no-outside-request rule.

for (const v of ['a', 'b', 'c']) {
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]] as const) {
    test('variant ' + v + ' (' + name + '): still marks the page and passes axe including colour contrast', async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('/previous-home/?home=' + v); // globe home: the previous hero (data-home looks) is on /previous-home/
      await expect(page.locator('html')).toHaveAttribute('data-home', v);
      if (v === 'b') await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
      const res = await new AxeBuilder({ page }).include('.sh-hero').include('.sh-under').analyze();
      expect(res.violations.map((x) => x.id + ': ' + x.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
    });
  }
}

test('no variant switch without the query; the default is b', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-home', 'b');
  await page.goto('/?home=z');
  await expect(page.locator('html')).toHaveAttribute('data-home', 'b');
});

test('live fix 4: a saved Light theme sticks on home across reloads, and the header button still switches it', async ({ page }) => {
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('theme', 'light'); sessionStorage.setItem('seeded', '1'); } } catch { /* ignore */ } });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  // Standard home (11 Dec 2026, engineering look) has its own off-white band colour.
  expect(await page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(241, 241, 236)');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  // Standard r3: on Standard's home the button is in the menu bar's Menu
  await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
  await page.locator('.std-bar').getByRole('button', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/projects/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).not.toHaveAttribute('data-home', /.+/);
});

for (const scheme of ['light', 'dark'] as const) {
  test('live fix 5 (' + scheme + ' OS setting): Standard is navy and off-white with an Inter headline, the Liquid hero is space, axe clean', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/previous-home/');
    const bg = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    // Standard (11 Dec 2026, engineering look): off-white reading bands in light, navy in dark; the hero is flat navy in both.
    expect(await bg('.theme-root')).toBe(scheme === 'light' ? 'rgb(241, 241, 236)' : 'rgb(16, 26, 37)');
    expect(await bg('.sh-hero')).toBe('rgb(11, 17, 24)');
    expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/Inter/);
    const res = await new AxeBuilder({ page }).analyze();
    expect(res.violations.filter((x) => x.impact === 'serious' || x.impact === 'critical').map((x) => x.id + ': ' + x.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
    await page.goto('/previous-home/?design=liquid');
    expect(await bg('.sh-hero')).toBe('rgb(5, 7, 11)');
  });
}

test('generated art stays recorded; the home page itself shows none (its backdrops left with the old hero)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('img[src*="/assets/immersive/gen-"]')).toHaveCount(0);
  const recorded = (PROV as { items: { file: string; kind?: string }[] }).items.filter((i) => i.kind === 'generated decorative').map((i) => i.file).join(' ');
  for (const n of ['gen-night', 'gen-cream', 'gen-block', 'gen-drone', 'gen-board']) expect(recorded).toContain(n);
});

test('the home page makes no request outside this site', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !/^https:\/\/watchtower-web-rust\.vercel\.app\/api\/(feed|status|breaches)\.json/.test(r.url())) outside.push(r.url()); });
  await page.goto('/previous-home/?home=b');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  expect(outside).toEqual([]);
});

// Live fix 4 (Jeffrey, 6:24 AM ET 11 Dec 2026): with nothing saved, home follows the system setting like every other page.
// Standard (11 Dec 2026, engineering look) has its own light and dark band colours; since r2 A3 (13 Dec 2026) the other pages share them.
for (const [scheme, bg, homeBg] of [['light', 'rgb(241, 241, 236)', 'rgb(241, 241, 236)'], ['dark', 'rgb(16, 26, 37)', 'rgb(16, 26, 37)']] as const) {
  test('live fix 4: nothing saved and a ' + scheme + ' system setting opens home ' + scheme + ' (as on the other pages)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
    expect(await page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(homeBg);
    await page.goto('/projects/');
    expect(await page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(bg);
    const other = scheme === 'light' ? 'dark' : 'light';
    await page.evaluate((t) => localStorage.setItem('theme', t), other);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', other);
  });
}
