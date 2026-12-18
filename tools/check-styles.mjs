#!/usr/bin/env node
// Maintainer check for the style library (not installed with the skill).
// For every styles/*.md: palettes A, B and C pass WCAG AA for text, muted and
// button text; required sections, sample copy and token names are present;
// "What kills it" names the neon/glow drift; display fonts are not reused.
// Usage: node tools/check-styles.mjs [--quiet]
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'atelier', 'styles');
const quiet = process.argv.includes('--quiet');

const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const ROLES = ['bg', 'surface', 'text', 'muted', 'line', 'accent', 'accent-ink'];
const TOKENS = ['--font-display', '--font-body', '--weight-display', '--case-display', '--tracking-display',
  '--leading-display', '--step-0', '--step-1', '--step-2', '--step-3', '--step-hero', '--color-bg',
  '--color-surface', '--color-text', '--color-muted', '--color-line', '--color-accent', '--color-accent-ink',
  '--radius', '--radius-control', '--border-width', '--shadow', '--space-section', '--measure', '--ease',
  '--dur', '--dur-fast'];
const SECTIONS = ['## 1. Best for', '## 2. Typography', '## 3. Color', '## 4. Layout grammar', '## 5. Spacing',
  '## 6. Shape and surface', '## 7. Imagery', '## 8. Motion', '## 9. Signature moves', '## 10. Component notes',
  '## 11. Copy voice', '## 12. What kills it', '## 13. Real-world references', '## 14. Mixing notes', '## 15. Starter tokens'];

const CHECKS = [
  ['text', 'bg', 4.5], ['text', 'surface', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['accent-ink', 'accent', 4.5],
];

function palettes(md) {
  const out = [];
  const color = md.split('## 3. Color')[1]?.split('## 4.')[0] ?? '';
  const a = {};
  for (const m of color.matchAll(/^\|\s*(bg|surface|text|muted|line|accent|accent-ink)\s*\|\s*`(#[0-9A-Fa-f]{6})`/gm)) a[m[1]] = m[2];
  if (Object.keys(a).length) out.push(['A', a]);
  for (const m of color.matchAll(/^\*\*Palette ([BC])[^*]*\*\*(.*)$/gm)) {
    const p = {};
    for (const t of m[2].matchAll(/\b(accent-ink|accent|bg|surface|text|muted|line) `(#[0-9A-Fa-f]{6})`/g)) if (!p[t[1]]) p[t[1]] = t[2];
    out.push([m[1], p]);
  }
  return out;
}

const files = readdirSync(root).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort();
let failures = 0;
const displayFonts = new Map();
const report = (file, msg) => { failures++; console.log(`✗ ${file}: ${msg}`); };

for (const file of files) {
  const md = readFileSync(join(root, file), 'utf8');
  for (const s of SECTIONS) if (!md.includes(s)) report(file, `missing section "${s}"`);
  for (const k of ['**Sample business:**', '**Sample headline:**', '**Sample subhead:**']) if (!md.includes(k)) report(file, `missing ${k}`);
  const kills = md.split('## 12. What kills it')[1]?.split('## 13.')[0] ?? '';
  if (!/neon|glow/i.test(kills)) report(file, '"What kills it" does not name the neon/glow drift');
  const block = md.match(/```css\n([\s\S]*?)```/)?.[1] ?? '';
  if (!/^\/\* fonts: https:\/\/fonts\.googleapis\.com\/css2\?/m.test(block)) report(file, 'tokens block has no /* fonts: … */ first line');
  for (const t of TOKENS) if (!new RegExp(`${t}\\s*:`).test(block)) report(file, `token ${t} missing`);
  const df = block.match(/--font-display:\s*"([^"]+)"/)?.[1];
  if (df) displayFonts.set(df, [...(displayFonts.get(df) ?? []), file]);

  const pals = palettes(md);
  if (pals.length < 3) report(file, `found ${pals.length} palettes, expected 3`);
  for (const [name, p] of pals) {
    for (const r of ROLES) if (!p[r]) report(file, `palette ${name} missing role ${r}`);
    for (const [fg, bg, min] of CHECKS) {
      if (!p[fg] || !p[bg]) continue;
      const c = ratio(p[fg], p[bg]);
      if (c < min) report(file, `palette ${name}: ${fg} ${p[fg]} on ${bg} ${p[bg]} = ${c.toFixed(2)} (< ${min})`);
      else if (!quiet) console.log(`  ${file} ${name} ${fg}/${bg} ${c.toFixed(2)}`);
    }
  }
  // Palette A in the table must match the tokens block.
  const a = pals.find(([n]) => n === 'A')?.[1] ?? {};
  for (const r of ROLES) {
    const tok = block.match(new RegExp(`--color-${r}:\\s*(#[0-9A-Fa-f]{6})`))?.[1];
    if (tok && a[r] && tok.toLowerCase() !== a[r].toLowerCase()) report(file, `--color-${r} ${tok} differs from Palette A ${a[r]}`);
  }
}
for (const [font, list] of displayFonts) if (list.length > 1) { failures++; console.log(`✗ display font "${font}" used by ${list.join(', ')}`); }

console.log(`\n${files.length} styles checked, ${failures} problem${failures === 1 ? '' : 's'}.`);
process.exit(failures ? 1 : 0);
