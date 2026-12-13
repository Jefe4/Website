import { test, expect } from '@playwright/test';

test('threat demo uses the current Swarm wording, and Play still stops at step 5', async ({ page }) => {
  await page.goto('/?design=liquid'); // Standard r3: the threat demo is on Liquid's home
  const demo = page.locator('#demo');
  await expect(demo).toContainText(
    'Watchtower spots a new vulnerability, Swarm checks the flagged machines for signs of it, PenTesting tests a fix, and Novum adds a check for next time.',
  );
  await expect(demo).toContainText('Concept simulation');
  await expect(demo).not.toContainText('contains the attack');
  await expect(demo).not.toContainText('isolates it');
  await expect(demo).not.toContainText('Isolated');
  await expect(demo).not.toContainText('Shielded');

  const status = demo.getByText(/^Step \d of 5$/);
  for (let i = 0; i < 3; i++) await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 3 of 5');
  await expect(demo).toContainText(
    'Swarm scans the flagged machines, finds a suspicious file on one and raises an alert. With my confirmation it moves the file to quarantine. Nothing is deleted.',
  );
  await expect(demo).toContainText('Quarantined');
  await expect(demo).toContainText('Checked');
  await expect(demo).toContainText(
    'Swarm: scanned Web app and Database. One suspicious file on Web app moved to quarantine after confirmation. Nothing deleted.',
  );
  await expect(demo.getByText('03 · Swarm').first()).toBeVisible();
  await expect(demo).toContainText('· Planned');
  await expect(demo).not.toContainText('Isolated');
  await expect(demo).not.toContainText('Shielded');

  await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 4 of 5');
  await expect(demo).toContainText('Checked');
  await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 5 of 5');
  await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 5 of 5');
});

test('the planned chain on /story matches the current Swarm, and stays Planned', async ({ page }) => {
  await page.goto('/story/');
  const row = page.getByText('Watchtower → Swarm → PenTesting → Novum').locator('xpath=ancestor::div[1]');
  await expect(row).toContainText('Planned');
  await expect(row).toContainText(
    'spot a new vulnerability, check my own machines for it, test a fix, then add a check so it cannot return. This is the chain in the threat demo.',
  );
  await expect(page.locator('body')).not.toContainText('contain it, test a fix');
  await expect(page.locator('body')).not.toContainText('contains the attack');
});
