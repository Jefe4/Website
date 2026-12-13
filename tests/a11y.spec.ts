import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ALL_PAGES, ALL_THEMED } from './routes';

const RUNS: { width: number; theme: 'light' | 'dark'; routes: string[] }[] = [
  { width: 1440, theme: 'light', routes: ALL_PAGES },
  { width: 390, theme: 'light', routes: ALL_PAGES },
  { width: 1440, theme: 'dark', routes: ALL_THEMED },
  { width: 390, theme: 'dark', routes: ALL_THEMED },
];
for (const { width, theme, routes } of RUNS) {
  for (const route of routes) {
    test(`axe ${route} @${width} ${theme}: no serious or critical issues`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      // let entrance animations (e.g. the control room's opening unit) finish before measuring contrast
      // UI polish (RES-10): scroll-linked reveals only finish when their element has been scrolled past, so walk the page once,
      // come back to the top, and wait only for time-based animations. Axe then measures every card in its finished state.
      await page.evaluate(async () => {
        const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
        for (let y = 0; y <= document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
      });
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity && a.timeline === document.timeline).map((a) => a.finished.catch(() => undefined))));
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      const summary = bad.map((v) => `${v.impact} ${v.id}: ${v.nodes.length} node(s) e.g. ${v.nodes[0]?.target.join(' ')}`);
      const minor = results.violations.filter((v) => !bad.includes(v)).map((v) => `${v.impact} ${v.id} (${v.nodes.length})`);
      if (minor.length) console.log(`[axe minor] ${route} @${width} ${theme}: ${minor.join('; ')}`);
      expect(summary).toEqual([]);
    });
  }
}

// Addendum 4: the Ask answer table (shown, partial and gap badges) must pass axe in both themes and widths.
for (const { width, theme } of [{ width: 1440, theme: 'light' }, { width: 390, theme: 'light' }, { width: 1440, theme: 'dark' }, { width: 390, theme: 'dark' }] as const) {
  test(`axe /#ask with an answer showing @${width} ${theme}: no serious or critical issues`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
    await page.getByRole('tab', { name: 'Match a job description' }).click();
    await page.getByRole('button', { name: 'Try a sample job: AI engineer' }).click();
    await expect(page.locator('#ask tbody tr')).toHaveCount(10);
    const results = await new AxeBuilder({ page }).include('#ask').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.impact} ${v.id}: ${v.nodes.length} node(s) e.g. ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  });
}
