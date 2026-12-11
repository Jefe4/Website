import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { statSync } from 'node:fs';

// Space home, branch layered-scenes (11 Dec 2026; Phase 1 of the layered-scenes brief). The hero is a layered scene, back to
// front: far layer (generated nebula), code-drawn stars, headline, code-drawn globe, near layer (generated dust at the corners).
// On wide screens with motion allowed the stage is pinned for a 320vh track: the globe starts low, its top edge meeting only the
// bottom of the second headline line, then rises over the words and grows; the headline is gone by 25% of the track and the near
// layer by 30%. Phones and reduced motion get the stacked layout; reduced motion is one still frame. No script gets the far layer
// as a plain background and the headline. The hero names neither Perspective nor Watchtower (r4) and makes no outside request.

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

for (const design of ['classic', 'liquid'] as const) {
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
        const order = await page.locator('.sh-stage').evaluate((st) => [...st.children].map((c) => c.className.split(' ')[0]));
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
  test('both layers load after the page load, from this site, and the 1600-wide pair is 300 KB or less', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url().split('/').pop()!); });
    await page.goto('/'); await ready(page);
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
  test('the draft line under the hero is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
  });
});

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('type, italic second line, nebula strength and globe size change with the switch, and back', async ({ page }) => {
    await page.goto('/?design=classic');
    await ready(page);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { head: cs('.sh-title').fontFamily, weight: cs('.sh-title').fontWeight, italic: cs('.sh-l2').fontStyle, far: Number(cs('.sh-far img').opacity), globe: document.querySelector('.sh-globe-box')!.getBoundingClientRect().width };
    });
    await expect(page.locator('.sh-far[data-loaded]')).toHaveCount(1);
    await expect.poll(async () => (await look()).far).toBeGreaterThan(0.6);
    const std = await look();
    expect(std.head).toMatch(/Newsreader/); expect(std.weight).toBe('400'); expect(std.italic).toBe('italic');
    expect(std.far).toBeGreaterThan(0.6); expect(std.far).toBeLessThan(0.8);
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect.poll(async () => (await look()).globe).toBeGreaterThan(std.globe * 1.05);
    const liq = await look();
    expect(liq.head).toMatch(/Inter/); expect(liq.weight).toBe('600'); expect(liq.italic).toBe('normal');
    await expect.poll(async () => (await look()).far).toBeGreaterThan(0.95);
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect.poll(async () => (await look()).globe).toBeLessThan(std.globe * 1.02);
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
    for (const design of ['classic', 'liquid']) {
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
  test('390 to 1024 wide mid-hero: the layout switches cleanly, one headline, one globe, no panels on top of each other', async ({ page }) => {
    await page.goto('/'); await ready(page);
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
  test('shows the far layer as a plain background and the headline; no globe, no capture of any app, no hint; the skip link works', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    await expect(page.locator('.sh-globe-box')).toBeHidden();
    await expect(page.locator('.sh-hint')).toBeHidden();
    expect(await page.locator('.sh-far img').count()).toBe(1);
    await expect(page.locator('.sh-near img')).toHaveCount(0);
    await expect(page.locator('.sh-hero img[src*="capture"], .sh-hero .sh-capture')).toHaveCount(0);
    await expect(page.locator('.sh-intro')).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link can be focused and jumps past the globe; the hero has no other focusable controls', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    expect(await page.locator('.sh-hero a, .sh-hero button, .sh-hero [tabindex]').count()).toBe(1);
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
    const text = await page.evaluate(() => (document.querySelector('.sh-hero')!.textContent || '') + ' ' + (document.querySelector('.sh-under')!.textContent || '') + ' ' + Array.from(document.querySelectorAll('.sh-hero [aria-label], .sh-hero [alt]')).map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('alt') || '')).join(' '));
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
