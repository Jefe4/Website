// Builds public/liquid/liquid.css, the one stylesheet of the Liquid design (run by hand:
// node scripts/liquid-surfaces.mjs; add --check to only verify the committed file is current).
// It is the hand-written styles/liquid-design.css followed by a generated surface map.
//
// The page styles use short generated class names, so instead of hand-listing every card and
// button, this script reads the existing stylesheets and sorts each plain selector by what it
// paints in the Classic design:
//   - bands:  full sections painted with var(--paper)       -> clear, so the backdrop shows through
//   - cards:  panels painted with --white / --paper-2 / --frame / --sand -> frosted glass
//   - inner:  the same panels when nested (a selector with a space) -> glass tint only, no shadow
//   - pills:  anything with a pill radius                    -> a specular rim
//   - solids: buttons painted with --ink or the green accent -> keep the colour, add a sheen
// Rerun it after changing the Classic CSS, then commit the result. Nothing runs at build time.
import { readFileSync, writeFileSync } from 'node:fs';

const CHECK = process.argv.includes('--check');

const FILES = ['globals', 'design', 'showcase', 'polish', 'refresh', 'search', 'chat'];
const SKIP = new Set(['.da4e2742']); // the page root itself: public/liquid/liquid.css handles it
const groups = { bands: new Set(), cards: new Set(), inner: new Set(), pills: new Set(), solids: new Set() };

for (const name of FILES) {
  const css = readFileSync(new URL('../app/' + name + '.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  // Top-level rules only; rules inside @media blocks are variants of rules already seen.
  for (const [, rawSel, body] of css.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)) {
    const selectors = rawSel.split(',').map((s) => s.trim()).filter((s) =>
      s && !SKIP.has(s) && !/:hover|:focus|:active|html\[|\.room|::|@|^\d/.test(s));
    const put = (key) => selectors.forEach((s) => groups[key].add(s));
    if (/background:\s*var\(--paper\)/.test(body)) {
      // dialogs, inputs and keys keep a surface (glass); only page sections turn clear
      selectors.forEach((s) => (/^\.(ch-|sb-|sc-dialog|sc-term)|kbd|input/.test(s) ? groups[s.includes(' ') ? 'inner' : 'cards'] : groups.bands).add(s));
    }
    if (/background:\s*var\(--(white|paper-2|frame|sand)\)/.test(body)) {
      selectors.forEach((s) => groups[s.includes(' ') ? 'inner' : 'cards'].add(s));
    }
    if (/border-radius:\s*(999px|var\(--radius-pill\))/.test(body)) put('pills');
    if (/background:\s*var\(--(ink|accent|green)\)/.test(body)) put('solids');
  }
}
for (const s of groups.cards) groups.bands.delete(s);
// Review round 1, A1 (live fix 6): a solid button (dark fill, light text) must never get the light "cards" glass fill, or its
// text sits on a fill of its own colour (the clip Pause/Play button was about 1.1:1). Solids leave the cards set, and the
// cards rules skip any element that also matches a solid (.sc-btn.sc-btn-dark, .sc-btn[aria-pressed='true']).
// :not(:where()) keeps the rules' specificity where it was.
for (const s of groups.solids) groups.cards.delete(s);
const NOT_SOLID = ':not(:where(' + [...groups.solids].sort().join(', ') + '))';

const L = "html[data-design='liquid']";
const list = (set) => [...set].sort().join(',\n  ');
const head = readFileSync(new URL('../styles/liquid-design.css', import.meta.url), 'utf8');
const out = '/* public/liquid/liquid.css is BUILT by scripts/liquid-surfaces.mjs. Edit styles/liquid-design.css, then rerun it. */\n\n' + head +
'\n/* ---------- generated surface map: what each existing Classic surface turns into ---------- */\n\n' +
L + ' :is(\n  ' + list(groups.bands) + '\n) { background-color: transparent; }\n\n' +
L + ' :is(\n  ' + list(groups.cards) + '\n)' + NOT_SOLID + ' {\n  background-color: var(--lq-fill);\n  background-image: var(--lq-sheen);\n  border-color: var(--lq-edge);\n  box-shadow: var(--lq-shadow);\n  transition: --mx 0.5s ease, --my 0.5s ease, background-color 0.2s ease;\n}\n\n' +
L + ' :is(\n  ' + list(groups.inner) + '\n) { background-color: var(--lq-fill-inner); border-color: var(--lq-edge); }\n\n' +
L + ' :is(a, button):is(\n  ' + list(groups.cards) + '\n)' + NOT_SOLID + ':hover { background-color: var(--lq-fill-hover); }\n\n' +
L + ' :is(\n  ' + list(groups.pills) + '\n) { box-shadow: var(--lq-pill-shadow); }\n\n' +
L + ' :is(\n  ' + list(groups.solids) + '\n) { background-image: var(--lq-sheen-solid); box-shadow: var(--lq-pill-shadow); }\n';
const target = new URL('../public/liquid/liquid.css', import.meta.url);
if (CHECK) {
  const same = readFileSync(target, 'utf8') === out;
  console.log(same ? 'public/liquid/liquid.css is current' : 'public/liquid/liquid.css is OUT OF DATE: run node scripts/liquid-surfaces.mjs');
  process.exit(same ? 0 : 1);
}
writeFileSync(target, out);
console.log(Object.entries(groups).map(([k, v]) => k + ' ' + v.size).join(', '));
