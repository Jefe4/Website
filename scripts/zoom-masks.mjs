// Cap raised from 40 to 65. Approved: Jeffrey 2026-12-11 11:43 ET app chat (relayed Claude brief + 'Now build and push live'); Claude-chat yes 11:41 ET.
// Home polish (10 Dec 2026): ask Gemini Nano Banana 3 for ONE cut-out SHAPE (transparency mask) of the main subject
// of a real capture, for the /zoom/ depth plane. Only the alpha of the reply is ever used (scripts/zoom-cutouts.py);
// every shipped colour value is copied from the original capture. Not shipped: writes only to _captures/ (gitignored).
// The key is read from the main checkout's .env.local inside this process only. It is never printed, logged or written
// anywhere; it goes out only in the x-goog-api-key request header. Built-in fetch, no packages. One call per run, no retries.
// Calls are counted in the shared log (main checkout _captures/api-calls.log, 40 in total) and capped at 12 for this task.
// Usage: node scripts/zoom-masks.mjs <padded-input.png> <aspect e.g. 3:2> <outDir> <subject description>
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';

const MODEL = 'gemini-nano-banana-3';
const MAIN = join(homedir(), 'Projects/Website');
const LOG = join(MAIN, '_captures/api-calls.log');
const CAP = 65, TASK_CAP = 12, TASK = 'zoom-mask';
const [input, aspect, outDir, ...subj] = process.argv.slice(2);
const subject = subj.join(' ');
if (!input || !aspect || !outDir || !subject) { console.error('usage: node scripts/zoom-masks.mjs <input.png> <aspect> <outDir> <subject>'); process.exit(2); }
const ignored = readFileSync(join(MAIN, '.gitignore'), 'utf8').split('\n').some((l) => l.trim() === '.env*.local' || l.trim() === '.env.local');
if (!ignored) { console.error('STOP: .env.local is not in .gitignore'); process.exit(3); }
let key = '';
for (const line of readFileSync(join(MAIN, '.env.local'), 'utf8').split('\n')) {
  const m = line.match(/^\s*GOOGLE_API_KEY\s*=\s*(.*)\s*$/);
  if (m) key = m[1].replace(/^['"]|['"]$/g, '').trim();
}
if (!key) { console.error('STOP: key missing or empty'); process.exit(4); }
const lines = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter(Boolean) : [];
const mine = lines.filter((l) => l.split('\t')[2] === TASK).length;
if (lines.length >= CAP) { console.error('STOP: cap reached (' + lines.length + '/' + CAP + ')'); process.exit(5); }
if (mine >= TASK_CAP) { console.error('STOP: task cap reached (' + mine + '/' + TASK_CAP + ')'); process.exit(5); }

const prompt =
  'This is a real software screenshot. Return exactly ONE image with the same canvas, framing and aspect ratio as the input: ' +
  subject + ' isolated at its EXACT original position and size on a fully transparent background. Everything else must be ' +
  'fully transparent. Do not move, re-center, enlarge, crop, redraw, restyle or recolour anything, and do not change any text. ' +
  'Only the cut-out shape will be used.';
const body = {
  contents: [{ parts: [{ inlineData: { mimeType: 'image/png', data: readFileSync(input).toString('base64') } }, { text: prompt }] }],
  generationConfig: { responseModalities: ['TEXT', 'IMAGE'], thinkingConfig: { thinkingLevel: 'HIGH' }, imageConfig: { background: 'AUTO', aspectRatio: aspect, imageSize: '2K' } },
};
mkdirSync(outDir, { recursive: true });
const started = new Date().toISOString();
appendFileSync(LOG, started + '\t' + MODEL + '\t' + TASK + '\t' + basename(input) + '\n'); // counted before sending
let status = 0, errType = '', parts = [];
try {
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body), signal: AbortSignal.timeout(600000),
  });
  status = res.status;
  const j = await res.json().catch(() => ({}));
  if (!res.ok) errType = String(j?.error?.status || 'HTTP_' + res.status);
  else parts = j?.candidates?.[0]?.content?.parts || [];
  if (res.ok) writeFileSync(outDir + '/meta.json', JSON.stringify({ model: MODEL, started, subject, finishReason: j?.candidates?.[0]?.finishReason, usage: j?.usageMetadata, modelVersion: j?.modelVersion }, null, 1));
} catch (e) { errType = e?.name === 'TimeoutError' ? 'TIMEOUT' : 'NETWORK_' + (e?.cause?.code || e?.name || 'ERROR'); }
key = '';
let n = 0; const texts = [];
for (const p of parts) {
  if (p.thought) continue;
  if (p.inlineData) { const ext = p.inlineData.mimeType === 'image/png' ? 'png' : 'jpg'; writeFileSync(outDir + '/mask_' + n++ + '.' + ext, Buffer.from(p.inlineData.data, 'base64')); }
  else if (p.text) texts.push(p.text);
}
if (texts.length) writeFileSync(outDir + '/text.txt', texts.join('\n'));
console.log(JSON.stringify({ input: basename(input), http: status, error: errType || null, images: n, calls_total: lines.length + 1, task_calls: mine + 1 }));
