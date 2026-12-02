#!/usr/bin/env node
/**
 * Lists square-bracket placeholders in the built pages and the source copy.
 *
 * Same counting rule as the portfolio report (44 placeholders in round 4, 0 since round 5):
 * after stripping <script> and <style>, collect text that matches
 * [A CAPITAL LETTER + the rest of the bracket]. The control-room "[ ok ]"
 * marks are lowercase, so they are not counted.
 *
 * PLACEHOLDER_GUARD below controls what happens on main / production when
 * any remain: 'warn' prints a loud warning and the build continues; 'fail'
 * exits 1 and blocks the build. Preview and local builds always pass.
 * An env var of the same name overrides the constant (used by the tests).
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PLACEHOLDER_RE = /\[[A-Z][^\]\[]{2,}\]/g;

// 'fail' blocks main/production builds while any bracketed placeholder remains.
// Round 5 (Addenda 4 and 5) brought the count to zero, so the guard is back to 'fail'.
// Set it to 'warn' (or run with PLACEHOLDER_GUARD=warn) to let a build through with a loud warning.
const PLACEHOLDER_GUARD = 'fail';

function guardMode(env) {
  const raw = (env.PLACEHOLDER_GUARD || PLACEHOLDER_GUARD).toLowerCase();
  return raw === 'fail' ? 'fail' : 'warn';
}

const SOURCE_ROOTS = [
  ['components', ['.tsx', '.ts', '.jsx', '.js']],
  ['data', ['.json']],
  ['public', ['.html']],
  ['app', ['.tsx', '.ts', '.jsx', '.js']],
];

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.name === 'node_modules' || name.name === '.next' || name.name === '.git') continue;
    const p = join(dir, name.name);
    if (name.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function visibleText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

function findIn(text) {
  return text.match(PLACEHOLDER_RE) || [];
}

export function scan(root = process.cwd()) {
  const found = [];

  const outDir = join(root, 'out');
  if (existsSync(outDir)) {
    for (const file of walk(outDir).filter((f) => extname(f).toLowerCase() === '.html')) {
      for (const text of findIn(visibleText(readFileSync(file, 'utf8')))) {
        found.push({ where: 'out', file: relative(root, file), text });
      }
    }
  }

  for (const [dir, exts] of SOURCE_ROOTS) {
    for (const file of walk(join(root, dir)).filter((f) => exts.includes(extname(f).toLowerCase()))) {
      for (const text of findIn(readFileSync(file, 'utf8'))) {
        found.push({ where: 'source', file: relative(root, file), text });
      }
    }
  }

  return found;
}

function tally(rows, where) {
  const list = rows.filter((r) => r.where === where);
  const byFile = new Map();
  for (const r of list) {
    if (!byFile.has(r.file)) byFile.set(r.file, []);
    byFile.get(r.file).push(r.text);
  }
  return { count: list.length, unique: new Set(list.map((r) => r.text)).size, byFile };
}

function printTally(label, t) {
  const lines = [`${label}: ${t.count} occurrence(s), ${t.unique} distinct`];
  for (const [file, items] of [...t.byFile.entries()].sort()) {
    const counts = new Map();
    for (const i of items) counts.set(i, (counts.get(i) || 0) + 1);
    const bits = [...counts].map(([k, n]) => (n > 1 ? `${k} ×${n}` : k));
    lines.push(`  ${file}: ${bits.join('; ')}`);
  }
  return lines;
}

export function run(root = process.cwd(), env = process.env) {
  const found = scan(root);
  const built = tally(found, 'out');
  const source = tally(found, 'source');
  const lines = [
    ...printTally('Built pages (out/)', built),
    ...printTally('Source copy', source),
  ];
  const remaining = Math.max(built.count, source.count);
  const protectedBuild =
    env.VERCEL_GIT_COMMIT_REF === 'main' || env.VERCEL_ENV === 'production';
  if (!existsSync(join(root, 'out'))) {
    lines.push('Note: out/ is missing, so built pages were not scanned.');
  }
  const mode = guardMode(env);
  if (protectedBuild && (built.count > 0 || source.count > 0)) {
    if (mode === 'fail') {
      lines.push(
        `FAIL: ${built.count} placeholder(s) in built pages and ${source.count} in the source copy; the build is blocked on main/production until they are filled or removed.`,
      );
      return { ok: false, built, source, remaining, lines };
    }
    lines.push(
      '********************************************************************************',
      `WARNING: ${built.count} placeholder(s) remain in built pages and ${source.count} in the source copy.`,
      "PLACEHOLDER_GUARD is 'warn', so this main/production build is allowed to continue.",
      "Flip PLACEHOLDER_GUARD to 'fail' in scripts/check-placeholders.mjs (or set the env) to block the build once the values are ready.",
      '********************************************************************************',
    );
    return { ok: true, built, source, remaining, lines };
  }
  const scope = protectedBuild ? 'main/production (none found)' : 'preview/local (placeholders allowed)';
  lines.push(`OK: ${scope}.`);
  return { ok: true, built, source, remaining, lines };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = run();
  console.log(result.lines.join('\n'));
  process.exit(result.ok ? 0 : 1);
}
