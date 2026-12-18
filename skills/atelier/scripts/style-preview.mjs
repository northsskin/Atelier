#!/usr/bin/env node
/**
 * atelier style-preview: render one to four styles side by side as a live swatch page,
 * so a direction can be judged by eye instead of from a description.
 *
 *   node style-preview.mjs <style> [style …] [options]
 *
 * Options
 *   --business "Name, what they do"   put this business in the nav and label (default: each style's sample business)
 *   --headline "…"  --subhead "…"     use this copy in every swatch (default: each style's sample copy)
 *   --palette A|B|C                   which palette to show (default A); or per style: retro-print:B
 *   --out <dir>                       where to write (default .atelier/previews)
 *   --shots                           also save PNGs at 1440 and 390 wide (needs Playwright, like screenshot.mjs)
 *   --open                            open the page in the default browser
 *   --list                            print every style name with its one-line feeling
 *
 * Style names are file names in ../styles (e.g. local-friendly). A partial name works if it's unambiguous.
 * Reads each style's H1, feeling line, palettes, sample copy, signature moves and Starter tokens block,
 * so a style that follows styles/_template.md previews with no extra work.
 *
 * No dependencies for the HTML. Node 18+.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve, dirname, delimiter } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { execSync, spawn } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const stylesDir = resolve(here, "../styles");
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i === -1 ? d : argv[i + 1]; };
const valueFlags = new Set(["--business", "--headline", "--subhead", "--palette", "--out"]);
const names = argv.filter((a, i) => !a.startsWith("--") && !valueFlags.has(argv[i - 1]));
const all = readdirSync(stylesDir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => f.replace(/\.md$/, "")).sort();

if (flag("list")) {
  for (const n of all) {
    const md = readFileSync(join(stylesDir, `${n}.md`), "utf8");
    console.log(`${n.padEnd(20)} ${(md.match(/^>\s*(.+)$/m) || [, ""])[1]}`);
  }
  process.exit(0);
}
if (!names.length || flag("help")) {
  console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0]);
  process.exit(names.length ? 0 : 2);
}
if (names.length > 4) { console.error("Preview at most four styles at once; three is easiest to compare."); process.exit(2); }

/* ---------- read a style file ---------- */
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md2 = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*]+)\*/g, "<i>$1</i>");
const ROLES = ["bg", "surface", "text", "muted", "line", "accent", "accent-ink"];

function resolveName(raw) {
  const [n, pal] = raw.split(":");
  if (all.includes(n)) return [n, pal];
  const hits = all.filter((s) => s.includes(n.toLowerCase()));
  if (hits.length === 1) return [hits[0], pal];
  console.error(hits.length ? `"${n}" matches ${hits.join(", ")}: be more specific.` : `No style called "${n}". Try --list.`);
  process.exit(2);
}

function readStyle(name, paletteLetter) {
  const md = readFileSync(join(stylesDir, `${name}.md`), "utf8");
  const title = (md.match(/^#\s+(.+)$/m) || [, name])[1].trim();
  const feeling = (md.match(/^>\s*(.+)$/m) || [, ""])[1].trim();
  const line = (label) => (md.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`)) || [, ""])[1].trim();
  const block = (md.match(/## 15\. Starter tokens[\s\S]*?```css\n([\s\S]*?)```/) || [, ""])[1];
  if (!block) { console.error(`${name}: no Starter tokens css block found (see styles/_template.md).`); process.exit(2); }
  const fonts = (block.match(/\/\*\s*fonts:\s*(\S+)\s*\*\//) || [, ""])[1];
  const rootBody = (block.match(/:root\s*\{([\s\S]*?)\n\}/) || [, ""])[1];
  const tokens = {};
  for (const m of rootBody.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) tokens[m[1]] = m[2].trim();
  // Palettes
  const palettes = {};
  const aTable = md.match(/\*\*Palette A, ([^*]+?)(?: \(default\))?:\*\*\s*\n((?:\|.*\n)+)/);
  if (aTable) {
    const p = { name: aTable[1].trim() };
    for (const m of aTable[2].matchAll(/\|\s*([\w-]+)\s*\|\s*`(#[0-9A-Fa-f]{3,8})`/g)) p[m[1].toLowerCase()] = m[2];
    palettes.A = p;
  }
  for (const L of ["B", "C"]) {
    const m = md.match(new RegExp(`\\*\\*Palette ${L}, ([^*]+?):\\*\\*\\s*(.+)`));
    if (!m) continue;
    const p = { name: m[1].replace(/\s*\(.*\)\s*$/, "").trim() };
    for (const r of m[2].matchAll(/([\w-]+)\s+`(#[0-9A-Fa-f]{3,8})`/g)) p[r[1].toLowerCase()] = r[2];
    palettes[L] = p;
  }
  const letter = (paletteLetter || "A").toUpperCase();
  const palette = palettes[letter] || palettes.A;
  if (!palettes[letter]) console.warn(`${name}: no Palette ${letter}; showing A.`);
  // the chosen palette overrides the colour tokens, and any other token (a shadow, a border)
  // written with a Palette A hex follows the swap
  if (palette && palettes.A && palette !== palettes.A)
    for (const [k, v] of Object.entries(tokens)) if (!/^--color-/.test(k))
      tokens[k] = ROLES.reduce((acc, r) => (palettes.A[r] && palette[r] ? acc.replace(new RegExp(palettes.A[r], "gi"), palette[r]) : acc), v);
  if (palette) for (const r of ROLES) if (palette[r]) tokens[`--color-${r}`] = palette[r];
  const moves = ((md.match(/## 9\. Signature moves\s*\n([\s\S]*?)\n## /) || [, ""])[1].match(/^\d+\.\s+(.+)$/gm) || []).map((s) => s.replace(/^\d+\.\s+/, ""));
  const typeA = line("Pairing A \\(default\\)") || line("Pairing A");
  return {
    name, title, feeling, fonts, tokens, palette, paletteLetter: palettes[letter] ? letter : "A", moves,
    typeA, business: line("Sample business"), headline: line("Sample headline"), subhead: line("Sample subhead"),
    hasMono: !!tokens["--font-mono"], extraFont: Object.keys(tokens).find((k) => /^--font-(hand|cutout|accent)$/.test(k)),
  };
}

/* ---------- contrast ---------- */
const rgb = (h) => { h = h.replace("#", ""); if (h.length === 3) h = [...h].map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const lum = (h) => { const [r, g, b] = rgb(h).map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { if (!a || !b) return null; const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/* ---------- render ---------- */
const business = opt("business", null);
const headline = opt("headline", null);
const subhead = opt("subhead", null);
const defaultPalette = opt("palette", "A");
const styles = names.map((raw) => { const [n, pal] = resolveName(raw); return readStyle(n, pal || defaultPalette); });

function swatch(s, i) {
  const cls = `s${i}`;
  const vars = Object.entries(s.tokens).map(([k, v]) => `${k}: ${v};`).join(" ");
  const biz = business || s.business.replace(/[.,].*$/, "") || s.title;
  const short = biz.split(/,| — | - /)[0].trim();
  const p = s.palette || {};
  const checks = [
    ["text on bg", ratio(p.text, p.bg)], ["muted on bg", ratio(p.muted, p.bg)],
    ["muted on surface", ratio(p.muted, p.surface)], ["accent-ink on accent", ratio(p["accent-ink"], p.accent)],
  ];
  const fam = (v) => (v || "").split(",")[0].replace(/["']/g, "").trim();
  return `
  <section class="swatch ${cls}" style="${esc(vars)}" aria-label="${esc(s.title)} preview">
    <header class="nav">
      <span class="brand">${esc(short)}</span>
      <nav><a href="#">Work</a><a href="#">About</a><a href="#">Contact</a></nav>
      <a class="btn btn-sm" href="#">Get in touch</a>
    </header>
    <div class="hero">
      <p class="eyebrow">${esc(s.title)} · Palette ${s.paletteLetter}${p.name ? `, ${esc(p.name)}` : ""}</p>
      <h2 class="display">${md2(headline || s.headline || s.title)}</h2>
      <p class="sub">${md2(subhead || s.subhead || s.feeling)}</p>
      <div class="actions"><a class="btn" href="#">Primary action</a><a class="btn-ghost" href="#">Secondary link →</a></div>
    </div>
    <div class="row">
      <article class="card">
        <p class="label">Signature moves</p>
        <ol>${s.moves.slice(0, 3).map((m) => `<li>${md2(m)}</li>`).join("")}</ol>
      </article>
      <div class="specimen">
        <p class="label">Type</p>
        <p class="aa-display">Aa</p>
        <p class="spec-name">${esc([...new Set([s.tokens["--font-display"], s.tokens["--font-body"], s.tokens["--font-mono"], s.extraFont && s.tokens[s.extraFont]].filter(Boolean).map(fam))].join(" / "))}</p>
        <p class="body-sample">Body copy at reading size. The quick brown fox jumps over the lazy dog, 0123456789.</p>
      </div>
    </div>
    <div class="chips">
      ${ROLES.map((r) => p[r] ? `<div class="chip"><span style="background:${p[r]}"></span><b>${r}</b><code>${p[r]}</code></div>` : "").join("")}
    </div>
    <p class="contrast">${checks.filter(([, v]) => v).map(([k, v]) => `<span class="${v >= 4.5 ? "ok" : "bad"}">${k} ${v.toFixed(1)}</span>`).join(" ")}</p>
    <blockquote class="feeling">${esc(s.feeling)}</blockquote>
  </section>`;
}

const fontLinks = [...new Set(styles.map((s) => s.fonts).filter(Boolean))].map((u) => `<link rel="stylesheet" href="${esc(u)}">`).join("\n  ");
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>atelier preview: ${esc(styles.map((s) => s.title).join(" · "))}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${fontLinks}
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #E9E7E2; color: #1C1C1C; font: 14px/1.5 system-ui, sans-serif; }
    .top { padding: 14px 20px; display: flex; gap: 16px; align-items: baseline; flex-wrap: wrap; }
    .top b { font-size: 15px; } .top span { color: #555; }
    .grid { display: grid; grid-template-columns: repeat(${styles.length}, minmax(0, 1fr)); gap: 12px; padding: 0 12px 12px; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
    .swatch {
      container-type: inline-size; background: var(--color-bg); color: var(--color-text);
      font-family: var(--font-body); font-size: var(--step-0); line-height: 1.55;
      display: flex; flex-direction: column; gap: 1.4rem; padding: 0 0 1.4rem; overflow: hidden; min-height: 100%;
    }
    .swatch a { color: inherit; }
    .nav { display: flex; align-items: center; gap: 1rem; padding: 0.9rem 1.25rem; border-bottom: var(--border-width, 1px) solid var(--color-line); }
    .brand { font-family: var(--font-display); font-weight: var(--weight-display); text-transform: var(--case-display); letter-spacing: var(--tracking-display); font-size: 1.05rem; margin-right: auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nav nav { display: flex; gap: 0.9rem; font-size: 0.875rem; } .nav nav a { text-decoration: none; color: var(--color-muted); }
    @container (max-width: 520px) { .nav nav { display: none; } }
    .hero, .row, .chips, .contrast, .feeling { margin-inline: 1.25rem; }
    .eyebrow, .label { font-family: var(--font-mono, var(--font-body)); font-size: 0.75rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-muted); margin: 0 0 0.6rem; }
    .display {
      font-family: var(--font-display); font-weight: var(--weight-display); text-transform: var(--case-display);
      letter-spacing: var(--tracking-display); line-height: var(--leading-display);
      font-size: min(var(--step-hero), 9.5cqi); margin: 0 0 0.9rem; text-wrap: balance;
    }
    .sub { color: var(--color-muted); font-size: var(--step-1); max-width: var(--measure, 60ch); margin: 0 0 1.25rem; text-wrap: pretty; }
    .actions { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 1.15rem; background: var(--color-accent); color: var(--color-accent-ink) !important; border-radius: var(--radius-control); text-decoration: none; font-weight: 600; border: var(--border-width, 1px) solid transparent; transition: background-color var(--dur, 200ms) var(--ease, ease); }
    .btn-sm { min-height: 36px; font-size: 0.85rem; padding: 0 0.8rem; }
    .btn-ghost { text-decoration: underline; text-underline-offset: 0.2em; text-decoration-color: var(--color-accent); font-weight: 500; }
    .row { display: grid; grid-template-columns: 1.2fr 1fr; gap: 1rem; }
    @container (max-width: 560px) { .row { grid-template-columns: 1fr; } }
    .card { background: var(--color-surface); border: var(--border-width, 1px) solid var(--color-line); border-radius: var(--radius); box-shadow: var(--shadow, none); padding: 1rem 1.1rem; }
    .card ol { margin: 0; padding-left: 1.2rem; font-size: 0.9rem; } .card li + li { margin-top: 0.4rem; }
    .card code { font-size: 0.85em; }
    .specimen { border-top: var(--border-width, 1px) solid var(--color-line); padding-top: 0.8rem; }
    .aa-display { font-family: var(--font-display); font-weight: var(--weight-display); font-size: 4.5rem; line-height: 1; margin: 0 0 0.3rem; color: var(--color-accent); }
    .spec-name { font-size: 0.8rem; color: var(--color-muted); margin: 0 0 0.5rem; }
    .body-sample { margin: 0; font-size: 0.95rem; }
    .chips { display: grid; grid-template-columns: repeat(auto-fill, minmax(7.2rem, 1fr)); gap: 0.5rem; }
    .chip { display: grid; grid-template-columns: 1.6rem 1fr; column-gap: 0.5rem; align-items: center; font-size: 0.75rem; }
    .chip span { grid-row: span 2; width: 1.6rem; height: 1.6rem; border-radius: 4px; border: 1px solid color-mix(in srgb, var(--color-text) 25%, transparent); }
    .chip code { color: var(--color-muted); }
    .contrast { font-size: 0.75rem; display: flex; gap: 0.6rem; flex-wrap: wrap; margin-block: -0.6rem 0; }
    .contrast span { padding: 0.1rem 0.4rem; border: 1px solid var(--color-line); border-radius: 3px; }
    .contrast .bad { background: #B3261E; color: #fff; border-color: #B3261E; }
    .feeling { margin-block: 0; font-style: italic; color: var(--color-muted); font-size: 0.9rem; border-left: 2px solid var(--color-accent); padding-left: 0.8rem; }
    :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  </style>
</head>
<body>
  <div class="top"><b>atelier · style preview</b><span>${esc(business ? `For ${business}` : "Each style shown with its own sample business")}</span><span>Fonts load from Google Fonts; offline, the fallbacks show.</span></div>
  <main class="grid">${styles.map(swatch).join("\n")}
  </main>
</body>
</html>
`;

const outDir = resolve(opt("out", ".atelier/previews"));
mkdirSync(outDir, { recursive: true });
const file = join(outDir, `${styles.map((s) => s.name + (s.paletteLetter !== "A" ? `-${s.paletteLetter}` : "")).join("+")}.html`);
writeFileSync(file, html);
console.log(`Preview: ${file}`);
for (const s of styles) {
  const p = s.palette || {};
  const bad = [["text", "bg"], ["muted", "bg"], ["muted", "surface"], ["accent-ink", "accent"]].filter(([a, b]) => (ratio(p[a], p[b]) ?? 5) < 4.5);
  console.log(`  ${s.title.padEnd(22)} ${s.typeA.replace(/\.\s*Google Fonts\.?/, "")}${bad.length ? `  ! low contrast: ${bad.map(([a, b]) => `${a}/${b}`).join(", ")}` : ""}`);
}

/* ---------- optional screenshots ---------- */
async function loadPlaywright() {
  const bases = [process.cwd(), here];
  for (const p of (process.env.NODE_PATH || "").split(delimiter).filter(Boolean)) bases.push(p.endsWith("node_modules") ? dirname(p) : p);
  try { const g = execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"], timeout: 8000 }).toString().trim(); if (g) bases.push(dirname(g)); } catch {}
  const tries = [() => import("playwright"), () => import("playwright-core")];
  for (const b of bases) for (const pkg of ["playwright", "playwright-core"]) tries.push(() => import(pathToFileURL(createRequire(join(b, "noop.js")).resolve(pkg)).href));
  for (const t of tries) { try { const m = await t(); return m.default || m; } catch {} }
  return null;
}
if (flag("shots")) {
  const pw = await loadPlaywright();
  if (!pw) {
    console.log("\n--shots needs Playwright: npm i -D playwright && npx playwright install chromium (the HTML above works without it).");
  } else {
    let browser;
    for (const o of [{}, { channel: "chrome" }, { channel: "msedge" }]) { try { browser = await pw.chromium.launch(o); break; } catch {} }
    if (!browser) console.log("\nCould not start a browser for --shots: npx playwright install chromium");
    else {
      for (const w of [1440, 390]) {
        const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: w < 600 ? 2 : 1 });
        await page.goto(pathToFileURL(file).href, { waitUntil: "networkidle" }).catch(() => page.goto(pathToFileURL(file).href));
        await page.evaluate(() => document.fonts.ready);
        const png = file.replace(/\.html$/, `-${w}.png`);
        await page.screenshot({ path: png, fullPage: true });
        console.log(`  ${png}`);
        await page.close();
      }
      await browser.close();
    }
  }
}
if (flag("open")) {
  const cmd = process.platform === "darwin" ? "open" : process.platform === "win32" ? "cmd" : "xdg-open";
  const args = process.platform === "win32" ? ["/c", "start", "", file] : [file];
  spawn(cmd, args, { stdio: "ignore", detached: true }).unref();
}
console.log("\nLook at the swatches before choosing: type, colour and shape only read properly when seen.");
