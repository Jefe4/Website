import { test, expect } from '@playwright/test';
import data from '../data/projects.json';
import portfolio from '../data/portfolio-data.json';
import { ROUTES } from './routes';

// The page copy comes verbatim from the design files; this keeps it in step with projects.json.
for (const route of ['/projects/', '/control-room/']) {
  test(`${route} matches projects.json (44 names, plain and technical lines)`, async ({ page }) => {
    await page.goto(route);
    if (route === '/projects/') await page.getByRole('button', { name: 'Details', exact: true }).click();
    const text = (await page.locator('body').textContent())!.replace(/\s+/g, ' ');
    const missing: string[] = [];
    expect(data.projects.length).toBe(44);
    for (const p of data.projects) {
      for (const [k, s] of [['name', p.name], ['plain', p.plain], ['tech', p.tech]] as const) {
        if (!text.includes(s.replace(/\s+/g, ' '))) missing.push(`${p.n} ${p.name} ${k}`);
      }
    }
    if (route === '/projects/') {
      for (const p of portfolio.projects) {
        for (const [k, s] of [['name', p.name], ['plain', p.plain], ['tech', p.tech], ...p.features.map((f) => ['feature', f.text])] as const) {
          if (!text.includes(s.replace(/\s+/g, ' '))) missing.push(`${p.name} ${k}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
}

// Projects update (2026-12-02): status groups on the control room follow projects.json.
const GROUP: Record<string, string> = {
  Live: 'live', 'Working build': 'work', 'In progress': 'prog', Prototype: 'prog',
  'Early stage': 'early', Idea: 'early', Paused: 'rest', 'Not working yet': 'rest',
};
test('control room: rack counts, filter buttons and "showing N of 44" match projects.json (5 / 20 / 14 / 3 / 2)', async ({ page }) => {
  const want: Record<string, number> = { live: 0, work: 0, prog: 0, early: 0, rest: 0 };
  for (const p of data.projects) want[GROUP[p.status]]++;
  expect(want).toEqual({ live: 5, work: 20, prog: 14, early: 3, rest: 2 });
  await page.goto('/control-room/');
  const status = page.getByRole('status');
  for (const [label, key] of [['Live', 'live'], ['Working', 'work'], ['In progress', 'prog'], ['Early or idea', 'early'], ['Paused', 'rest']] as const) {
    const btn = page.getByRole('button', { name: new RegExp(`^${label}\\s*${want[key]}$`) });
    await expect(btn, label).toHaveCount(1);
    await btn.click();
    await expect(status).toHaveText(`showing ${want[key]} of 44 units`);
    // every unit in the group is at full opacity, every other unit is dimmed
    await expect.poll(() => page.locator('button[aria-expanded]').evaluateAll((bs) =>
      bs.filter((b) => getComputedStyle(b.parentElement as HTMLElement).opacity === '1').length), { message: label }).toBe(want[key]);
  }
});

test('the eight changed rows carry their new status on /projects and /control-room; Swarm is a public Prototype', async ({ page }) => {
  const changed = ['Novum', 'PenTesting', 'Prompt Builder', 'Swarm', 'Decompiler Desk', 'Gamecast', 'Anchor', 'Human OS'];
  const rows = data.projects.filter((p) => changed.includes(p.name));
  expect(rows.map((p) => [p.name, p.status])).toEqual([
    ['Novum', 'Working build'], ['PenTesting', 'In progress'], ['Prompt Builder', 'Working build'], ['Swarm', 'Prototype'],
    ['Decompiler Desk', 'Working build'], ['Gamecast', 'Working build'], ['Anchor', 'Working build'], ['Human OS', 'Working build'],
  ]);
  await page.goto('/control-room/');
  for (const p of rows) await expect(page.getByRole('button', { name: `${p.name}, ${p.status}. Open or close details` }).or(page.getByRole('button', { name: new RegExp(`^U\\d+ ${p.name} ${p.status}`) }))).toHaveCount(1);
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  for (const p of rows) await expect(page.locator(`article[data-project="${p.name}"]`).first()).toContainText(p.status);
});

// Release 2: the projects page is generated from data/portfolio-data.json, and projects.json (control room, search) agrees with it.
test('portfolio-data.json and projects.json agree on names, status, plain and technical lines', async () => {
  expect(portfolio.projects.length).toBe(44);
  const by = new Map(data.projects.map((p) => [p.name, p]));
  for (const p of portfolio.projects) {
    const q = by.get(p.name)!;
    expect(q, p.name).toBeTruthy();
    expect([q.status, q.plain, q.tech], p.name).toEqual([p.status, p.plain, p.tech]);
  }
});

// Release 1: Gym App, Trading Desk, Income Plan and Strategy Graph are gone everywhere, and nothing mentions trading or prediction markets.
test('removed projects and trading are mentioned nowhere on the site', async ({ page }) => {
  const banned = /Gym App|Trading Desk|Income Plan|Strategy Graph|Polymarket|Kalshi|Alpaca|prediction market|trading/i;
  for (const route of [...ROUTES, '/prompt-builder/', '/workflow-bench/']) {
    await page.goto(route);
    const html = await page.content();
    expect(html.match(banned)?.[0] ?? null, route).toBeNull();
  }
  expect(JSON.stringify(data)).not.toMatch(banned);
});

test('no page says "Early stage" or "Idea" for PenTesting or Swarm, and /story calls Swarm a prototype', async ({ page }) => {
  for (const route of ['/', '/board/', '/zoom/', '/work/pentesting/', '/es/']) {
    await page.goto(route);
    const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    expect(t, route).not.toMatch(/(PenTesting|Swarm)\W+(\w+\W+){0,3}(Early stage|Etapa inicial)|(Early stage|Etapa inicial)\W+(\w+\W+){0,3}(PenTesting|Swarm)/);
  }
  await page.goto('/story/');
  await expect(page.getByText('Swarm (prototype)', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Swarm (idea)')).toHaveCount(0);
});

test('the gym title is "Team Member and Systems Administrator" wherever a title is given, and never "owner"', async ({ page }) => {
  for (const route of ['/', '/board/', '/one-page/', '/story/', '/es/']) {
    await page.goto(route);
    const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    for (const m of t.matchAll(/systems administrator/gi)) {
      expect(t.slice(Math.max(0, m.index! - 16), m.index! + m[0].length), route).toBe('Team Member and Systems Administrator');
    }
    expect(t, route).not.toMatch(/\bowner\b/i);
  }
});
