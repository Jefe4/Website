// Layered scenes, Phase 1 (11 Dec 2026): one Nano Banana call per run, no retries. Writes only to _captures/ (gitignored).
// The key is read from the main checkout's .env.local into this process only (or taken from the environment if already set).
// It is never printed, logged or written anywhere; it goes out only in the x-goog-api-key request header.
// Calls are counted in the shared log (main checkout _captures/api-calls.log): hard cap 65 in total, 5 for Phase 1.
// Approved: Jeffrey 2026-12-11 11:43 ET app chat (relayed Claude brief + 'Now build and push live'); Claude-chat yes 11:41 ET.
// Usage:
//   node scripts/scene-gen.mjs gen   <slot> <outDir> <prompt...>          (text to image, 4K, 16:9)
//   node scripts/scene-gen.mjs edit  <slot> <outDir> <input.png> <prompt...> (image + text to image, 4K, 16:9)
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { homedir } from 'node:os';

const MODEL = 'gemini-nano-banana-3';
const MAIN = join(homedir(), 'Projects/Website');
const LOG = join(MAIN, '_captures/api-calls.log');
const CAP = 65, PHASE_CAP = 5, TASK = 'layered-scene1';
const [mode, slot, outDir, ...rest] = process.argv.slice(2);
if (!['gen', 'edit'].includes(mode) || !slot || !outDir || rest.length < (mode === 'edit' ? 2 : 1)) { console.error('usage'); process.exit(2); }
const input = mode === 'edit' ? rest[0] : '';
const prompt = (mode === 'edit' ? rest.slice(1) : rest).join(' ').trim();

let key = process.env.GOOGLE_API_KEY || '';
if (!key) {
  for (const line of readFileSync(join(MAIN, '.env.local'), 'utf8').split('\n')) {
    const m = line.match(/^\s*GOOGLE_API_KEY\s*=\s*(.*)\s*$/);
    if (m) key = m[1].replace(/^['"]|['"]$/g, '').trim();
  }
}
if (!key) { console.error('STOP: key missing or empty'); process.exit(4); }
const lines = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter(Boolean) : [];
const mine = lines.filter((l) => l.split('\t')[2] === TASK).length;
if (lines.length >= CAP) { console.error('STOP: cap reached (' + lines.length + '/' + CAP + ')'); process.exit(5); }
if (mine >= PHASE_CAP) { console.error('STOP: phase cap reached (' + mine + '/' + PHASE_CAP + ')'); process.exit(5); }

const parts = [];
if (input) parts.push({ inlineData: { mimeType: 'image/png', data: readFileSync(input).toString('base64') } });
parts.push({ text: prompt });
const body = { contents: [{ parts }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '16:9', imageSize: '4K' } } };
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/prompt-' + slot + '.txt', prompt + '\n');
const started = new Date().toISOString();
appendFileSync(LOG, started + '\t' + MODEL + '\t' + TASK + '\t' + slot + '\n');
let status = 0, errType = '', out = [];
try {
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body), signal: AbortSignal.timeout(600000),
  });
  status = res.status;
  const j = await res.json().catch(() => ({}));
  if (!res.ok) errType = String(j?.error?.status || 'HTTP_' + res.status);
  else out = j?.candidates?.[0]?.content?.parts || [];
  if (res.ok) writeFileSync(outDir + '/meta-' + slot + '.json', JSON.stringify({ model: MODEL, started, slot, mode, input: input ? basename(input) : null, prompt, finishReason: j?.candidates?.[0]?.finishReason, usage: j?.usageMetadata, modelVersion: j?.modelVersion }, null, 1));
} catch (e) { errType = e?.name === 'TimeoutError' ? 'TIMEOUT' : 'NETWORK_' + (e?.cause?.code || e?.name || 'ERROR'); }
key = '';
let n = 0; const texts = [];
for (const p of out) {
  if (p.thought) continue;
  if (p.inlineData) { const ext = p.inlineData.mimeType === 'image/png' ? 'png' : 'jpg'; writeFileSync(outDir + '/' + slot + '_' + n++ + '.' + ext, Buffer.from(p.inlineData.data, 'base64')); }
  else if (p.text) texts.push(p.text);
}
if (texts.length) writeFileSync(outDir + '/text-' + slot + '.txt', texts.join('\n'));
console.log(JSON.stringify({ slot, http: status, error: errType || null, images: n, calls_total: lines.length + 1, phase_calls: mine + 1 }));
