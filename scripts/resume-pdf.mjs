// Builds public/Jeffrey-Gomez-resume.pdf from data/resume/resume.html (13 Dec 2026). My own script.
// Uses the Chromium that the test runner already has (@playwright/test, a dev dependency), so nothing new is installed.
// Run: node scripts/resume-pdf.mjs   Then update RESUME_SHA256 in tests/routes.ts (the script prints it).
import { chromium } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'data/resume/resume.html');
const out = process.argv[2] || join(root, 'public/Jeffrey-Gomez-resume.pdf');

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(src).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  writeFileSync(out, pdf);
  console.log(out, pdf.length, 'bytes, sha256', createHash('sha256').update(readFileSync(out)).digest('hex'));
} finally {
  await browser.close();
}
