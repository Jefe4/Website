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
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)));
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      const summary = bad.map((v) => `${v.impact} ${v.id}: ${v.nodes.length} node(s) e.g. ${v.nodes[0]?.target.join(' ')}`);
      const minor = results.violations.filter((v) => !bad.includes(v)).map((v) => `${v.impact} ${v.id} (${v.nodes.length})`);
      if (minor.length) console.log(`[axe minor] ${route} @${width} ${theme}: ${minor.join('; ')}`);
      expect(summary).toEqual([]);
    });
  }
}
