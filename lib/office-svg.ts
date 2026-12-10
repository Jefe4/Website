// Turns one of the six office-style concepts into a standalone SVG file. The drawing code lives in
// components/showcase/office-concepts.tsx; app/office-concepts/<style>.svg/route.ts calls this at build time,
// so the page loads each drawing as a cached picture instead of carrying 50 KB of markup per scene in its HTML.
// The scenes only use plain SVG elements, so a small writer is enough (react-dom/server is not allowed in routes).
import { Fragment, isValidElement, type ReactNode } from 'react';
import { CONCEPTS, type StyleKey } from '@/components/showcase/office-concepts';

const BG = '#F2EFE7';
// The sleeper's "zzz" marks fade slowly, and only when the visitor has not asked for less motion.
const STYLE = '.mo-zz{opacity:1}@media (prefers-reduced-motion:no-preference){.mo-zz{animation:z 3.4s ease-in-out infinite}}@keyframes z{0%,100%{opacity:.35}50%{opacity:1}}';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrName = (k: string) => (k === 'className' ? 'class' : k === 'viewBox' ? k : k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()));

function write(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return esc(String(node));
  if (Array.isArray(node)) return node.map(write).join('');
  if (!isValidElement(node)) return '';
  const { children, ...props } = node.props as { children?: ReactNode } & Record<string, unknown>;
  if (node.type === Fragment) return write(children);
  if (typeof node.type !== 'string') throw new Error('office-svg: only plain SVG elements are supported');
  const attrs = Object.entries(props)
    .filter(([k, v]) => v !== undefined && v !== null && v !== false && k !== 'focusable')
    .map(([k, v]) => ' ' + attrName(k) + '="' + esc(String(v)) + '"').join('');
  const inner = write(children);
  return inner === '' && node.type !== 'title' && node.type !== 'desc' ? '<' + node.type + attrs + '/>' : '<' + node.type + attrs + '>' + inner + '</' + node.type + '>';
}

export function officeSvg(key: StyleKey): Response {
  let svg = write(CONCEPTS[key]('mo-svg-' + key));
  const vb = /viewBox="([^"]+)"/.exec(svg)![1].split(' ');
  const open = /<svg[^>]*>/.exec(svg)![0];
  svg = svg.replace(open, open.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' class="mo-svg"', '') +
    '<style>' + STYLE + '</style><rect x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '" fill="' + BG + '"/>');
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
}
