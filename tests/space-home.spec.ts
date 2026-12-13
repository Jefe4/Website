import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { statSync } from 'node:fs';

// Space home, branch layered-scenes (11 Dec 2026; Phase 1 of the layered-scenes brief). The hero is a layered scene, back to
// front: far layer (generated nebula), code-drawn stars, headline, code-drawn globe, near layer (generated dust at the corners).
// On wide screens with motion allowed the stage is pinned for a 320vh track: the globe starts low, its top edge meeting only the
// bottom of the second headline line, then rises over the words and grows; the headline is gone by 25% of the track and the near
// layer by 30%. Phones and reduced motion get the stacked layout; reduced motion is one still frame. No script gets the far layer
// as a plain background and the headline. The hero names neither Perspective nor Watchtower (r4) and makes no outside request.
// Standard (11 Dec 2026): all of the above is now Liquid only. Standard is an engineering look with drawing details: a flat navy
// hero drawn in thin lines (the globe cropped like a planet's edge, orbital arcs, edge rulers, numbered callouts), the headline
// bottom left in Inter, mono uppercase labels, off-white reading bands in the light theme, no scene pictures (never requested),
// no stars, no glow, no pinning, square corners, no shadows. No script always gets Standard, so no script gets no scene picture.

async function ready(page: Page) { await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '', { timeout: 15000 }); }
async function toP(page: Page, f: number) {
  await page.evaluate((f) => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * f); }, f);
  await page.waitForTimeout(150);
}
const axeHero = async (page: Page) => {
  const r = await new AxeBuilder({ page }).include('.sh-hero').include('.sh-under').analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
};
const globeWidth = (page: Page) => page.locator('.sh-globe-box').evaluate((e) => e.getBoundingClientRect().width);
const opacity = (page: Page, sel: string) => page.locator(sel).evaluate((e) => Number(getComputedStyle(e).opacity));
const scaleOf = (page: Page, sel: string) => page.locator(sel).evaluate((e) => { const m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return Math.hypot(m.a, m.b); });

for (const design of ['liquid'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('pinned layered hero, ' + design + ', ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });

      test('rest: globe low, covering at most the bottom fifth of the second line; scroll: globe rises over the words, headline gone by 25%, near layer by 30%; axe clean', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
        const track = await page.locator('.sh-hero').evaluate((e) => e.getBoundingClientRect().height / innerHeight);
        expect(track).toBeGreaterThan(3.1); expect(track).toBeLessThan(3.3);

        // Layer order, back to front: far, stars, headline, globe, near.
        const order = await page.locator('.sh-stage').evaluate((st) => [...st.children].map((c) => (c.getAttribute('class') || '').split(' ')[0]).filter((c) => !['sh-eng', 'sh-callouts'].includes(c)));
        for (const sel of ['.sh-eng', '.sh-callouts']) await expect(page.locator(sel), sel + ' is Standard only').toBeHidden();
        expect(order).toEqual(['sh-far', 'sh-sky', 'sh-arrive', 'sh-globe-box', 'sh-near']);
        const z = await page.evaluate(() => ['.sh-far', '.sh-sky', '.sh-arrive', '.sh-globe-box', '.sh-near'].map((s) => Number(getComputedStyle(document.querySelector(s)!).zIndex)));
        for (let i = 1; i < z.length; i++) expect(z[i]).toBeGreaterThan(z[i - 1]);

        // Rest.
        await toP(page, 0);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        expect(await page.locator('.sh-title .sh-l1, .sh-title .sh-l2').count()).toBe(2);
        expect(await opacity(page, '.sh-arrive')).toBeGreaterThan(0.98);
        const cover = await page.evaluate(() => { const g = document.querySelector('.sh-globe-box')!.getBoundingClientRect(); const l = document.querySelector('.sh-l2')!.getBoundingClientRect(); return (l.bottom - g.top) / l.height; });
        expect(cover, 'share of the second line covered by the globe at rest').toBeLessThanOrEqual(0.2);
        expect(cover, 'the globe top edge meets the second line').toBeGreaterThan(-0.05);
        const w0 = await globeWidth(page);
        const gTop0 = (await page.locator('.sh-globe-box').boundingBox())!.y;
        expect(await axeHero(page)).toEqual([]);

        // Part way: the headline shrinks and fades, the globe rises.
        await toP(page, 0.12);
        const mid = await opacity(page, '.sh-arrive');
        expect(mid).toBeLessThan(0.75); expect(mid).toBeGreaterThan(0.3);
        expect(await scaleOf(page, '.sh-arrive')).toBeLessThan(1);
        expect((await page.locator('.sh-globe-box').boundingBox())!.y).toBeLessThan(gTop0 - 20);
        await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');

        // 25%: the headline is gone, and hidden (not just transparent).
        await toP(page, 0.26);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-arrive-gone', '');
        expect(await opacity(page, '.sh-arrive')).toBe(0);
        expect(await page.locator('.sh-arrive').evaluate((e) => getComputedStyle(e).clipPath)).toBe('inset(50%)');
        await expect(page.locator('h1#sh-title')).toHaveText('Software you can step inside.');
        // 30%: the near layer is gone.
        await toP(page, 0.31);
        expect(await opacity(page, '.sh-near')).toBeLessThan(0.01);
        expect(await page.locator('.sh-near').evaluate((e) => getComputedStyle(e).visibility)).toBe('hidden');

        // The globe keeps rising and growing, centred.
        await toP(page, 0.7);
        await expect.poll(() => globeWidth(page)).toBeGreaterThan(w0 * 1.4);
        const gb = (await page.locator('.sh-globe-box').boundingBox())!;
        expect(Math.abs(gb.y + gb.height / 2 - 450)).toBeLessThan(12);
        expect(await axeHero(page)).toEqual([]);

        // Hand off: the globe fades by the end of the track.
        await toP(page, 1);
        expect(await opacity(page, '.sh-globe-box')).toBeLessThan(0.01);
        await page.evaluate(() => window.scrollBy(0, 700));
        await expect(page.locator('.sh-intro')).toBeInViewport();
      });
    });
  }
}

test.describe('Phase 1: hero images', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('Liquid: both layers load after the page load, from this site, and the 1600-wide pair is 300 KB or less', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url().split('/').pop()!); });
    await page.goto('/?design=liquid'); await ready(page);
    await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
    await expect(page.locator('.sh-near img.sh-layer-img')).toHaveCount(1);
    expect(scenes.length).toBe(2);
    const far = statSync('public/assets/scenes/scene-far-1600.webp').size, near = statSync('public/assets/scenes/scene-near-1600.webp').size;
    expect(far).toBeLessThanOrEqual(180 * 1024);
    expect(near).toBeLessThanOrEqual(120 * 1024);
    expect(far + near).toBeLessThanOrEqual(300 * 1024);
    for (const n of ['far', 'near']) for (const w of [960, 2560]) expect(statSync('public/assets/scenes/scene-' + n + '-' + w + '.webp').size).toBeGreaterThan(1000);
    await expect(page.locator('.sh-far img')).toHaveAttribute('srcset', /scene-far-960\.webp 960w/);
    await expect(page.locator('.sh-far')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.sh-near img')).toHaveAttribute('alt', '');
  });
  test('the draft line under the hero: whole in Liquid; hidden in Standard, which shows no generated scene and whose intro already says the rest (r2 A4)', async ({ page }) => {
    await page.goto('/?design=liquid');
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
    await expect(page.locator('.sh-scenes-gen')).toBeVisible();
    await page.goto('/?design=classic');
    await expect(page.locator('.sh-scenes-gen')).toBeHidden();
    await expect(page.locator('.sh-scenes-note')).toBeHidden();
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
  });
});

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the switch changes the whole format: engineering drawing with no scene pictures in Standard, pinned space scene in Liquid, and back', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url()); });
    await page.goto('/?design=classic');
    await ready(page);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { head: cs('.sh-title').fontFamily, weight: cs('.sh-title').fontWeight, italic: cs('.sh-l2').fontStyle, pos: cs('.sh-stage').position, far: cs('.sh-far').display, eng: cs('.sh-eng').display, bg: cs('.sh-hero').backgroundColor };
    });
    const std = await look();
    expect(std.head).toMatch(/Inter/); expect(std.weight).toBe('500'); expect(std.italic).toBe('normal');
    expect(std.pos).not.toBe('sticky'); expect(std.far).toBe('none'); expect(std.eng).toBe('block'); expect(std.bg).toBe('rgb(11, 17, 24)');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    await expect(page.locator('.sh-layer-img')).toHaveCount(0);
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
    await expect(page.locator('.sh-far[data-loaded]')).toHaveCount(1);
    const liq = await look();
    expect(liq.head).toMatch(/Inter/); expect(liq.weight).toBe('600'); expect(liq.italic).toBe('normal');
    expect(liq.pos).toBe('sticky'); expect(liq.eng).toBe('none');
    await expect.poll(async () => Number(await page.locator('.sh-far img').evaluate((e) => getComputedStyle(e).opacity))).toBeGreaterThan(0.95);
    expect(scenes.length).toBeGreaterThan(0);
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    expect((await look()).far).toBe('none');
  });

  test('Liquid on desktop: the pointer tilts the layers a few pixels; Standard does not tilt', async ({ page }) => {
    await page.goto('/?design=liquid'); await ready(page);
    const tx = () => page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).getPropertyValue('--sh-tx').trim());
    await page.mouse.move(1400, 300); await page.waitForTimeout(900);
    await expect.poll(async () => Math.abs(parseFloat(await tx()) || 0)).toBeGreaterThan(2);
    expect(Math.abs(parseFloat(await tx()))).toBeLessThanOrEqual(6.5);
    await page.goto('/?design=classic'); await ready(page);
    await page.mouse.move(1400, 300); await page.waitForTimeout(900);
    expect(Math.abs(parseFloat(await tx()) || 0)).toBeLessThan(0.1);
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('stacked: ' + name, () => {
    test.use(opts);
    for (const design of ['liquid']) {
      test(design + ': no pinning; two headline lines with the globe low under them; layers present; ' + (name === 'reduced motion' ? 'one still frame' : 'the globe stays within the screen'), async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
        await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
        await expect(page.locator('.sh-near img.sh-layer-img')).toHaveCount(1);
        const lines = await page.locator('.sh-title .sh-l1, .sh-title .sh-l2').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
        expect(lines[0]).toBe(lines[1]);
        const g = (await page.locator('.sh-globe-box').boundingBox())!, l2 = (await page.locator('.sh-l2').boundingBox())!;
        expect(g.y).toBeGreaterThan(l2.y + l2.height * 0.8 - 1);
        expect(g.width).toBeLessThanOrEqual(page.viewportSize()!.width);
        const snap = () => page.evaluate(() => ['.sh-far', '.sh-near', '.sh-globe-box', '.sh-arrive'].map((s) => getComputedStyle(document.querySelector(s)!).transform + '/' + getComputedStyle(document.querySelector(s)!).opacity));
        const before = await snap();
        await page.evaluate(() => window.scrollTo(0, 500)); await page.waitForTimeout(400);
        expect(await opacity(page, '.sh-arrive')).toBe(1);
        await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');
        if (name === 'reduced motion') {
          const after = await snap();
          expect(after).toEqual(before);
          for (const t of after) expect(t.split('/')[0]).toBe('none');
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        expect(await axeHero(page)).toEqual([]);
      });
    }
  });
}

test.describe('resize', () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
  test('Liquid, 390 to 1024 wide mid-hero: the layout switches cleanly, one headline, one globe, no panels on top of each other', async ({ page }) => {
    await page.goto('/?design=liquid'); await ready(page);
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.setViewportSize({ width: 1024, height: 844 });
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await page.waitForTimeout(400);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.sh-globe-box')).toHaveCount(1);
    await expect(page.locator('.sh-far')).toHaveCount(1);
    await expect(page.locator('.sh-near')).toHaveCount(1);
    expect(await page.locator('.sh-hero .sh-part, .sh-hero .sh-face, .sh-hero .sh-frame').count()).toBe(0);
    expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
    const g = (await page.locator('.sh-globe-box').boundingBox())!;
    expect(g.width).toBeGreaterThan(100);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows the Standard drawing: the headline and line work, no scene picture, no globe, no capture of any app, no hint; the skip link works', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    await expect(page.locator('.sh-globe-box')).toBeHidden();
    await expect(page.locator('.sh-hint')).toBeHidden();
    expect(await page.locator('.sh-far img, .sh-near img').count()).toBe(0);
    await expect(page.locator('.sh-eng')).toBeVisible();
    await expect(page.locator('.sh-co-1')).toBeVisible();
    await expect(page.locator('.sh-near img')).toHaveCount(0);
    await expect(page.locator('.sh-hero img[src*="capture"], .sh-hero .sh-capture')).toHaveCount(0);
    await expect(page.locator('.sh-intro')).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link can be focused and jumps past the globe; neither design has any other focusable control in the hero', async ({ page }) => {
    await page.goto('/?design=liquid'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    const visibleFocusable = () => page.locator('.sh-hero a, .sh-hero button, .sh-hero [tabindex]').evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent !== null || e.classList.contains('sh-skip')).map((e) => e.getAttribute('href')));
    expect(await visibleFocusable()).toEqual(['#after-globe']);
    await page.goto('/?design=classic'); await ready(page);
    expect(await visibleFocusable()).toEqual(['#after-globe']);
  });
});

test.describe('the globe: drag', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('it turns on its own until dragged, then stays where it was left', async ({ page }) => {
    await page.goto('/'); await ready(page); await page.waitForTimeout(1200);
    const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const a = await shot(); await page.waitForTimeout(700); const b = await shot();
    expect(a).not.toBe(b);
    const box = (await page.locator('.sh-globe').boundingBox())!;
    const x = box.x + box.width / 2, y = Math.min(880, box.y + 60);
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 120, y + 10, { steps: 8 }); await page.mouse.up();
    await page.waitForTimeout(200);
    const c = await shot(); await page.waitForTimeout(700); const d = await shot();
    expect(c).not.toBe(a);
    expect(c).toBe(d);
  });
});

test.describe('r4: the hero does not present the globe as Perspective or Watchtower', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('no panel, no reveal, no app name, no app link, no case-study link inside the hero', async ({ page }) => {
    await page.goto('/'); await ready(page);
    for (const sel of ['.sh-part', '.sh-face', '.sh-frame', '.sh-reveal', '.sh-controls', '.sh-turn', '.sh-links', '.sh-capture', '[data-turn]', '[data-face]', '[data-part]']) await expect(page.locator('.sh-hero ' + sel), sel).toHaveCount(0);
    expect(await page.locator('.sh-hero a[href*="perspective"], .sh-hero a[href*="watchtower"], .sh-under a[href*="perspective"], .sh-under a[href*="watchtower"]').count()).toBe(0);
    const text = await page.evaluate(() => document.querySelector('.sh-hero')!.textContent || '') + await page.evaluate(() => '' + ' ' + (document.querySelector('.sh-under')!.textContent || '') + ' ' + Array.from(document.querySelectorAll('.sh-hero [aria-label], .sh-hero [alt]')).map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('alt') || '')).join(' '));
    for (const bad of [/perspective/i, /watchtower/i, /two apps/i, /two of my apps/i, /case study/i, /\blive\b/i, /\bsample\b/i, /placeholder/i, /today/i, /headline/i, /Take a look/, /\[[^\]]*\]/]) expect(text, String(bad)).not.toMatch(bad);
    await expect(page.locator('.sh-intro')).toHaveText('The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.');
    expect(await page.locator('#work a[href="/work/perspective/"]').count()).toBeGreaterThan(0);
    expect(await page.locator('#work a[href="/work/watchtower/"]').count()).toBeGreaterThan(0);
  });
});

test.describe('r4: no outside request, no page error', () => {
  for (const [name, opts] of [
    ['desktop pinned', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
    ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
    ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
  ] as const) {
    test.describe(name, () => {
      test.use(opts);
      for (const design of ['classic', 'liquid']) {
        test(design + ': every request stays on this site through the whole hero', async ({ page }) => {
          const outside: string[] = [];
          page.on('request', (r) => { const u = new URL(r.url()); if (!/^(127\.0\.0\.1|localhost)$/.test(u.hostname) && u.protocol.startsWith('http')) outside.push(r.method() + ' ' + r.url()); });
          const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
          await page.goto('/?design=' + design); await ready(page);
          if (name === 'desktop pinned') { for (const f of [0, 0.3, 0.5, 0.8, 1]) { await toP(page, f); await page.waitForTimeout(250); } }
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(800);
          await page.waitForLoadState('networkidle');
          expect(outside, 'requests to other hosts').toEqual([]);
          expect(errors).toEqual([]);
        });
      }
    });
  }
});

// ---------- Standard: engineering look with drawing details (11 Dec 2026) ----------
const views = [
  ['desktop', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
  ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
] as const;
const NAVY = 'rgb(11, 17, 24)';

// Flat: no shadow, no blur, no gradient, square corners, anywhere on the home page. The fine grid is a line pattern (an SVG
// data image), not a gradient, so it passes.
const flatIssues = (page: Page) => page.evaluate(() => {
  const out: string[] = [];
  for (const el of document.querySelectorAll('.theme-root *, .ds, .ds *')) {
    for (const pseudo of [null, '::before', '::after'] as const) {
      const c = getComputedStyle(el, pseudo);
      if (pseudo && c.content === 'none') continue;
      const r = (el as HTMLElement).getBoundingClientRect(); if (!pseudo && r.width === 0 && r.height === 0) continue;
      const issues = [];
      if (c.boxShadow !== 'none') issues.push('shadow');
      if (c.textShadow !== 'none') issues.push('text-shadow');
      if (c.backdropFilter && c.backdropFilter !== 'none') issues.push('backdrop');
      if (c.filter && /blur/.test(c.filter)) issues.push('blur');
      if (/gradient/.test(c.backgroundImage)) issues.push('gradient');
      if (['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].some((k) => parseFloat((c as unknown as Record<string, string>)[k]) > 0)) issues.push('radius');
      if (issues.length) out.push((el.className || el.tagName) + (pseudo || '') + ': ' + issues.join(','));
    }
  }
  return [...new Set(out)].slice(0, 20);
});

test.describe('Standard: no scene pictures', () => {
  for (const [name, opts] of views) {
    for (const scheme of ['light', 'dark'] as const) {
      test.describe(name + ', ' + scheme, () => {
        test.use({ ...opts, colorScheme: scheme });
        test('Standard never requests a scene image, from load to the bottom of the page', async ({ page }) => {
          const scenes: string[] = [];
          page.on('request', (r) => { if (/\/assets\/scenes\//.test(r.url()) || /scene-(far|near)/.test(r.url())) scenes.push(r.url()); });
          await page.goto('/'); await ready(page);
          await page.waitForLoadState('load'); await page.waitForTimeout(400);
          for (const y of [400, 1200, 3000]) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(500);
          await page.waitForLoadState('networkidle');
          expect(scenes, 'scene requests in Standard').toEqual([]);
          await expect(page.locator('.sh-layer-img, .sh-far img, .sh-near img')).toHaveCount(0);
          for (const sel of ['.sh-far', '.sh-near', '.sh-sky']) await expect(page.locator(sel), sel).toBeHidden();
        });
      });
    }
  }
});

test.describe('Standard: engineering drawing', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('desktop, ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });
      test('navy hero drawn in lines: the globe cropped like a planet edge, orbital arcs, rulers, numbered callouts, a ruled kicker, the headline bottom left; flat; axe clean', async ({ page }) => {
        await page.goto('/'); await ready(page);
        const bg = (s: string) => page.locator(s).first().evaluate((e) => getComputedStyle(e).backgroundColor);
        expect(await bg('.theme-root')).toBe(scheme === 'light' ? 'rgb(241, 241, 236)' : 'rgb(16, 26, 37)');
        for (const s of ['.sh-hero', '#work', 'header.ddf8e3cd', 'footer.dc34dde5']) expect(await bg(s), s).toBe(NAVY);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        const hero = (await page.locator('.sh-hero').boundingBox())!;
        expect(hero.height).toBeGreaterThan(560); expect(hero.height).toBeLessThan(900);
        // the headline: Inter, medium, tight, set bottom left
        const t = (await page.locator('.sh-title').boundingBox())!;
        expect(await page.locator('.sh-title').evaluate((e) => { const c = getComputedStyle(e); return [c.fontFamily.includes('Inter'), c.fontWeight, c.fontStyle, parseFloat(c.letterSpacing) < 0].join(' '); })).toBe('true 500 normal true');
        expect(t.x).toBeLessThan(100);
        expect(t.y + t.height).toBeGreaterThan(hero.y + hero.height * 0.7);
        // the kicker: mono, uppercase, in a ruled box at the top left
        expect(await page.locator('.sh-eyebrow').evaluate((e) => { const c = getComputedStyle(e); return [c.fontFamily.includes('JetBrains'), c.textTransform, c.borderTopWidth, c.borderLeftWidth].join(' '); })).toBe('true uppercase 1px 1px');
        // the globe: the canvas fills the hero, the sphere's centre is outside it (lower right), so only its edge shows;
        // no glow; the top left of the canvas is empty and the bottom right is sphere
        expect(await page.locator('.sh-hero').evaluate((e) => getComputedStyle(e).getPropertyValue('--sh-glow').trim())).toMatch(/^(#0000|#00000000|rgba\(0, 0, 0, 0\)|transparent)$/);
        const gy = await page.locator('.sh-globe').evaluate((e) => parseFloat(getComputedStyle(e).getPropertyValue('--sh-gy')));
        expect(gy).toBeGreaterThan(1);
        const px = await page.locator('.sh-globe').evaluate((c) => {
          const cv = c as HTMLCanvasElement; const x = cv.getContext('2d')!;
          const a = (fx: number, fy: number) => x.getImageData(Math.floor(cv.width * fx), Math.floor(cv.height * fy), 1, 1).data[3];
          return { tl: a(0.1, 0.1), br: a(0.95, 0.95), w: cv.getBoundingClientRect().width };
        });
        expect(px.tl, 'top left of the canvas is empty').toBe(0);
        expect(px.br, 'bottom right is the sphere').toBeGreaterThan(200);
        expect(px.w).toBeGreaterThan(1400);
        // line work and callouts, decorative only
        await expect(page.locator('.sh-eng')).toBeVisible();
        await expect(page.locator('.sh-eng')).toHaveAttribute('aria-hidden', 'true');
        await expect(page.locator('.sh-eng ellipse')).toHaveCount(3);
        expect(await page.locator('.sh-eng-ticks line').count()).toBeGreaterThan(60);
        await expect(page.locator('.sh-callouts')).toHaveAttribute('aria-hidden', 'true');
        // r2 A1: numbered balloons only, no words
        await expect(page.locator('.sh-co')).toHaveCount(2);
        await expect(page.locator('.sh-co')).toHaveText(['01', '02']);
        for (const s of ['.sh-co-1', '.sh-co-2']) await expect(page.locator(s)).toBeVisible();
        expect(await page.locator('.sh-co-1').evaluate((e) => getComputedStyle(e, '::before').borderTopWidth)).toBe('1px');
        await expect(page.locator('.sh-scenes-gen')).toBeHidden();
        expect(await flatIssues(page)).toEqual([]);
        expect(await axeHero(page)).toEqual([]);
      });

      test('below the hero: numbered dimension-line heads, a mosaic of real captures, three skill columns, a ruled experience table, a title-block footer; axe clean', async ({ page }) => {
        await page.goto('/'); await ready(page);
        const nums = await page.evaluate(() => [['#work', '.dd0f0a46'], ['#demo', '.dd0f0a46'], ['#ask', '.dd0f0a46'], ['#experience', '.d3eacecf'], ['#about', '.dfbfe816'], ['#contact', '.dfbfe816']].map(([s, h]) => {
          const el = document.querySelector(s + ' ' + h)!; const c = getComputedStyle(el), a = getComputedStyle(el, '::after');
          return [getComputedStyle(el, '::before').content, c.fontFamily.includes('Inter'), c.fontWeight, c.borderTopWidth, a.borderLeftWidth, a.borderRightWidth].join(' ');
        }));
        expect(nums).toEqual(['01', '02', '03', '04', '05', '06'].map((n) => '"' + n + '" true 500 1px 1px 1px'));
        // the mosaic: the first project wide (picture beside text), then a three-column grid with the second and last tiles
        // two columns wide; each picture is the app's own capture, uncropped in its pixels, with its tag in a strip above it (r2 A5)
        const rows = page.locator('#work article');
        await expect(rows).toHaveCount(8);
        const p1 = await page.locator('#p1').evaluate((a) => { const pic = a.querySelector('.d40eaa52')!.getBoundingClientRect(), h = a.querySelector('h3')!.getBoundingClientRect(); return { pic: pic.x + pic.width, h: h.x }; });
        expect(p1.h).toBeGreaterThanOrEqual(p1.pic);
        const w = (s: string) => page.locator(s).evaluate((e) => e.getBoundingClientRect().width);
        const [w2, w3, w8] = [await w('#p2'), await w('#p3'), await w('#p8')];
        expect(w2 / w3).toBeGreaterThan(1.9); expect(w8 / w3).toBeGreaterThan(1.9);
        // the captures load lazily: bring each tile into view and wait for its picture before reading it
        for (const r of await rows.all()) { await r.scrollIntoViewIfNeeded(); }
        await page.waitForFunction(() => [...document.querySelectorAll('#work article img')].every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0));
        const tiles = await rows.evaluateAll((els) => els.map((a) => {
          const pic = a.querySelector('.d40eaa52, .de0f1b89')!.getBoundingClientRect(), lab = a.querySelector('.d2240b9e')!.getBoundingClientRect();
          const img = a.querySelector('img') as HTMLImageElement | null; const c = getComputedStyle(a);
          return { onPic: Math.abs(lab.x - pic.x) < 2 && lab.bottom <= pic.top + 1 && pic.top - lab.bottom < 2, mono: getComputedStyle(a.querySelector('.d2240b9e')!).fontFamily.includes('JetBrains'), border: c.borderTopWidth, fit: img ? getComputedStyle(img).objectFit : 'none', natural: img ? img.naturalWidth : 0 };
        }));
        for (const t of tiles) { expect(t.onPic).toBe(true); expect(t.mono).toBe(true); expect(t.border).toBe('1px'); expect(t.fit).toBe('cover'); expect(t.natural).toBeGreaterThan(200); }
        // r2 A2 (Jeffrey, 13 Dec 06:31 ET): the stack line and the "How it was built" line show on every tile that has them
        // (the markup has 7 stack lines, none on #p3, and 7 how-built lines, none on #p8; every tile shows at least one)
        await expect(page.locator('#work .db20dc21')).toHaveCount(7);
        expect(await page.locator('#work article').evaluateAll((els) => els.every((a) => a.querySelector('.db20dc21, .dd5526a4')))).toBe(true);
        for (const e of await page.locator('#work .db20dc21, #work .dd5526a4').all()) {
          await expect(e).toBeVisible();
          expect(await e.evaluate((n) => { const r = n.getBoundingClientRect(); const c = getComputedStyle(n); return r.width > 100 && r.height > 10 && c.clipPath === 'none' && parseFloat(c.fontSize) >= 12; })).toBe(true);
        }
        expect(await page.locator('#work .dd5526a4').count()).toBeGreaterThanOrEqual(7);
        await expect(page.locator('#p5')).toContainText('all against test servers on my own computer');
        await expect(page.locator('#p5 .db20dc21')).toBeVisible();
        for (const href of ['/work/perspective/', '/work/watchtower/']) expect(await page.locator('#work a[href="' + href + '"]').count()).toBeGreaterThan(0);
        // skills: three columns, a rule above each
        expect(await page.locator('#experience .pf-skillgroups').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(3);
        for (const b of await page.locator('#experience .pf-sg').evaluateAll((els) => els.map((e) => getComputedStyle(e).borderTopWidth))) expect(b).toBe('2px');
        // experience: a ruled table, title | organisation | date on one line
        const er = await page.locator('#experience .d96d85e5').first().evaluate((r) => { const b = (s: string) => r.querySelector(s)!.getBoundingClientRect(); return { grid: getComputedStyle(r).display, rule: getComputedStyle(r).borderTopWidth, t: b('.d21a1be8'), o: b('.d291b3e9'), d: b('.dee8035b') }; });
        expect(er.grid).toBe('grid'); expect(er.rule).toBe('1px');
        expect(er.t.x).toBeLessThan(er.o.x); expect(er.o.x).toBeLessThan(er.d.x); expect(Math.abs(er.t.y - er.d.y)).toBeLessThan(12);
        // footer: a title block, ruled cells in mono
        const foot = await page.locator('footer.dc34dde5 .dac3d14f').evaluate((e) => { const c = getComputedStyle(e); return [c.display, c.fontFamily.includes('JetBrains'), c.textTransform, getComputedStyle(e.firstElementChild!).borderTopWidth].join(' '); });
        expect(foot).toBe('grid true uppercase 1px');
        await expect(page.locator('footer')).toContainText('Jeffrey Gomez');
        // square outline buttons with an amber hover
        const cta = page.locator('.sh-cta-2').first();
        await cta.hover(); await page.waitForTimeout(250);
        expect(await cta.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgb(242, 169, 59)');
        const res = await new AxeBuilder({ page }).analyze();
        expect(res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
      });
    });
  }

  test.describe('phone', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    test('the drawing fits: kicker above the headline over the planet edge (no balloons on a phone); the mosaic and skills go to one column; nothing scrolls sideways', async ({ page }) => {
      await page.goto('/'); await ready(page);
      const y = await page.evaluate(() => ['.sh-eyebrow', '.sh-title'].map((s) => document.querySelector(s)!.getBoundingClientRect().top));
      for (let i = 1; i < y.length; i++) expect(y[i]).toBeGreaterThan(y[i - 1]);
      await expect(page.locator('.sh-callouts')).toBeHidden();
      const t = (await page.locator('.sh-title').boundingBox())!;
      expect(t.x + t.width).toBeLessThanOrEqual(390);
      const w = (s: string) => page.locator(s).evaluate((e) => e.getBoundingClientRect().width);
      expect(Math.abs((await w('#p2')) - (await w('#p3')))).toBeLessThan(2);
      expect(await page.locator('#experience .pf-skillgroups').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      expect(await axeHero(page)).toEqual([]);
    });
  });

  test.describe('reduced motion', () => {
    test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    test('the globe is one still frame and nothing in the hero drifts on scroll', async ({ page }) => {
      await page.goto('/'); await ready(page); await page.waitForTimeout(500);
      const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
      const box = () => page.evaluate(() => ['.sh-globe-box', '.sh-title'].map((s) => { const r = document.querySelector(s)!.getBoundingClientRect(); return [Math.round(r.width), getComputedStyle(document.querySelector(s)!).transform].join(' '); }));
      const a = await shot(), b0 = await box(); await page.waitForTimeout(900);
      expect(await shot()).toBe(a);
      await page.evaluate(() => window.scrollTo(0, 300)); await page.waitForTimeout(300);
      expect(await box()).toEqual(b0);
      for (const s of ['.sh-globe-box', '.sh-title']) expect(await page.locator(s).evaluate((e) => getComputedStyle(e).transform), s).toBe('none');
    });
  });

  test.describe('motion allowed', () => {
    test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    test('the globe turns slowly; on scroll the headline drifts up a little and the planet down a little, without scaling or tilting', async ({ page }) => {
      await page.goto('/'); await ready(page); await page.waitForTimeout(1000);
      const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
      const a = await shot(); await page.waitForTimeout(700); expect(await shot()).not.toBe(a);
      const w0 = await globeWidth(page);
      const ty = (s: string) => page.locator(s).evaluate((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m42);
      await page.evaluate(() => window.scrollTo(0, 450)); await page.waitForTimeout(400);
      expect(await globeWidth(page)).toBe(w0);
      const tTitle = await ty('.sh-title'), tGlobe = await ty('.sh-globe-box');
      expect(tTitle).toBeLessThan(-5); expect(tTitle).toBeGreaterThan(-60);
      expect(tGlobe).toBeGreaterThan(3); expect(tGlobe).toBeLessThan(30);
      expect(await scaleOf(page, '.sh-globe-box')).toBeCloseTo(1, 3);
    });
  });
});

// ---------- Standard r2 (13 Dec 2026): Claude's review of 2b39e74, items A1-A5 and B6-B8 ----------
const r2Sizes = [[1440, 900, false], [1280, 720, false], [1100, 700, false], [1024, 768, false], [900, 700, false], [820, 1180, true], [390, 844, true], [360, 640, true]] as const;
test.describe('Standard r2: the hero at eight sizes', () => {
  for (const [w, h, mob] of r2Sizes) {
    for (const scheme of ['light', 'dark'] as const) {
      test.describe(w + 'x' + h + ', ' + scheme, () => {
        test.use({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce', colorScheme: scheme });
        test('B6 the switch never covers the scroll hint; B7 the kicker keeps a right margin; B8 no marker touches the headline; A1 no balloon carries words; A4 "drawn in code" once', async ({ page }) => {
          await page.goto('/'); await ready(page);
          const g = await page.evaluate(() => {
            const vis = (e: Element) => getComputedStyle(e).display !== 'none' && getComputedStyle(e.parentElement!).display !== 'none';
            const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
            const ov = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
            const hint = box('.sh-hint'), t = box('.sh-title'), ey = box('.sh-eyebrow');
            const marks = [...document.querySelectorAll('.sh-eng-marks rect')].filter((m) => getComputedStyle(m.parentElement!).display !== 'none').map((m) => m.getBoundingClientRect());
            const cos = [...document.querySelectorAll('.sh-co')].filter(vis);
            const words = (document.querySelector('.sh-hero')!.textContent || '') + ' ' + (document.querySelector('.sh-under') as HTMLElement).innerText + ' ' + (document.querySelector('.sh-hero') as HTMLElement).innerText;
            return {
              hintDs: ov(hint, box('.ds')), hintFab: ov(hint, box('.ch-fab')), hintInView: hint.bottom <= innerHeight + 1,
              eyGap: innerWidth - ey.right, eyLeft: ey.left, markOnTitle: marks.some((m) => ov(m, t)), markOnEy: marks.some((m) => ov(m, ey)),
              coText: cos.map((c) => (c.textContent || '').trim()), coHit: cos.some((c) => { const r = c.getBoundingClientRect(); return ov(r, t) || ov(r, ey) || r.right > innerWidth; }),
              visibleDrawn: ((document.querySelector('.sh-under') as HTMLElement).innerText.match(/drawn in code/gi) || []).length + ((document.querySelector('.sh-hero') as HTMLElement).innerText.match(/drawn in code/gi) || []).length,
              words: words.length,
            };
          });
          expect(g.hintDs, 'switch over the hint').toBe(false);
          expect(g.hintFab, 'chat button over the hint').toBe(false);
          expect(g.hintInView).toBe(true);
          expect(g.eyGap, 'kicker right margin').toBeGreaterThanOrEqual(Math.min(20, g.eyLeft) - 1);
          expect(g.markOnTitle, 'marker on the headline').toBe(false);
          expect(g.markOnEy, 'marker under the kicker').toBe(false);
          for (const t of g.coText) expect(t).toMatch(/^\d\d$/);
          expect(g.coHit).toBe(false);
          expect(g.visibleDrawn, '"drawn in code" on screen in the hero and the text under it').toBe(1);
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        });
      });
    }
  }
});

test.describe('Standard r2: A1 balloons start at the fixed orbit markers', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('two numbered balloons, each leader line starting at a marker on an orbit (not on the turning globe), no words, no pin', async ({ page }) => {
    await page.goto('/'); await ready(page);
    const g = await page.evaluate(() => {
      const m = [...document.querySelectorAll('.sh-eng-marks rect')].map((r) => { const b = r.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
      const c = [...document.querySelectorAll('.sh-co')].map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y + b.height / 2, getComputedStyle(e, '::after').content, getComputedStyle(e, '::before').borderTopWidth]; });
      return { m, c };
    });
    expect(g.c.length).toBe(2); expect(g.m.length).toBe(2);
    g.c.forEach(([x, y, after, line], i) => {
      expect(Math.abs((x as number) - g.m[i][0])).toBeLessThan(6); expect(Math.abs((y as number) - g.m[i][1])).toBeLessThan(4);
      expect(after).toBe('none'); expect(line).toBe('1px');
    });
    await expect(page.locator('.sh-co-t')).toHaveCount(0);
  });
});

// A3: the other pages carry the Standard look; Liquid does not change.
const r2Pages = ['/work/perspective/', '/work/mission-control/', '/work/mission-control/office/', '/work/cell-explorer/', '/projects/', '/board/', '/zoom/', '/how-i-work/', '/story/', '/es/'];
test.describe('Standard r2: A3 the other pages', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe(scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      for (const path of r2Pages) {
        test(path + ': off-white or navy band, a navy header, Inter headline, square corners, no shadows, no green or pill buttons', async ({ page }) => {
          await page.goto(path);
          const g = await page.evaluate(() => {
            const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
            const bad: string[] = [];
            for (const el of document.querySelectorAll('.theme-root *')) {
              const c = getComputedStyle(el); const r = el.getBoundingClientRect(); if (!r.width) continue;
              if (parseFloat(c.borderTopLeftRadius) > 0) bad.push('radius ' + el.className);
              if (c.boxShadow !== 'none') bad.push('shadow ' + el.className);
              if (c.backgroundColor === 'rgb(31, 77, 63)' || c.backgroundColor === 'rgb(140, 195, 174)') bad.push('green ' + el.className);
              if (/Newsreader/.test(c.fontFamily) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) bad.push('serif ' + el.tagName + '.' + el.className);
            }
            return { root: cs('.theme-root').backgroundColor, header: cs('header.d02cdccc').backgroundColor, h1: cs('h1').fontFamily, bad: [...new Set(bad)].slice(0, 10) };
          });
          expect(g.root).toBe(scheme === 'light' ? 'rgb(241, 241, 236)' : 'rgb(16, 26, 37)');
          expect(g.header).toBe('rgb(11, 17, 24)');
          expect(g.h1).toMatch(/Inter/);
          expect(g.bad).toEqual([]);
          const res = await new AxeBuilder({ page }).analyze();
          expect(res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
        });
      }
    });
  }
  test('Liquid keeps its own look on the same pages', async ({ page }) => {
    for (const path of ['/work/perspective/', '/projects/']) {
      await page.goto(path + '?design=liquid');
      await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
      const root = await page.locator('.theme-root').evaluate((e) => getComputedStyle(e).backgroundColor);
      expect(root).not.toBe('rgb(241, 241, 236)');
      expect(await page.locator('header.d02cdccc').evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe('rgb(11, 17, 24)');
    }
  });
});
