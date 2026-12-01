import { test, expect } from '@playwright/test';
import data from '../data/projects.json';

// The page copy comes verbatim from the design files; this keeps it in step with projects.json.
for (const route of ['/projects/', '/control-room/']) {
  test(`${route} matches projects.json (39 names, plain and technical lines)`, async ({ page }) => {
    await page.goto(route);
    const text = (await page.locator('body').textContent())!.replace(/\s+/g, ' ');
    const missing: string[] = [];
    expect(data.projects.length).toBe(39);
    for (const p of data.projects) {
      for (const [k, s] of [['name', p.name], ['plain', p.plain], ['tech', p.tech]] as const) {
        if (!text.includes(s.replace(/\s+/g, ' '))) missing.push(`${p.n} ${p.name} ${k}`);
      }
    }
    expect(missing).toEqual([]);
  });
}
