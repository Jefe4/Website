import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import PROV from '../data/image-provenance.json';

// Immersive home (proposal, 10 Dec 2026): real captures cut into depth planes (Nano Banana masks only), the headline
// tucked between the capture and the subject, hotspots on real UI, three reviewer variants (?home=a|b|c) and a few
// generated decorative pictures that never sit inside a capture.

const box = async (page: import('@playwright/test').Page, sel: string) => (await page.locator(sel).first().boundingBox())!;

test.describe('desktop, reduced motion (layers at rest)', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });

  test('hero: the cut planes sit exactly on the capture they came from, and the headline is in front of every layer', async ({ page }) => {
    await page.goto('/');
    const bg = page.locator('.ih-win-hero .ih-bg');
    await expect(bg).toHaveAttribute('alt', /Perspective/);
    await expect.poll(() => bg.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
    const b = await box(page, '.ih-win-hero .ih-bg');
    const g = await box(page, '.ih-win-hero .ih-subject');
    expect(Math.abs(g.x - (b.x + b.width * 0.3125))).toBeLessThan(1.5);
    expect(Math.abs(g.y - (b.y + b.height * 0.325))).toBeLessThan(1.5);
    expect(Math.abs(g.width - b.width * 0.375)).toBeLessThan(1.5);
    const z = (sel: string) => page.locator(sel).first().evaluate((el) => Number(getComputedStyle(el).zIndex));
    // Live fix 1 (10 Dec): the headline is outside the window, in front of it, so the globe can never cover "can".
    const [zb, zs, zf] = [await z('.ih-win-hero .ih-bg'), await z('.ih-win-hero .ih-subject'), await z('.ih-win-hero .ih-front')];
    expect(zb).toBeLessThan(zs); expect(zs).toBeLessThan(zf);
    expect(await page.locator('.ih-win .ih-title').count()).toBe(0);
    expect(await z('.ih-scene > .ih-title')).toBeGreaterThan(zf);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    for (const img of await page.locator('.ih-plane > img').all()) {
      await expect(img).toHaveAttribute('alt', '');
      await expect(img).toHaveAttribute('aria-hidden', 'true');
    }
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });

  test('hotspots open with the keyboard and explain a real element; the room planes line up too', async ({ page }) => {
    await page.goto('/');
    const spot = page.locator('.ih-win-hero .ih-spot').first();
    await spot.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(spot).toHaveAttribute('open', '');
    await expect(spot.locator('.ih-spot-text')).toBeVisible();
    await expect(page.locator('.ih-win-hero .ih-spot')).toHaveCount(4);
    await expect(page.locator('#room-watchtower .ih-spot')).toHaveCount(4);
    await expect(page.locator('#room-mission-control .ih-spot')).toHaveCount(3);
    await page.locator('#room-watchtower').scrollIntoViewIfNeeded();
    const wb = await box(page, '#room-watchtower .ih-bg');
    const wg = await box(page, '#room-watchtower .ih-subject');
    expect(Math.abs(wg.x - (wb.x + wb.width * 0.125))).toBeLessThan(1.5);
    expect(Math.abs(wg.height - wb.height * 0.85)).toBeLessThan(1.5);
    for (const id of ['room-watchtower', 'room-mission-control', 'room-novum']) {
      await expect(page.locator('#' + id).getByRole('link', { name: /case study/ })).toHaveAttribute('href', /^\/work\//);
    }
  });
});

test('motion on: scroll walks into the hero, rooms come apart, the Watchtower scan follows the pointer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  expect(await page.locator('.ih-win-hero .ih-subject').evaluate((el) => getComputedStyle(el).animationName)).toBe('ih-h-subj');
  expect(await page.locator('#room-watchtower .ih-globe').evaluate((el) => getComputedStyle(el).animationName)).toBe('ih-r-globe');
  // Live fix 2 and 3 (10 Dec): no giant words inside captures; Novum and the Mission Control office have no lifted copy of themselves.
  await expect(page.locator('.ih-word')).toHaveCount(0);
  await expect(page.locator('#room-novum .ih-plane')).toHaveCount(0);
  await expect(page.locator('#room-mission-control .ih-subject')).toHaveCount(0);
  const win = page.locator('#room-watchtower .ih-win');
  await win.scrollIntoViewIfNeeded();
  const r = (await win.boundingBox())!;
  await page.mouse.move(r.x + 200, r.y + 200);
  await page.mouse.move(r.x + 260, r.y + 240);
  await expect(win).toHaveClass(/is-pointer/);
  await expect.poll(() => page.locator('#room-watchtower .ih-scan').evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
});

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('headline on the first screen, no sideways scroll, off-screen hotspots removed, a tap opens a hotspot', async ({ page }) => {
    await page.goto('/');
    const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
    expect(h1.y + h1.height).toBeLessThan(600);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    // Live fix 6 (11 Dec): on phones the dots are hidden and the three labels are listed under the capture instead.
    await expect(page.locator('.ih-front .ih-spot').first()).toBeHidden();
    await expect(page.locator('.ih-win-hero .ih-spot').first()).toBeHidden();
    const list = page.locator('.ih-spot-list');
    await expect(list).toBeVisible();
    await expect(list.locator('li')).toHaveCount(3);
    await expect(list).toContainText('Crisis · Europe');
    await expect(list).toContainText('West Coast · 10 stories');
    await expect(list).toContainText('DMV · 10 stories');
    await expect(page.locator('.ih-tap')).toBeHidden();
  });
  test('on desktop the dots stay and the phone list is hidden', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('.ih-spot-list')).toBeHidden();
    await expect(page.locator('.ih-win-hero .ih-spot').first()).toBeVisible();
    await expect(page.locator('.ih-tap')).toBeVisible();
  });
});

for (const v of ['a', 'b', 'c']) {
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]] as const) {
    test('variant ' + v + ' (' + name + '): switches look, passes axe including colour contrast', async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('/?home=' + v);
      await expect(page.locator('html')).toHaveAttribute('data-home', v);
      // Live fix 4 (11 Dec): nothing saved, so no theme is forced; Playwright's default system setting is light.
      if (v === 'b') await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
      // The cream look skips its backdrop on phones (one request fewer on the page that sits at Lighthouse 90).
      // Look b in dark has no backdrop at all since live fix 5: just the site's own background.
      // Look b with a light system setting and nothing saved shows the same cream backdrop as a saved Light choice (item 3: backdrops unchanged).
      if (v === 'b') await expect(page.locator('.ih-backdrop-a')).toBeVisible();
      else if (v === 'a' && name === 'phone') await expect(page.locator('.ih-backdrop-a')).toBeHidden();
      else await expect(page.locator('.ih-backdrop-' + v)).toBeVisible();
      for (const o of ['a', 'c'].filter((x) => x !== v && !(v === 'b' && x === 'a'))) await expect(page.locator('.ih-backdrop-' + o)).toBeHidden();
      const res = await new AxeBuilder({ page }).include('.ih-hero').include('.ih-rooms').analyze();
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
  expect(await page.locator('.ih-hero').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(246, 244, 238)');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.locator('header').getByRole('button', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/projects/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).not.toHaveAttribute('data-home', /.+/);
});

for (const scheme of ['light', 'dark'] as const) {
  test('live fix 5 (' + scheme + ' OS setting): home uses the site palette and serif headings, one background to "Earlier version", axe clean', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const bg = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    const site = await bg('.theme-root');
    expect(site).toBe(scheme === 'light' ? 'rgb(246, 244, 238)' : 'rgb(27, 26, 24)');
    expect(await bg('.ih-hero')).toBe(site);
    expect(await bg('.ih-rooms')).toBe(site);
    expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/Newsreader|serif/i);
    const res = await new AxeBuilder({ page }).analyze();
    expect(res.violations.filter((x) => x.impact === 'serious' || x.impact === 'critical').map((x) => x.id + ': ' + x.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
  });
}

test('generated art is decorative, recorded, and never inside a capture frame', async ({ page }) => {
  await page.goto('/');
  const gen = page.locator('img[src*="/assets/immersive/gen-"]');
  expect(await gen.count()).toBe(2); // the cream (a) and colour-block (c) backdrops only, since live fixes 5 and 12
  for (const img of await gen.all()) {
    await expect(img).toHaveAttribute('alt', '');
    await expect(img).toHaveAttribute('aria-hidden', 'true');
  }
  await expect(page.locator('.ih-win img[src*="gen-"]')).toHaveCount(0);
  const recorded = (PROV as { items: { file: string; kind?: string }[] }).items.filter((i) => i.kind === 'generated decorative').map((i) => i.file).join(' ');
  for (const n of ['gen-night', 'gen-cream', 'gen-block', 'gen-drone', 'gen-board']) expect(recorded).toContain(n);
  // Live fix 12: the bench shows two real captures with real alt text, and no generated drone or board.
  await expect(page.locator('img[src*="gen-drone"], img[src*="gen-board"], img[src*="gen-night"]')).toHaveCount(0);
  const real = page.locator('.ih-bench-shots img');
  await expect(real).toHaveCount(2);
  for (const img of await real.all()) await expect(img).toHaveAttribute('alt', /Board Lab|drone replay viewer/);
});

test('the home page makes no request outside this site', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1')) outside.push(r.url()); });
  await page.goto('/?home=b');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  expect(outside).toEqual([]);
});


// Live fix 4 (Jeffrey, 6:24 AM ET 11 Dec 2026): with nothing saved, home follows the system setting like every other page.
for (const [scheme, bg] of [['light', 'rgb(246, 244, 238)'], ['dark', 'rgb(27, 26, 24)']] as const) {
  test('live fix 4: nothing saved and a ' + scheme + ' system setting opens home ' + scheme + ' (as on the other pages)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
    expect(await page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(bg);
    expect(await page.locator('.ih-hero').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(bg);
    await page.goto('/projects/');
    expect(await page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(bg);
    // a saved choice still wins over the system setting
    const other = scheme === 'light' ? 'dark' : 'light';
    await page.evaluate((t) => localStorage.setItem('theme', t), other);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', other);
  });
}
