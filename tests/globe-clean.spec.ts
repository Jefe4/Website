import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import planes from '../data/globe-planes.json';

// Globe cut-outs (10 Dec 2026, globe-cleanup): the sphere edge is anti-aliased, nothing is missing inside it, the cut-out always
// covers the capture's own globe (no ghost rim), and UI layers stay exactly on top of their copy in the capture.
const P = planes as unknown as Record<string, { master: [number, number]; box: [number, number, number, number]; circle_master_px: [number, number, number]; planes: Record<string, { file: string }> }>;

test.describe('globe planes (pixels)', () => {
  for (const [base, spec] of Object.entries(P)) {
    for (const [size, info] of Object.entries(spec.planes)) {
      test(base + ' ' + size + ': anti-aliased rim, solid inside, clear outside', async ({ page }) => {
        await page.goto('/');
        const r = await page.evaluate(async ({ file, k, cx, cy, rr, bx, by }) => {
          const img = new Image(); img.src = '/assets/immersive/' + file; await img.decode();
          const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
          const g = c.getContext('2d')!; g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data;
          let holes = 0, partial = 0, leaks = 0;
          for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
            const a = d[(y * c.width + x) * 4 + 3]; const dist = Math.hypot(x + 0.5 - ((cx + 0.5) * k - bx), y + 0.5 - ((cy + 0.5) * k - by));
            if (a > 0 && a < 255) partial++;
            if (dist < rr * k - 1.5 && a !== 255) holes++;       // inside the sphere: must be solid (markers are added on top, never removed)
            if (dist > (rr + 1.25) * k + 2 && a > 0) leaks++;    // outside: only whole markers/labels may sit there
          }
          return { holes, partial, leaks, w: c.width, h: c.height };
        }, { file: info.file, k: Number(size) / spec.master[0], cx: spec.circle_master_px[0], cy: spec.circle_master_px[1], rr: spec.circle_master_px[2], bx: (spec.box[0] * Number(size)) / spec.master[0], by: (spec.box[1] * Number(size)) / spec.master[0] });
        expect(r.holes, 'holes inside the sphere').toBe(0);
        expect(r.partial, 'feathered edge pixels').toBeGreaterThan(300);
        // only the added whole shapes (label, markers) may lie outside the circle: a small share of the plane
        expect(r.leaks / (r.w * r.h)).toBeLessThan(0.02);
      });
    }
  }
});

type Rect = { l: number; t: number; w: number; h: number };
async function rects(page: import('@playwright/test').Page, root: string, planeSel: string) {
  return page.evaluate(({ root, planeSel }) => {
    const q = (s: string) => { const e = document.querySelector(root + ' ' + s) as HTMLElement; const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, w: b.width, h: b.height }; };
    return { bg: q('.ih-bg'), plane: q(planeSel), front: document.querySelector(root + ' .ih-front') ? q('.ih-front') : null };
  }, { root, planeSel });
}
function circles(spec: (typeof P)[string], bg: Rect, plane: Rect) {
  const [MW] = spec.master; const [cx, cy, r] = spec.circle_master_px; const [bx, by, bw, bh] = spec.box;
  const b = { x: bg.l + ((cx + 0.5) / MW) * bg.w, y: bg.t + ((cy + 0.5) / MW) * bg.w, r: (r / MW) * bg.w };
  const p = { x: plane.l + ((cx + 0.5 - bx) / bw) * plane.w, y: plane.t + ((cy + 0.5 - by) / bh) * plane.h, r: (r / bw) * plane.w };
  return { b, p, gap: p.r - b.r - Math.hypot(p.x - b.x, p.y - b.y) };
}

test.describe('globe planes (layers)', () => {
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test('hero globe always covers the capture globe while scrolling, ' + vp.width + 'px', async ({ page }) => {
      await page.setViewportSize(vp); await page.goto('/'); await page.waitForTimeout(600);
      for (const f of [0, 0.15, 0.35, 0.55, 0.7, 0.9]) {
        await page.evaluate((y) => window.scrollTo(0, y), f * vp.height); await page.waitForTimeout(150);
        const { bg, plane, front } = await rects(page, '.ih-win-hero', '.ih-globe');
        const c = circles(P.perspective, bg, plane);
        expect(c.gap, 'globe covers capture globe at scroll ' + f).toBeGreaterThan(-0.6);
        if (f === 0) { expect(Math.abs(c.p.x - c.b.x)).toBeLessThan(0.6); expect(Math.abs(c.p.r - c.b.r)).toBeLessThan(0.6); }
        if (front) { expect(Math.abs(front.l - bg.l)).toBeLessThan(0.6); expect(Math.abs(front.t - bg.t)).toBeLessThan(0.6); expect(Math.abs(front.w - bg.w)).toBeLessThan(0.6); }
      }
    });
    test('Watchtower globe covers the capture globe through the entry, ' + vp.width + 'px', async ({ page }) => {
      await page.setViewportSize(vp); await page.goto('/'); await page.waitForTimeout(600);
      const top = await page.evaluate(() => document.getElementById('room-watchtower')!.getBoundingClientRect().top + window.scrollY);
      for (const off of [-vp.height * 0.95, -vp.height * 0.7, -vp.height * 0.5, -vp.height * 0.3, -60]) {
        await page.evaluate((y) => window.scrollTo(0, y), top + off); await page.waitForTimeout(200);
        const { bg, plane, front } = await rects(page, '#room-watchtower', '.ih-globe');
        const c = circles(P['wt-globe'], bg, plane);
        expect(c.gap, 'globe covers capture globe at offset ' + off).toBeGreaterThan(-0.6);
        if (front) { expect(Math.abs(front.l - bg.l)).toBeLessThan(0.6); expect(Math.abs(front.w - bg.w)).toBeLessThan(0.6); }
      }
      // settled: the cut-out sits exactly on the capture (crisp, no scaling)
      await page.evaluate((y) => window.scrollTo(0, y), top - 40); await page.waitForTimeout(300);
      const { bg, plane } = await rects(page, '#room-watchtower', '.ih-globe');
      const c = circles(P['wt-globe'], bg, plane);
      expect(Math.abs(c.p.r - c.b.r)).toBeLessThan(0.6); expect(Math.hypot(c.p.x - c.b.x, c.p.y - c.b.y)).toBeLessThan(0.6);
    });
  }
  test('reduced motion: globes sit exactly on the capture', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
    await page.goto('/'); await page.waitForTimeout(500);
    for (const [root, key] of [['.ih-win-hero', 'perspective'], ['#room-watchtower', 'wt-globe']] as const) {
      await page.evaluate((s) => document.querySelector(s)!.scrollIntoView({ block: 'center' }), root); await page.waitForTimeout(300);
      const { bg, plane } = await rects(page, root, '.ih-globe'); const c = circles(P[key], bg, plane);
      expect(Math.hypot(c.p.x - c.b.x, c.p.y - c.b.y)).toBeLessThan(0.6); expect(Math.abs(c.p.r - c.b.r)).toBeLessThan(0.6);
    }
    await ctx.close();
  });
  test('the radar sweep is clipped to the sphere and the page still passes axe', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/');
    const css = await page.evaluate(() => { const e = document.querySelector('#room-watchtower .ih-scan') as HTMLElement; const s = getComputedStyle(e); return { m: s.maskImage || (s as unknown as Record<string, string>).webkitMaskImage, c: s.maskComposite || (s as unknown as Record<string, string>).webkitMaskComposite }; });
    expect(css.m).toContain('radial-gradient'); expect((css.m.match(/radial-gradient/g) || []).length).toBe(2); expect(css.c).toMatch(/intersect|source-in/);
    const res = await new AxeBuilder({ page }).analyze();
    expect(res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  });
});

