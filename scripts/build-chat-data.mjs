#!/usr/bin/env node
/**
 * Regenerates data/chat-data.json for the "Ask about Jeffrey" chat.
 * The facts, fallback and starters are written by hand in data/chat-facts.json.
 * The `projects` part comes from data/portfolio-data.json on every build (npm runs this as "prebuild"),
 * so the chat and the /projects page can never disagree.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const facts = JSON.parse(readFileSync(join(root, 'data/chat-facts.json'), 'utf8'));
const portfolio = JSON.parse(readFileSync(join(root, 'data/portfolio-data.json'), 'utf8'));
// The chat uses a shorter alias list (handoff v3): words such as "status", "dog" or "office" are fine as search words on /projects
// but would hijack questions like "what is its status?" in the chat. A project not listed here keeps its portfolio aliases.
const chatAliases = JSON.parse(readFileSync(join(root, 'data/chat-aliases.json'), 'utf8'));

// The engine reads these fields of a project, nothing else.
const KEEP = ['name', 'aliases', 'field', 'status', 'plain', 'tech', 'skills', 'features', 'page', 'live', 'stage'];
const projects = portfolio.projects.map((p) => Object.fromEntries(KEEP.map((k) => [k, k === 'aliases' && chatAliases[p.name] ? chatAliases[p.name] : p[k] ?? null])));

const out = { ...facts, projects };
const next = JSON.stringify(out, null, 1) + '\n';
const file = join(root, 'data/chat-data.json');
let prev = '';
try { prev = readFileSync(file, 'utf8'); } catch { /* first run */ }
if (prev !== next) writeFileSync(file, next);
console.log(`chat-data.json: ${projects.length} projects${prev === next ? ' (unchanged)' : ' (regenerated)'}`);
