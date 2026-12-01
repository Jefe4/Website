import { test, expect } from '@playwright/test';
import { ALL_PAGES } from './routes';

for (const width of [390, 768, 1024, 1440]) {
  test(`no horizontal scroll at ${width} on any route`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const wide: string[] = [];
    for (const route of ALL_PAGES) {
      await page.goto(route);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      if (sw > cw) wide.push(`${route}: scrollWidth ${sw} > ${cw}`);
    }
    expect(wide).toEqual([]);
  });
}
