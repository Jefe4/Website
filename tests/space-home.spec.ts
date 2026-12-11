import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { statSync } from 'node:fs';

// Space home, branch layered-scenes (11 Dec 2026; Phase 1 of the layered-scenes brief). The hero is a layered scene, back to
// front: far layer (generated nebula), code-drawn stars, headline, code-drawn globe, near layer (generated dust at the corners).
// On wide screens with motion allowed the stage is pinned for a 320vh track: the globe starts low, its top edge meeting only the
// bottom of the second headline line, then rises over the words and grows; the headline is gone by 25% of the track and the near
// layer by 30%. Phones and reduced motion get the stacked layout; reduced motion is one still frame. No script gets the far layer
// as a plain background and the headline. The hero names neither Perspective nor Watchtower (r4) and makes no outside request.
// Standard print (11 Dec 2026): all of the above is now Liquid only. Standard is a flat editorial print page: a masthead band,
// a large serif headline set left, the globe as an ink line drawing in a side column with a caption, a numbered contents list,
// no scene pictures (never requested), no stars, no pinning, square corners, no shadows. No script always gets Standard, so
// no script gets no scene picture either.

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
        const order = await page.locator('.sh-stage').evaluate((st) => [...st.children].map((c) => c.className.split(' ')[0]).filter((c) => !['sh-cols', 'sh-fig', 'sh-toc'].includes(c)));
        for (const sel of ['.sh-cols', '.sh-fig', '.sh-toc']) await expect(page.locator(sel), sel + ' is Standard only').toBeHidden();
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
  test('the draft line under the hero: whole in Liquid; in Standard, which shows no generated scene, only its two true sentences', async ({ page }) => {
    await page.goto('/?design=liquid');
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
    await expect(page.locator('.sh-scenes-gen')).toBeVisible();
    await page.goto('/?design=classic');
    await expect(page.locator('.sh-scenes-gen')).toBeHidden();
    expect((await page.locator('.sh-scenes-note').innerText()).trim()).toBe('The globe is drawn in code. Every app screen is a real capture.');
  });
});

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the switch changes the whole format: print page with no scene pictures in Standard, pinned space scene in Liquid, and back', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url()); });
    await page.goto('/?design=classic');
    await ready(page);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { head: cs('.sh-title').fontFamily, weight: cs('.sh-title').fontWeight, italic: cs('.sh-l2').fontStyle, pos: cs('.sh-stage').position, far: cs('.sh-far').display, toc: cs('.sh-toc').display };
    });
    const std = await look();
    expect(std.head).toMatch(/Newsreader/); expect(std.weight).toBe('400'); expect(std.italic).toBe('italic');
    expect(std.pos).not.toBe('sticky'); expect(std.far).toBe('none'); expect(std.toc).toBe('block');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    await expect(page.locator('.sh-layer-img')).toHaveCount(0);
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
    await expect(page.locator('.sh-far[data-loaded]')).toHaveCount(1);
    const liq = await look();
    expect(liq.head).toMatch(/Inter/); expect(liq.weight).toBe('600'); expect(liq.italic).toBe('normal');
    expect(liq.pos).toBe('sticky'); expect(liq.toc).toBe('none');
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
  test('shows the printed Standard page: the headline, no scene picture, no globe, no capture of any app, no hint; the skip link works', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    await expect(page.locator('.sh-globe-box')).toBeHidden();
    await expect(page.locator('.sh-hint')).toBeHidden();
    expect(await page.locator('.sh-far img, .sh-near img').count()).toBe(0);
    await expect(page.locator('.sh-fig')).toBeHidden();
    await expect(page.locator('.sh-toc')).toBeVisible();
    await expect(page.locator('.sh-near img')).toHaveCount(0);
    await expect(page.locator('.sh-hero img[src*="capture"], .sh-hero .sh-capture')).toHaveCount(0);
    await expect(page.locator('.sh-intro')).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link can be focused and jumps past the globe; Liquid has no other focusable control in the hero, Standard only its six contents links', async ({ page }) => {
    await page.goto('/?design=liquid'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    const visibleFocusable = () => page.locator('.sh-hero a, .sh-hero button, .sh-hero [tabindex]').evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent !== null || e.classList.contains('sh-skip')).map((e) => e.getAttribute('href')));
    expect(await visibleFocusable()).toEqual(['#after-globe']);
    await page.goto('/?design=classic'); await ready(page);
    expect(await visibleFocusable()).toEqual(['#after-globe', '#work', '#demo', '#ask', '#experience', '#about', '#contact']);
    await page.locator('.sh-skip').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('.sh-toc a').first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#work$/);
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
    // The Standard contents list repeats the header's own link words ("Live demo" among them); it is checked on its own below.
    await expect(page.locator('.sh-toc a')).toHaveText(['01 Work', '02 Live demo', '03 Ask', '04 Experience', '05 About', '06 Get in touch']);
    const text = await page.evaluate(() => { const h = document.querySelector('.sh-hero')!.cloneNode(true) as HTMLElement; h.querySelector('.sh-toc')?.remove(); return h.textContent || ''; }) + await page.evaluate(() => '' + ' ' + (document.querySelector('.sh-under')!.textContent || '') + ' ' + Array.from(document.querySelectorAll('.sh-hero [aria-label]:not(.sh-toc), .sh-hero [alt]')).map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('alt') || '')).join(' '));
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

// ---------- Standard print (11 Dec 2026) ----------
const views = [
  ['desktop', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
  ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
] as const;

test.describe('Standard print: no scene pictures', () => {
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

test.describe('Standard print: a magazine front page', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('desktop, ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });
      test('masthead, left serif cover line, captioned ink globe in the side column, numbered contents, visible column grid; flat; axe clean', async ({ page }) => {
        await page.goto('/'); await ready(page);
        const paper = await page.locator('.theme-root').evaluate((e) => getComputedStyle(e).backgroundColor);
        expect(paper).toBe(scheme === 'light' ? 'rgb(246, 244, 238)' : 'rgb(27, 26, 24)');
        expect(await page.locator('.sh-hero').evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(paper);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        const hero = (await page.locator('.sh-hero').boundingBox())!;
        expect(hero.height).toBeLessThan(900 * 1.2);
        // masthead band: a heavy rule above, a hairline below
        const mast = await page.locator('.sh-eyebrow').evaluate((e) => { const c = getComputedStyle(e); return [c.borderTopWidth, c.borderBottomWidth, c.fontVariantCaps]; });
        expect(mast).toEqual(['4px', '1px', 'all-small-caps']);
        // the cover line: Newsreader, set left; the figure sits to its right, in the side column
        const t = (await page.locator('.sh-title').boundingBox())!, g = (await page.locator('.sh-globe-box').boundingBox())!, e = (await page.locator('.sh-eyebrow').boundingBox())!;
        expect(Math.abs(t.x - e.x)).toBeLessThan(2);
        expect(g.x).toBeGreaterThan(t.x + 1440 * 0.45);
        expect(g.width).toBeGreaterThan(240); expect(g.width).toBeLessThan(420);
        expect(await page.locator('.sh-title').evaluate((e) => [getComputedStyle(e).fontFamily, getComputedStyle(e).textAlign].join('|'))).toMatch(/Newsreader.*\|(left|start)$/);
        await expect(page.locator('.sh-fig')).toHaveText('The globe is drawn in code.');
        const fig = (await page.locator('.sh-fig').boundingBox())!;
        expect(fig.y).toBeGreaterThanOrEqual(g.y + g.height - 1); expect(Math.abs(fig.x - g.x)).toBeLessThan(2);
        // the contents: six numbered links to the page's own sections
        const toc = page.getByRole('navigation', { name: 'Contents' });
        await expect(toc.getByRole('link')).toHaveCount(6);
        for (const [i, href] of ['#work', '#demo', '#ask', '#experience', '#about', '#contact'].entries()) {
          await expect(toc.getByRole('link').nth(i)).toHaveAttribute('href', href);
          await expect(page.locator(href)).toHaveCount(1);
        }
        // the column grid is drawn, twelve columns
        await expect(page.locator('.sh-cols span')).toHaveCount(12);
        await expect(page.locator('.sh-cols')).toBeVisible();
        // the globe is an ink line drawing on paper: no glow, and the canvas is mostly paper with ink lines
        expect(await page.locator('.sh-hero').evaluate((e) => getComputedStyle(e).getPropertyValue('--sh-glow').trim())).toMatch(/^(#0000|#00000000|rgba\(0, 0, 0, 0\)|transparent)$/);
        const px = await page.locator('.sh-globe').evaluate((c, light) => {
          const cv = c as HTMLCanvasElement; const x = cv.getContext('2d')!; const d = x.getImageData(0, 0, cv.width, cv.height).data;
          let paperish = 0, inky = 0, n = 0;
          for (let i = 0; i < d.length; i += 4 * 37) { if (d[i + 3] < 200) continue; n++; const l = (d[i] + d[i + 1] + d[i + 2]) / 3; if (light ? l > 225 : l < 40) paperish++; else if (light ? l < 120 : l > 150) inky++; }
          return { paperish: paperish / n, inky: inky / n, n };
        }, scheme === 'light');
        expect(px.n).toBeGreaterThan(100);
        expect(px.paperish, 'the globe is mostly paper').toBeGreaterThan(0.6);
        expect(px.inky, 'with ink lines').toBeGreaterThan(0.01);
        // flat: no shadow, no blur, no gradient, square corners, anywhere on the home page
        const bad = await page.evaluate(() => {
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
              if (/gradient/.test(c.backgroundImage)) issues.push('gradient');
              if (['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].some((k) => parseFloat((c as unknown as Record<string, string>)[k]) > 0)) issues.push('radius');
              if (issues.length) out.push((el.className || el.tagName) + (pseudo || '') + ': ' + issues.join(','));
            }
          }
          return [...new Set(out)].slice(0, 20);
        });
        expect(bad).toEqual([]);
        expect(await axeHero(page)).toEqual([]);
      });

      test('below the hero: numbered pull-quote heads, Selected work as an indexed list, rules for boxes, a colophon footer; axe clean', async ({ page }) => {
        await page.goto('/'); await ready(page);
        const nums = await page.evaluate(() => [['#work', '.dd0f0a46'], ['#demo', '.dd0f0a46'], ['#ask', '.dd0f0a46'], ['#experience', '.d3eacecf'], ['#about', '.dfbfe816'], ['#contact', '.dfbfe816']].map(([s, h]) => {
          const el = document.querySelector(s + ' ' + h)!; const c = getComputedStyle(el); return [getComputedStyle(el, '::before').content, c.fontFamily.includes('Newsreader'), c.fontStyle, c.borderTopWidth].join(' ');
        }));
        expect(nums).toEqual(['"01" true italic 4px', '"02" true italic 4px', '"03" true italic 4px', '"04" true italic 4px', '"05" true italic 4px', '"06" true italic 4px']);
        // the work index: one row per project, label | title | line | thumbnail, a hairline above each row
        const rows = page.locator('#work article');
        await expect(rows).toHaveCount(8);
        const geo = await rows.evaluateAll((els) => els.map((a) => {
          const b = (s: string) => a.querySelector(s)!.getBoundingClientRect();
          const pic = a.querySelector('.d40eaa52, .de0f1b89')!.getBoundingClientRect(), h = a.querySelector('h3')!.getBoundingClientRect();
          return { label: b('.d2240b9e').x, title: h.x, line: b('.d3f1bf2f').x, pic: pic.x, picW: pic.width, rule: getComputedStyle(a).borderTopWidth, top: a.getBoundingClientRect().top, sameRow: Math.abs(b('.d2240b9e').y - h.y) < 12 };
        }));
        for (const r of geo) {
          expect(r.label).toBeLessThan(r.title); expect(r.title).toBeLessThan(r.line); expect(r.line).toBeLessThan(r.pic);
          expect(r.picW).toBeLessThanOrEqual(121); expect(r.rule).toBe('1px'); expect(r.sameRow).toBe(true);
        }
        for (let i = 1; i < geo.length; i++) expect(geo[i].top).toBeGreaterThan(geo[i - 1].top);
        // the stack and how-built lines stay in the page for screen readers
        expect(await page.locator('#work .db20dc21').first().evaluate((e) => getComputedStyle(e).clipPath)).toBe('inset(50%)');
        expect((await page.locator('#work .db20dc21').first().textContent())!.length).toBeGreaterThan(5);
        // every case-study and live link is still there
        for (const href of ['/work/perspective/', '/work/watchtower/']) expect(await page.locator('#work a[href="' + href + '"]').count()).toBeGreaterThan(0);
        // About is set in two text columns; the footer is a colophon under a double rule
        expect(await page.locator('#about .d5a94a02').evaluate((e) => getComputedStyle(e).columnCount)).toBe('2');
        const foot = await page.locator('footer.dc34dde5').evaluate((e) => [getComputedStyle(e).borderTopStyle, getComputedStyle(e.querySelector('.dac3d14f')!).fontStyle].join(' '));
        expect(foot).toBe('double italic');
        await expect(page.locator('footer')).toContainText('Jeffrey Gomez');
        const res = await new AxeBuilder({ page }).analyze();
        expect(res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
      });
    });
  }

  test.describe('phone', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    test('one column: masthead, cover line, figure, caption, contents in that order; index rows with a small thumbnail; nothing scrolls sideways', async ({ page }) => {
      await page.goto('/'); await ready(page);
      const y = await page.evaluate(() => ['.sh-eyebrow', '.sh-title', '.sh-globe-box', '.sh-fig', '.sh-toc'].map((s) => document.querySelector(s)!.getBoundingClientRect().top));
      for (let i = 1; i < y.length; i++) expect(y[i]).toBeGreaterThan(y[i - 1]);
      const g = (await page.locator('.sh-globe-box').boundingBox())!;
      expect(g.width).toBeLessThanOrEqual(261); expect(g.x + g.width).toBeLessThanOrEqual(390);
      await expect(page.locator('.sh-cols span:visible')).toHaveCount(4);
      const pic = (await page.locator('#p2 .de0f1b89').boundingBox())!, h = (await page.locator('#p2 h3').boundingBox())!;
      expect(pic.width).toBeLessThanOrEqual(89); expect(h.x).toBeLessThan(pic.x);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      expect(await axeHero(page)).toEqual([]);
    });
  });

  test.describe('reduced motion', () => {
    test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    test('the ink globe is one still frame and nothing in the hero moves or scales on scroll', async ({ page }) => {
      await page.goto('/'); await ready(page); await page.waitForTimeout(500);
      const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
      const box = () => page.evaluate(() => ['.sh-globe-box', '.sh-title'].map((s) => { const r = document.querySelector(s)!.getBoundingClientRect(); return [Math.round(r.width), getComputedStyle(document.querySelector(s)!).transform].join(' '); }));
      const a = await shot(), b0 = await box(); await page.waitForTimeout(900);
      expect(await shot()).toBe(a);
      await page.evaluate(() => window.scrollTo(0, 300)); await page.waitForTimeout(300);
      expect(await box()).toEqual(b0);
    });
  });

  test.describe('motion allowed', () => {
    test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    test('the globe turns slowly, does not scale on scroll and does not tilt with the pointer', async ({ page }) => {
      await page.goto('/'); await ready(page); await page.waitForTimeout(1000);
      const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
      const a = await shot(); await page.waitForTimeout(700); expect(await shot()).not.toBe(a);
      const w0 = await globeWidth(page);
      await page.evaluate(() => window.scrollTo(0, 400)); await page.waitForTimeout(300);
      expect(await globeWidth(page)).toBe(w0);
      expect(await page.locator('.sh-globe-box').evaluate((e) => getComputedStyle(e).transform)).toBe('none');
    });
  });
});
