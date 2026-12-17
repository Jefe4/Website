import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Board Lab, embedded projects and home lab section on the home page (17 Dec 2026).
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const path of ['/']) {
  test.describe('Board Lab and home lab section on ' + path, () => {
    test('sits directly after #who ("The one-minute version"), before "What I am working on now"', async ({ page }) => {
      await page.goto(path);
      const placement = await page.evaluate(() => {
        const who = document.getElementById('who')!;
        const emb = document.getElementById('embedded')!;
        const next = emb.nextElementSibling as HTMLElement | null;
        return {
          whoLabel: who.getAttribute('aria-label'),
          followsWho: who.nextElementSibling === emb,
          nextLabel: next ? next.getAttribute('aria-label') : null,
          beforeExperience: (emb.compareDocumentPosition(document.getElementById('experience')!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
          count: document.querySelectorAll('#embedded').length,
        };
      });
      expect(placement).toEqual({ whoLabel: 'The one-minute version', followsWho: true, nextLabel: 'What I am working on now', beforeExperience: true, count: 1 });
      await expect(page.locator('#embedded h2')).toHaveText('Learning the hardware first, then building on it.');
    });

    test('has no placeholder or bracketed TODO text, and names no employer or data center job', async ({ page }) => {
      await page.goto(path);
      const sec = page.locator('#embedded');
      const text = await sec.evaluate((el) => el.textContent || '');
      const attrs = await sec.evaluate((el) => [el, ...el.querySelectorAll('*')].flatMap((n) => [...n.attributes].map((a) => a.value)).join(' '));
      for (const s of [text, attrs]) {
        expect(s).not.toMatch(/\[[^\]]*\]/);
        expect(s).not.toMatch(/placeholder|to be confirmed|\bTODO\b|\bTBD\b/i);
        expect(s).not.toMatch(/google|akkodis|data[ -]?cent(er|re)/i);
      }
      for (const src of await sec.locator('img').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src))) {
        expect(src).not.toMatch(/placeholder/i);
      }
      const statuses = await sec.locator('.emb-card .emb-pill').allInnerTexts();
      expect(statuses.slice(1)).toEqual(['Parts have arrived · nothing built yet', 'Parts have arrived · nothing built yet', 'Parts have arrived · nothing built yet']);
    });

    test('images are lazy WebP with srcset, sizes, width and height, and load', async ({ page }) => {
      await page.goto(path);
      const imgs = page.locator('#embedded img');
      await expect(imgs).toHaveCount(4);
      for (const img of await imgs.all()) {
        await expect(img).toHaveAttribute('loading', 'lazy');
        await expect(img).toHaveAttribute('srcset', /\.webp \d+w/);
        await expect(img).toHaveAttribute('sizes', /.+/);
        await expect(img).toHaveAttribute('width', /^\d+$/);
        await expect(img).toHaveAttribute('height', /^\d+$/);
        await img.scrollIntoViewIfNeeded();
      }
      await expect.poll(() => imgs.evaluateAll((els) => els.every((e) => (e as HTMLImageElement).complete && (e as HTMLImageElement).naturalWidth > 0))).toBe(true);
      const picked = await imgs.evaluateAll((els) => els.map((e) => (e as HTMLImageElement).currentSrc));
      for (const s of picked) expect(s).toMatch(/\.webp$/);
    });
  });
}

for (const theme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test('axe: Board Lab and home lab section @' + width + ' ' + theme, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.goto('/');
      for (const img of await page.locator('#embedded img').all()) await img.scrollIntoViewIfNeeded();
      const r = await new AxeBuilder({ page }).include('#embedded').withTags(TAGS).analyze();
      expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test('/previous-home/ (the earlier home, hero above) does not get the new section', async ({ page }) => {
  await page.goto('/previous-home/');
  await expect(page.locator('#embedded')).toHaveCount(0);
});
