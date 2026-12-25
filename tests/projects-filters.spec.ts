import { test, expect } from '@playwright/test';
import portfolio from '../data/portfolio-data.json';

// Release 2: /projects by field, the chip filters, the new card, the home page changes.
const FIELDS = ['Embedded engineering', 'AI and machine learning', 'Security', 'Apps and tools', 'Games, sports and media', 'Foundations'];
const count = (f: string) => portfolio.projects.filter((p) => p.field === f).length;

test('/projects: six field sections in order, each heading shows its count; Featured is gone', async ({ page }) => {
  await page.goto('/projects/');
  const heads = await page.locator('main h2').allTextContents();
  const fieldHeads = heads.filter((h) => FIELDS.some((f) => h.startsWith(f)));
  expect(fieldHeads).toEqual(FIELDS.map((f) => `${f}${count(f)}`));
  expect(heads).not.toContain('Featured');
  await expect(page.getByText('Showing 44 of 44')).toBeVisible();
  expect(await page.locator('article').count()).toBe(44);
});

test('/projects: Embedded opens with its note exactly as written', async ({ page }) => {
  await page.goto('/projects/');
  const note = portfolio.fieldNotes['Embedded engineering'];
  await expect(page.locator('#embedded')).toContainText(note);
  expect(await page.locator('.pf-fieldnote').count()).toBe(1);
});

test('/projects: chips are real buttons with aria-pressed; one per row, All clears the row', async ({ page }) => {
  await page.goto('/projects/');
  const field = page.getByRole('group', { name: 'Field' });
  await expect(field.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'true');
  await field.getByRole('button', { name: /^Security/ }).click();
  await expect(field.getByRole('button', { name: /^Security/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(field.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByText(`Showing ${count('Security')} of 44`)).toBeVisible();
  await field.getByRole('button', { name: /^Apps and tools/ }).click();
  await expect(field.getByRole('button', { name: /^Security/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(field.getByRole('button', { name: /^Apps and tools/ })).toHaveAttribute('aria-pressed', 'true');
  // sections with no match are hidden
  await expect(page.locator('main h2').filter({ hasText: 'Security' })).toHaveCount(0);
  await field.getByRole('button', { name: /^All/ }).click();
  await expect(page.getByText('Showing 44 of 44')).toBeVisible();
  // a status row and a skill row combine with the field row
  await page.getByRole('group', { name: 'Status' }).getByRole('button', { name: /^Live/ }).click();
  const live = portfolio.projects.filter((p) => p.status === 'Live').length;
  await expect(page.getByText(`Showing ${live} of 44`)).toBeVisible();
  await page.getByRole('group', { name: 'Skill' }).getByRole('button', { name: /^Python/ }).click();
  const both = portfolio.projects.filter((p) => p.status === 'Live' && p.skills.includes('Python')).length;
  await expect(page.getByText(`Showing ${both} of 44`)).toBeVisible();
});

test('/projects: ten skill chips by project count, the rest behind More', async ({ page }) => {
  await page.goto('/projects/');
  const skill = page.getByRole('group', { name: 'Skill' });
  const counts = new Map<string, number>();
  for (const p of portfolio.projects) for (const s of p.skills) counts.set(s, (counts.get(s) ?? 0) + 1);
  const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  await expect(skill.locator('button.pf-chip:not(.pf-more)')).toHaveCount(1 + 10);
  await expect(skill.getByRole('button', { name: new RegExp(`^${ranked[0][0]}`) })).toBeVisible();
  const more = skill.getByRole('button', { name: 'More' });
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await more.click();
  await expect(skill.locator('button.pf-chip:not(.pf-more)')).toHaveCount(1 + ranked.length);
});

test('/projects: filters read and write the address', async ({ page }) => {
  await page.goto('/projects/?field=embedded');
  await expect(page.getByText(`Showing ${count('Embedded engineering')} of 44`)).toBeVisible();
  await expect(page.getByRole('group', { name: 'Field' }).getByRole('button', { name: /^Embedded engineering/ })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/projects/?skill=Python');
  const py = portfolio.projects.filter((p) => p.skills.includes('Python')).length;
  await expect(page.getByText(`Showing ${py} of 44`)).toBeVisible();
  await page.goto('/projects/?status=Live');
  await expect(page.getByText('Showing 5 of 44')).toBeVisible();
  await page.getByRole('group', { name: 'Status' }).getByRole('button', { name: /^Working build/ }).click();
  await expect(page).toHaveURL(/\?status=Working(%20|\+)build$/);
  await page.getByRole('group', { name: 'Field' }).getByRole('button', { name: /^Security/ }).click();
  await expect(page).toHaveURL(/field=security/);
  await page.getByRole('group', { name: 'Field' }).getByRole('button', { name: /^All/ }).click();
  await expect(page).not.toHaveURL(/field=/);
  // a skill outside the top ten still opens as an active chip
  await page.goto('/projects/?skill=Simulation');
  await expect(page.getByRole('group', { name: 'Skill' }).getByRole('button', { name: /^Simulation/ })).toHaveAttribute('aria-pressed', 'true');
});

test('/projects: with JavaScript off the whole list shows', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await ctx.newPage();
  await page.goto('/projects/');
  expect(await page.locator('article').count()).toBe(44);
  await ctx.close();
});

test('card: dots with text states, stage box, skill links, legend once, covers only where a real asset exists', async ({ page }) => {
  await page.goto('/projects/');
  await expect(page.getByLabel('What the dots on a card mean')).toHaveCount(1);
  const dog = page.locator('article[data-project="Dog Watchdog"]');
  expect(await dog.locator('img').count()).toBe(0);
  await dog.getByRole('button', { name: /Details/ }).click();
  const drawer = page.locator('[data-drawer-for="Dog Watchdog"]');
  await expect(drawer.locator('.pf-feature')).toHaveCount(7);
  await expect(drawer.locator('.pf-feature').first()).toContainText('(done)');
  await expect(drawer.locator('.pf-feature').last()).toContainText('(planned)');
  await expect(drawer.locator('.pf-stage-row')).toHaveCount(3);
  await expect(drawer).toContainText('Under the hood:');
  expect(await drawer.locator('.pf-skill').count()).toBeLessThanOrEqual(5);
  await expect(page.locator('article[data-project="Perspective"] img')).toHaveCount(1);
  await expect(page.locator('article[data-project="Decompiler Desk"] img')).toHaveCount(1);
  // a skill chip in the details drawer sets the skill filter
  await drawer.getByRole('link', { name: 'Python projects' }).click();
  await expect(page.getByRole('group', { name: 'Skill' }).getByRole('button', { name: /^Python/ })).toHaveAttribute('aria-pressed', 'true');
});

test('home: hero line, About, More projects, skills groups, Now strip', async ({ page }) => {
  await page.goto('/previous-home/?design=liquid'); // Standard r3: these bands are on Liquid's home; Standard shows the roles line in its three columns
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(body).toContain('Open to roles in embedded and hardware, AI and software engineering, security and infrastructure · Arlington, Virginia · Hybrid preferred · can start within a few weeks');
  expect(body).toContain('I built underwater robots and took engineering courses through middle school and high school, chose software for college, and am now working with hardware again.');
  expect(body).toContain('I also run the systems at DMV Iron Gym in Falls Church, where I built the desk the staff use for floor maps and work orders.');
  expect(body).toContain('Back to hardware');
  expect(body).toContain('Firmware and a safety state machine for a treat dispenser, a drone project in simulation, and Board Lab, my offline workbench for learning the hardware first.');
  expect(body).not.toMatch(/custom circuit boards|Firestore/);
  const more = page.locator('#more');
  const names = await more.locator('.d4217458').allTextContents();
  expect(names).toEqual(['Dog Watchdog', 'Drone', 'Grid Down', 'Gamecast', '6StarsWanted']);
  expect(await more.locator('.dbd7b4f0').count()).toBe(0);
  const skills = page.locator('#experience');
  for (const g of portfolio.skills) {
    await expect(skills).toContainText(g.group);
    if (g.proof.length) await expect(skills).toContainText(`Shown in ${g.proof.join(', ')}`);
  }
  await expect(skills.getByRole('link', { name: 'Python projects' })).toHaveAttribute('href', '/projects/?skill=Python');
  await page.goto('/one-page/');
  const sheet = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const g of portfolio.skills) expect(sheet).toContain(g.group);
  expect(sheet).not.toMatch(/custom circuit boards|Firestore/);
});

// 17 Dec 2026: Surveyor's skills were filled in (Jeffrey: "Yes, fill them in"), so the skill filter finds it.
test('/projects: the skill filter finds Surveyor for Python, Security testing and Testing', async ({ page }) => {
  const surveyor = portfolio.projects.find((p) => p.name === 'Surveyor')!;
  expect(surveyor.skills).toEqual(['Python', 'Security testing', 'Testing']);
  for (const skill of ['Python', 'Security testing', 'Testing']) {
    await page.goto('/projects/?skill=' + encodeURIComponent(skill));
    const n = portfolio.projects.filter((p) => p.skills.includes(skill)).length;
    await expect(page.getByText('Showing ' + n + ' of 44')).toBeVisible();
    await expect(page.locator('article').filter({ has: page.getByRole('heading', { name: 'Surveyor', exact: true }) })).toHaveCount(1);
  }
});
