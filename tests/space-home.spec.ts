import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Space home (branch space-home, 11 Dec 2026; r3): five steps on one pinned globe, Standard and Liquid as two designs,
// stacked sections on phones and with reduced motion, the static capture without script. r3: Jeffrey removed every live part
// of the hero ("Ok remove the live stats portion"), so these tests also hold the line that the hero shows no news, status or
// exploited-flaw data, no sample text, and makes no request to any other host.

const STEP_AT = [0.04, 0.22, 0.44, 0.69, 0.92];

async function ready(page: Page) { await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '', { timeout: 15000 }); }
async function toStep(page: Page, n: number) {
  await page.evaluate((f) => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * f); }, STEP_AT[n - 1]);
  await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', String(n));
}
const axeHero = async (page: Page) => {
  const r = await new AxeBuilder({ page }).include('.sh-hero').analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
};

for (const design of ['classic', 'liquid'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('pinned, ' + design + ', ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });

      test('five steps: arrive, step in, explore, the shift, the reveal; axe clean at every step', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
        // 1 Arrive: the headline in front of the globe, no panels.
        await toStep(page, 1);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
        expect(await page.locator('.sh-face-a[data-face="p"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('0');
        expect(await axeHero(page)).toEqual([]);
        // 2 Step in: the headline has faded into the globe; the Perspective panels arrive.
        await toStep(page, 2);
        await expect.poll(() => page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeLessThan(0.35);
        await expect.poll(() => page.locator('.sh-face-a[data-face="p"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.locator('.sh-face-a[data-face="p"] h3')).toHaveText('Perspective');
        await expect(page.locator('.sh-face-a[data-face="p"] .sh-copy')).toHaveText('A news app built around a 3D globe, with regional maps.');
        // 3 Explore: the "turn to" regions work.
        await toStep(page, 3);
        const globe = page.locator('.sh-globe-box');
        const g3 = (await globe.boundingBox())!;
        await expect(page.locator('[data-turn]')).toHaveText(['Americas', 'Europe and Africa', 'Asia and Pacific']);
        await page.getByRole('button', { name: 'Asia and Pacific' }).click();
        expect(await axeHero(page)).toEqual([]);
        // 4 The shift: same globe, same size, same place; panel contents cross-fade to Watchtower's.
        await toStep(page, 4);
        const g4 = (await globe.boundingBox())!;
        expect(Math.abs(g4.x - g3.x) + Math.abs(g4.y - g3.y) + Math.abs(g4.width - g3.width)).toBeLessThan(1);
        await expect.poll(() => page.locator('.sh-face-b[data-face="w"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.locator('.sh-face-a[data-face="w"] h3')).toHaveText('Watchtower');
        await expect(page.locator('.sh-face-a[data-face="w"] .sh-copy')).toHaveText('A public site for service outages and security news.');
        expect(await page.locator('.sh-face-a[data-face="p"]').evaluate((e) => (e as HTMLElement).inert)).toBe(true);
        expect(await page.locator('.sh-face-b[data-face="w"]').evaluate((e) => (e as HTMLElement).inert)).toBe(false);
        const fa = (await page.locator('.sh-frame-a').boundingBox())!;
        const wa = (await page.locator('.sh-face-a[data-face="w"]').boundingBox())!;
        expect(Math.abs(fa.x - wa.x) + Math.abs(fa.y - wa.y) + Math.abs(fa.width - wa.width)).toBeLessThan(1);
        expect(await axeHero(page)).toEqual([]);
        // 5 The reveal: plain, with both case studies.
        await toStep(page, 5);
        await expect.poll(() => page.locator('.sh-reveal').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.getByRole('heading', { name: 'Two apps I built.' })).toBeVisible();
        await expect(page.locator('.sh-reveal').getByRole('link', { name: 'Perspective case study →' })).toHaveAttribute('href', '/work/perspective/');
        await expect(page.locator('.sh-reveal').getByRole('link', { name: 'Watchtower case study →' })).toHaveAttribute('href', '/work/watchtower/');
        expect(await axeHero(page)).toEqual([]);
      });
    });
  }
}

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('panels, type, buttons and globe size change with the switch, and back', async ({ page }) => {
    await page.goto('/?design=classic');
    await ready(page);
    await toStep(page, 3);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { radius: cs('.sh-frame-a').borderTopLeftRadius, blur: cs('.sh-frame-a').backdropFilter, head: cs('.sh-h3').fontFamily, chip: cs('.sh-chip').borderTopLeftRadius, globe: document.querySelector('.sh-globe-box')!.getBoundingClientRect().width };
    });
    const std = await look();
    expect(std.radius).toBe('4px'); expect(std.chip).toBe('3px'); expect(std.head).toMatch(/Newsreader/); expect(std.blur).toBe('none');
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect.poll(async () => (await look()).radius).toBe('28px');
    const liq = await look();
    expect(liq.chip).toBe('999px'); expect(liq.head).toMatch(/Inter/); expect(liq.blur).toMatch(/blur/); expect(liq.globe).toBeGreaterThan(std.globe);
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect.poll(async () => (await look()).radius).toBe('4px');
    await page.goto('/?design=classic');
    await expect(page.locator('html')).not.toHaveAttribute('data-design', /.+/);
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('stacked: ' + name, () => {
    test.use(opts);
    for (const design of ['classic', 'liquid']) {
      test(design + ': no pinning; the steps are sections and the reveal sits between Perspective and Watchtower', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
        const y = (s: string) => page.locator(s).evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
        const [p, r, w] = [await y('.sh-part-p'), await y('.sh-reveal'), await y('.sh-part-w')];
        expect(p).toBeLessThan(r); expect(r).toBeLessThan(w);
        for (const s of ['.sh-face-a[data-face="p"]', '.sh-face-b[data-face="p"]', '.sh-face-a[data-face="w"]', '.sh-face-b[data-face="w"]', '.sh-reveal']) expect(await page.locator(s).evaluate((e) => getComputedStyle(e).opacity), s).toBe('1');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        expect(await axeHero(page)).toEqual([]);
      });
    }
  });
}

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows the real capture and the links; no controls that need script; the skip link works', async ({ page }) => {
    await page.goto('/');
    const cap = page.locator('img.sh-capture');
    await expect(cap).toBeVisible();
    await expect(cap).toHaveAttribute('alt', /Perspective/);
    expect(await page.locator('[data-turn]:visible').count()).toBe(0);
    await expect(page.locator('canvas.sh-globe')).toBeHidden();
    await expect(page.getByRole('link', { name: 'Watchtower case study →' }).first()).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link jumps past the globe; tabbing into a panel brings it on screen', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    await page.goto('/'); await ready(page);
    await page.locator('[data-turn="0"]').focus();
    await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', '3');
  });
});

test.describe('the globe: drag, turn, no news dots', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('it spins until dragged, then stays where it was left; the turn buttons move it', async ({ page }) => {
    await page.goto('/'); await ready(page); await toStep(page, 3); await page.waitForTimeout(1200);
    const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const a = await shot(); await page.waitForTimeout(700); const b = await shot();
    expect(a).not.toBe(b); // slowly turning
    const box = (await page.locator('.sh-globe').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down(); await page.mouse.move(box.x + box.width / 2 + 120, box.y + box.height / 2 + 20, { steps: 8 }); await page.mouse.up();
    await page.waitForTimeout(200);
    const c = await shot(); await page.waitForTimeout(700); const d = await shot();
    expect(c).not.toBe(a);
    expect(c).toBe(d); // dragging stops the spin
    await page.getByRole('button', { name: 'Americas' }).click(); await page.waitForTimeout(1500);
    const e1 = await shot();
    await page.getByRole('button', { name: 'Asia and Pacific' }).click(); await page.waitForTimeout(1500);
    expect(await shot()).not.toBe(e1);
  });
});

// ---------- A3: the headline switches off completely (r2, unchanged) ----------
test.describe('r2: the headline switches off completely', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  for (const design of ['classic', 'liquid']) {
    test(design + ': drawn at step 1, gone (opacity, blur and shadow) from step 3 on, still in the page for screen readers', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      await toStep(page, 1);
      expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
      for (const n of [3, 4, 5]) {
        await toStep(page, n);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-arrive-gone', '');
        const s = await page.locator('.sh-arrive').evaluate((e) => { const c = getComputedStyle(e); return { o: c.opacity, f: c.filter, c: c.clipPath, sh: getComputedStyle(e.querySelector('.sh-title')!).textShadow }; });
        expect(s.o).toBe('0'); expect(s.f).toBe('none'); expect(s.sh).toBe('none'); expect(s.c).not.toBe('none');
      }
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
      await toStep(page, 1); // and it comes back on the way up
      await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');
      expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
    });
    test(design + ': by the time step 2 is half over the headline is fully faded', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      await page.evaluate(() => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * 0.22); });
      await expect.poll(() => page.locator('.sh-arrive').evaluate((e) => getComputedStyle(e).opacity)).toBe('0');
    });
  }
  test.describe('reduced motion keeps the headline in the stacked layout', () => {
    test.use({ reducedMotion: 'reduce' });
    test('headline stays drawn and in flow; nothing is switched off', async ({ page }) => {
      await page.goto('/'); await ready(page);
      await page.evaluate(() => window.scrollTo(0, 2000));
      await page.waitForTimeout(300);
      await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
      const s = await page.locator('.sh-arrive').evaluate((e) => ({ o: getComputedStyle(e).opacity, c: getComputedStyle(e).clipPath, pos: getComputedStyle(e).position, h: e.getBoundingClientRect().height }));
      expect(s.o).toBe('1'); expect(s.c).toBe('none'); expect(s.pos).not.toBe('absolute'); expect(s.h).toBeGreaterThan(50);
    });
  });
});

test.describe('r3: wording (DRAFT, minimal and honest)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('intro line, reveal line and panel headings; nothing claims live data', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await expect(page.locator('.sh-intro')).toHaveText('The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.');
    await expect(page.locator('.sh-reveal-h')).toHaveText('Two apps I built.');
    await expect(page.locator('.sh-reveal-t')).toHaveText('Perspective puts world news on a globe. Watchtower tracks outages and security news. Both are public, and each has a case study.');
    await expect(page.locator('#sh-p-h')).toHaveText('World news on a globe');
    await expect(page.locator('#sh-w-h')).toHaveText('Outages and security news');
    await expect(page.locator('.sh-globe')).toHaveAttribute('aria-label', 'Globe drawn in code. Drag to turn it.');
    const text = await page.evaluate(() => (document.querySelector('.sh-hero')!.textContent || '') + ' ' + (document.querySelector('.sh-under')!.textContent || ''));
    for (const bad of [/\blive\b/i, /\bsample\b/i, /placeholder/i, /today/i, /headline/i, /Down right now/, /Being exploited/, /services up/, /Updated /, /You just used/, /small live/i, /CISA/, /Loading/, /Checking/]) expect(text, String(bad)).not.toMatch(bad);
    expect(text).not.toMatch(/\[[^\]]*\]/);
    expect(await page.locator('body').innerText()).not.toContain('Every screen on this page');
  });
});

test.describe('r3: no live data, no sample, no outside request', () => {
  const GONE = ['[data-sh-ai]', '[data-sh-status]', '[data-sh-exploited]', '[data-sh-places]', '[data-sh-place-name]', '[data-sh-down]', '[data-sh-todo]', '[data-sh-count]', '[data-topic]', '[data-place]', '.sh-hl', '.sh-down', '.sh-todo', '.sh-status', '.sh-controls', '.sh-places'];
  for (const [name, opts] of [
    ['desktop pinned', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
    ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
    ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
  ] as const) {
    test.describe(name, () => {
      test.use(opts);
      for (const design of ['classic', 'liquid']) {
        test(design + ': every request stays on this site through the whole hero, and none of the removed panels exist', async ({ page }) => {
          const outside: string[] = [];
          page.on('request', (r) => { const u = new URL(r.url()); if (!/^(127\.0\.0\.1|localhost)$/.test(u.hostname) && u.protocol.startsWith('http')) outside.push(r.method() + ' ' + r.url()); });
          const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
          await page.goto('/?design=' + design); await ready(page);
          if (name === 'desktop pinned') { for (let n = 1; n <= 5; n++) { await toStep(page, n); await page.waitForTimeout(250); } }
          else { for (const s of ['.sh-part-p', '.sh-reveal', '.sh-part-w', '.sh-under']) { await page.locator(s).scrollIntoViewIfNeeded(); await page.waitForTimeout(250); } }
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(800);
          await page.waitForLoadState('networkidle');
          expect(outside, 'requests to other hosts').toEqual([]);
          expect(errors).toEqual([]);
          for (const sel of GONE) await expect(page.locator(sel), sel).toHaveCount(0);
          const attrs = await page.locator('[data-sh-root]').evaluate((e) => Object.keys((e as HTMLElement).dataset).filter((k) => /^feed/.test(k)));
          expect(attrs).toEqual([]);
        });
      }
    });
  }
});

test.describe('r3 B6: Standard and Liquid panels are as tall as their content', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  for (const design of ['classic', 'liquid']) {
    test(design + ': each frame matches the face on show, within the old cap, at steps 2, 3 and 4', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      for (const [n, kind] of [[2, 'p'], [3, 'p'], [4, 'w']] as const) {
        await toStep(page, n);
        for (const side of ['a', 'b']) {
          await expect.poll(async () => {
            const f = (await page.locator('.sh-frame-' + side).boundingBox())!.height;
            const c = (await page.locator('.sh-face-' + side + '[data-face="' + kind + '"]').boundingBox())!.height;
            return Math.abs(f - c) < 1.5;
          }, { message: design + ' step ' + n + ' side ' + side }).toBe(true);
        }
      }
      // With plain text panels they are far shorter than the old fixed 66vh frame.
      expect((await page.locator('.sh-frame-a').boundingBox())!.height).toBeLessThan(0.66 * 900 * 0.5);
    });
  }
});
