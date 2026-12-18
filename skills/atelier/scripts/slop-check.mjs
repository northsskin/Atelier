#!/usr/bin/env node
/**
 * atelier slop-check: scan a site's source for the patterns that make pages read as generated.
 *
 *   node slop-check.mjs <folder | file | https://url> [more paths] [options]
 *
 * Options
 *   --json              machine-readable output
 *   --only <list>       only these groups or rule ids, comma-separated
 *                       (groups: typography, color, layout, components, motion, copy, imagery, code)
 *   --fail-on <level>   exit 1 when a finding is at or above: high (default) | medium | low | never
 *   --quiet             summary line and high findings only
 *   --list-rules        print every rule with its severity and exit
 *
 * Rule ids and the reasoning behind each live in references/ai-tells.md.
 * Severity: high fails the build, medium needs a reason to keep, low is a polish note.
 * Score: 100 minus 10 per high rule, 4 per medium, 1 per low (a little more when a rule hits often).
 *
 * If DESIGN.md is found (in the scanned folder, the working directory, or up to three folders above),
 * decisions written there are respected: a declared dark theme, a deliberate single family,
 * the brand's own easing curve and palette.
 *
 * No dependencies. Node 18+.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, relative, extname, basename, dirname } from "node:path";

/* ------------------------------------------------------------------ rules */
const R = (group, severity, title, fix, doc) => ({ group, severity, title, fix, doc });
const RULES = {
  "single-font": R("typography", "medium", "One type family doing every job",
    "Pair a display face with a body face that has a different job (contrast in class, width or weight).", "Typography → One sans at three weights"),
  "timid-scale": R("typography", "medium", "Timid type scale",
    "Let the hero headline be 4–8× body size (clamp up to 6–9rem for expressive styles).", "Typography → Timid type scale"),
  "gradient-text": R("typography", "high", "Gradient-filled text",
    "Solid ink in the palette; get emphasis from weight, italic, scale or one accent word.", "Typography → Gradient text"),
  "title-case": R("typography", "low", "Long headlines in Title Case",
    "Sentence case for headlines over three words.", "Typography → Title Case Headlines"),
  "no-text-wrap": R("typography", "low", "Headings and paragraphs left to break anyhow",
    "text-wrap: balance on headings, pretty on paragraphs (text-balance / text-pretty in Tailwind).", "Typography → Untended text"),
  "neon-on-dark": R("color", "high", "Neon colour on a dark ground",
    "One disciplined accent (cobalt, signal red, safety orange, ultramarine) on a tinted ground; deep natural greens only.", "Color → Neon on green / arcade"),
  glow: R("color", "high", "Glow effects",
    "Remove the glow. Depth from contrast, scale, hairlines, matte objects and real light in photos.", "Color → Neon on green / arcade"),
  "arcade-font": R("color", "high", "Pixel or 'gamer' display font",
    "A display face with real character from the chosen style (grotesk, serif, slab, condensed).", "Color → Neon on green / arcade"),
  "crt-effects": R("color", "high", "Scanlines, glitch, matrix or terminal effects",
    "Drop the effect; if the brand needs texture, use the style's own (grain, paper, halftone).", "Color → Neon on green / arcade"),
  "purple-gradient": R("color", "high", "Purple / indigo / blue gradient",
    "Flat palette colour, a photograph, or a tonal gradient within one hue family.", "Color → Purple-to-blue gradients"),
  "gradient-blob": R("color", "high", "Blurred colour blobs / aurora orbs",
    "Remove them; use a real image, a texture native to the style, or one bold flat shape.", "Color → Purple-to-blue gradients"),
  "pure-bw": R("color", "medium", "Pure black text",
    "A tinted near-black (#141414–#1F1F1F or a brand-tinted ink) on an off-white ground.", "Color → Pure black on pure white"),
  "default-grays": R("color", "medium", "Stock Tailwind grey ramp",
    "Define tinted neutrals (bg, surface, text, muted, line) and use those names.", "Color → Pure black on pure white"),
  "many-accents": R("color", "medium", "A rainbow of accents",
    "One dominant colour, one accent with a stated job, tinted neutrals for the rest.", "Color → A rainbow of accents"),
  "dark-default": R("color", "medium", "Dark page not declared in DESIGN.md",
    "Decide light or dark from the brand; if dark is right, write it in DESIGN.md and use a tinted dark.", "Color → Dark mode as the default"),
  "template-sequence": R("layout", "medium", "The SaaS template section order",
    "Order sections for this business's visitor (a trade needs phone, prices, area, reviews first).", "Layout → The SaaS template sequence"),
  "all-centered": R("layout", "medium", "Everything centred",
    "Left-align most text; centre only short, symmetrical moments.", "Layout → Everything centred"),
  "nested-cards": R("layout", "medium", "Boxes inside boxes",
    "One container level; separate inner items with space or a rule, not another bordered box.", "Layout → Boxes in boxes"),
  "uniform-padding": R("layout", "medium", "Same padding on every section",
    "Vary section padding on purpose (tight list, airy statement, full-bleed image).", "Layout → Same padding on every section"),
  "default-card": R("components", "medium", "The default card",
    "Cards drawn in the style's language (rules, labels, image-led), or no card at all.", "Components → The default card"),
  "uniform-radius": R("components", "medium", "One default radius on everything",
    "Choose radii from the style (often 0, or one for panels and one for controls) and use them deliberately.", "Components → The default card"),
  "icon-grid": R("components", "medium", "Icon above every feature",
    "Numbered rows, an annotated diagram, a photo per point, or plain strong copy.", "Components → Icon above every feature"),
  "emoji-icons": R("components", "medium", "Emoji used as icons",
    "Remove them, or draw a small set of icons in the style's stroke and colour.", "Components → Icon above every feature"),
  glass: R("components", "low", "Glass blur as decoration",
    "Use blur only where content scrolls under something, with a near-opaque tint.", "Components → Glass as decoration"),
  "fake-proof": R("components", "high", "Placeholder logos, names or statistics",
    "Real proof with a source, proof the business controls (years, licences, guarantees), or an honest empty state.", "Components → Logo strips and fake proof"),
  "hero-pill": R("components", "medium", "Pill badge above the hero headline",
    "A dated announcement bar if there's real news; otherwise the style's eyebrow label or nothing.", "Components → The pill badge"),
  "hover-scale": R("components", "low", "Hover scale on everything",
    "Hover states that belong to the style (underline, fill, crop shift, arrow nudge).", "Components → Hover scale on everything"),
  "uniform-reveal": R("motion", "low", "One reveal animation on every block",
    "Animate fewer things with intent; let most sections simply be there.", "Motion → Everything fades up"),
  "bounce-ease": R("motion", "medium", "Bounce and elastic easing",
    "Ease-out for entrances (cubic-bezier(0.16, 1, 0.3, 1)); overshoot only in Playful Pop, on small things.", "Motion → Bounce and elastic"),
  "no-reduced-motion": R("motion", "high", "Motion without a reduced-motion path",
    "Wrap motion in @media (prefers-reduced-motion: no-preference) or add a reduce block; never hide content without JS.", "Motion → No reduced-motion path"),
  "ai-phrases": R("copy", "high", "Generated vocabulary",
    "Say the concrete thing: a fact, a number, a place, a price, a promise.", "Copy → Generated vocabulary"),
  "generic-headline": R("copy", "medium", "Interchangeable headline",
    "Swap test: if a competitor could use it unchanged, rewrite it with something only this business can say.", "Copy → Interchangeable headlines"),
  lorem: R("copy", "high", "Lorem ipsum or vague placeholder copy",
    "Realistic, specific draft copy at real length, listed as draft in BRIEF.md.", "Copy → Lorem ipsum"),
  "stock-visuals": R("imagery", "medium", "Stock or placeholder-service images",
    "Real photos of the business, or designed placeholders captioned with the intended shot.", "Imagery → Generic visuals"),
  "missing-alt": R("code", "high", "Images without alt text",
    "alt describing the image's purpose; alt=\"\" only for pure decoration.", "Code-level tells"),
  "no-focus": R("code", "high", "Focus outline removed without a replacement",
    ":focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }", "Code-level tells"),
  "transition-all": R("code", "low", "transition: all",
    "Transition the specific properties (color, background-color, transform, opacity).", "Code-level tells"),
  "z-index-wars": R("code", "low", "z-index arms race",
    "A small z-index scale as tokens (base, raised, overlay, modal).", "Code-level tells"),
  "inline-styles": R("code", "low", "Inline styles holding design values",
    "Move colours and sizes into tokens and classes.", "Code-level tells"),
  important: R("code", "low", "Many !important overrides",
    "Fix specificity at the source (layers, simpler selectors).", "Code-level tells"),
};
const WEIGHT = { high: 10, medium: 4, low: 1 };
const RANK = { low: 1, medium: 2, high: 3, never: 99 };

/* ------------------------------------------------------------------ args */
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i === -1 ? d : argv[i + 1]; };
if (flag("list-rules")) {
  for (const [id, r] of Object.entries(RULES)) console.log(`${r.severity.padEnd(7)} ${r.group.padEnd(11)} ${id.padEnd(18)} ${r.title}`);
  process.exit(0);
}
const valueFlags = new Set(["--only", "--fail-on"]);
const targets = argv.filter((a, i) => !a.startsWith("--") && !valueFlags.has(argv[i - 1]));
if (!targets.length || flag("help") || flag("h")) {
  console.log(readFileSync(new URL(import.meta.url)).toString().split("*/")[0]);
  process.exit(targets.length ? 0 : 2);
}
const only = opt("only", "") ? new Set(opt("only", "").split(",").map((s) => s.trim())) : null;
const failOn = opt("fail-on", "high");
const enabled = (id) => !only || only.has(id) || only.has(RULES[id].group);

/* ------------------------------------------------------------------ files */
const EXT = new Set([".html", ".htm", ".css", ".scss", ".sass", ".less", ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".vue", ".svelte", ".astro", ".md", ".mdx"]);
const MARKUP = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".mdx"]);
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", ".nuxt", ".svelte-kit", ".astro", ".vercel", ".netlify", ".turbo", ".cache", "coverage", ".atelier", ".claude", "vendor", ".output", ".idea", ".vscode"]);
const SKIP_FILES = new Set(["BRIEF.md", "DESIGN.md", "README.md", "CHANGELOG.md", "CLAUDE.md", "AGENTS.md", "LICENSE.md", "CONTRIBUTING.md", "PRODUCT.md"]);

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith(".") && SKIP_DIRS.has(name)) continue;
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    let s;
    try { s = statSync(p); } catch { continue; }
    if (s.isDirectory()) walk(p, out);
    else if (EXT.has(extname(name).toLowerCase()) && !SKIP_FILES.has(name) && !/\.min\.(js|css)$/.test(name) && !/\.d\.ts$/.test(name) && s.size < 1_500_000) out.push(p);
  }
  return out;
}

async function fetchTarget(url) {
  const files = [];
  const get = async (u) => { const r = await fetch(u, { headers: { "user-agent": "atelier-slop-check" } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.text(); };
  const html = await get(url);
  files.push({ path: url, text: html, ext: ".html" });
  const links = [...html.matchAll(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi)].map((m) => m[0].match(/href=["']([^"']+)["']/i)?.[1]).filter(Boolean);
  for (const href of links.slice(0, 12)) {
    try { const u = new URL(href, url).href; files.push({ path: u, text: await get(u), ext: ".css" }); } catch {}
  }
  return files;
}

/* ------------------------------------------------------------------ helpers */
const blank = (s) => s.replace(/[^\n]/g, " ");
const blankAll = (text, re) => text.replace(re, blank);
function blankLineComments(text) {
  // `//` comments, but not inside URLs (`https://`) or obvious strings
  return text.replace(/(^|[^:"'`\\\w])(\/\/[^\n]*)/g, (m, a, b) => a + blank(b));
}
function lineIndex(text) { const idx = [0]; for (let i = 0; i < text.length; i++) if (text[i] === "\n") idx.push(i + 1); return idx; }
function lineOf(idx, off) { let lo = 0, hi = idx.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (idx[mid] <= off) lo = mid; else hi = mid - 1; } return lo + 1; }
const snip = (s, n = 70) => { s = s.replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

/* colours */
const NAMED = { black: [0, 0, 0], white: [255, 255, 255], lime: [0, 255, 0], aqua: [0, 255, 255], cyan: [0, 255, 255], magenta: [255, 0, 255], fuchsia: [255, 0, 255], chartreuse: [127, 255, 0], lawngreen: [124, 252, 0], springgreen: [0, 255, 127], greenyellow: [173, 255, 47] };
function parseColor(str) {
  str = str.trim().toLowerCase();
  let m;
  if ((m = str.match(/^#([0-9a-f]{3,8})$/))) {
    let h = m[1];
    if (![3, 4, 6, 8].includes(h.length)) return null;
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  if ((m = str.match(/^rgba?\(([^)]*)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    if (p.length < 3 || p.some((x) => x.startsWith("var"))) return null;
    const ch = (x) => (x.endsWith("%") ? parseFloat(x) * 2.55 : parseFloat(x));
    return { r: ch(p[0]), g: ch(p[1]), b: ch(p[2]), a: p[3] ? (p[3].endsWith("%") ? parseFloat(p[3]) / 100 : parseFloat(p[3])) : 1 };
  }
  if ((m = str.match(/^hsla?\(([^)]*)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    if (p.length < 3 || p.some((x) => x.startsWith("var"))) return null;
    const h = parseFloat(p[0]), s = parseFloat(p[1]) / 100, l = parseFloat(p[2]) / 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255, a: p[3] ? parseFloat(p[3]) : 1 };
  }
  if ((m = str.match(/^oklch\(([^)]*)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    if (p.length < 3 || p.some((x) => x.startsWith("var"))) return null;
    const L = p[0].endsWith("%") ? parseFloat(p[0]) / 100 : parseFloat(p[0]);
    const C = parseFloat(p[1]), H = (parseFloat(p[2]) * Math.PI) / 180;
    const A = C * Math.cos(H), B = C * Math.sin(H);
    const l_ = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m_ = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s_ = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const lin = [4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_, -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_, -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_];
    const g = (x) => 255 * Math.max(0, Math.min(1, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
    return { r: g(lin[0]), g: g(lin[1]), b: g(lin[2]), a: p[3] ? parseFloat(p[3]) : 1 };
  }
  if (NAMED[str]) { const [r, g, b] = NAMED[str]; return { r, g, b, a: 1 }; }
  return null;
}
function hsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, s, l };
}
const lum = ({ r, g, b }) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const hex = ({ r, g, b }) => "#" + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
function isNeon(c) {
  if (!c || c.a < 0.35) return false;
  const { h, s, l } = hsl(c);
  return s >= 0.75 && l >= 0.42 && l <= 0.7 && ((h >= 68 && h <= 190) || (h >= 288 && h <= 326));
}
const isDark = (c) => c && c.a > 0.6 && lum(c) < 0.03;
const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch)\([^()]*\)/g;

/* tags (HTML, JSX, Vue, Svelte, Astro) */
const TAG_RE = /<(\/?)([A-Za-z][\w.:-]*)((?:[^>"'{}]|"[^"]*"|'[^']*'|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*?)(\/?)>/g;
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr", "image"]);
function parseTags(text) {
  const out = [], stack = [];
  TAG_RE.lastIndex = 0;
  let m;
  while ((m = TAG_RE.exec(text))) {
    const [, close, name, attrs, selfClose] = m;
    if (close) { for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; } continue; }
    const el = { name, lname: name.toLowerCase(), attrs, start: m.index, end: TAG_RE.lastIndex, parent: stack[stack.length - 1] || null };
    out.push(el);
    if (!selfClose && !VOID.has(el.lname)) stack.push(el);
  }
  return out;
}
const classOf = (attrs) => {
  const m = attrs.match(/\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\}|\{\s*`([^`]*)`\s*\})/);
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4] ?? "") : "";
};
const innerText = (text, el) => {
  const close = text.indexOf(`</${el.name}`, el.end);
  const raw = text.slice(el.end, close === -1 ? el.end + 300 : Math.min(close, el.end + 600));
  return raw.replace(/<[^>]*>/g, " ").replace(/\{[^{}]*\}/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
};

/* ------------------------------------------------------------------ DESIGN.md */
function findDesign(starts) {
  for (const s of starts) {
    let d = s;
    for (let i = 0; i < 4 && d; i++) {
      const p = join(d, "DESIGN.md");
      if (existsSync(p)) return p;
      const up = dirname(d);
      if (up === d) break;
      d = up;
    }
  }
  return null;
}

/* ------------------------------------------------------------------ copy patterns */
const PHRASES = [
  [/\belevat(?:e|es|ed|ing) (?:your|the|our|every|everyday|you)\b/i, "high"], [/\bseamless(?:ly)?\b/i, "high"], [/\bunleash(?:es|ed|ing)?\b/i, "high"],
  [/\bempower(?:s|ed|ing|ment)?\b/i, "high"], [/\brevolutioni[sz](?:e|es|ed|ing)\b/i, "high"], [/\bcutting[- ]edge\b/i, "high"],
  [/\bgame[- ]?chang(?:er|ers|ing)\b/i, "high"], [/\bdelv(?:e|es|ing)\b/i, "high"], [/\bsupercharg(?:e|es|ed|ing)\b/i, "high"],
  [/\beffortless(?:ly)?\b/i, "high"], [/\bnext[- ]level\b/i, "high"], [/\bworld[- ]class\b/i, "high"], [/\bstate[- ]of[- ]the[- ]art\b/i, "high"],
  [/\b(?:innovative|tailored|bespoke digital|end-to-end) solutions?\b/i, "high"], [/\btoday'?s fast[- ]paced\b/i, "high"],
  [/\ball[- ]in[- ]one (?:solution|platform)\b/i, "high"], [/\blook no further\b/i, "high"], [/\bwe'?ve got you covered\b/i, "high"],
  [/\bit'?s not just (?:a |an |about )?[\w\s'-]{1,30}[,;—–-]+ it'?s\b/i, "high"], [/\btransform(?:s|ing)? your\b/i, "high"],
  [/\bunlock (?:your|the|new|a)\b/i, "high"], [/\btestament to\b/i, "high"], [/\btapestry\b/i, "high"], [/\brealm of\b/i, "high"],
  [/\b(?:digital|business|competitive|ever[- ]changing|evolving|modern|tech) landscape\b/i, "high"], [/\bunparalleled\b/i, "high"],
  [/\bembark on\b/i, "high"], [/\bharness(?:es|ing)? (?:the|your)\b/i, "high"],
  [/\bleverag(?:e|es|ed|ing)\b/i, "medium"], [/\brobust\b/i, "medium"], [/\bstreamlin(?:e|ed|es|ing)\b/i, "medium"],
  [/\b(?:your|our|the) (?:[\w-]+ )?journey\b/i, "medium"], [/\bwhether you'?re (?:a |an )?[\w\s-]{1,30} or\b/i, "medium"],
  [/\bsolutions\b/i, "medium"], [/\bdive (?:in|into)\b/i, "medium"], [/\bcurated\b/i, "medium"],
];
const GENERIC_HEADLINES = [
  /\b(?:building|shaping|creating|designing|crafting|powering) the future of\b/i, /\byour (?:trusted |reliable |one-stop )?partner (?:in|for)\b/i,
  /\bquality (?:you can trust|that lasts)\b/i, /^welcome to\b/i, /\b(?:solutions|results) that (?:matter|work|deliver)\b/i,
  /\bwhere (?:innovation|quality|excellence|creativity) meets\b/i, /\b(?:excellence|innovation) in every\b/i, /\bmade (?:simple|easy)\.?$/i,
  /\b(?:redefined|reimagined)\.?$/i, /^(?:fast|simple|easy|powerful|reliable|affordable|modern|secure|smart)[,.]? (?:[\w-]+[,.]? )?(?:and|&) (?:fast|simple|easy|powerful|reliable|affordable|modern|secure|scalable|smart)\.?$/i,
  /\bthe (?:only|last) [\w\s]{1,20} you'?ll ever need\b/i, /\bwe (?:are|'re) passionate about\b/i,
];
const LOREM = /lorem ipsum|dolor sit amet|consectetur adipiscing|\byour (?:text|content|headline|title|tagline|description|copy) (?:goes )?here\b|\[(?:business|company|client|brand) name\]/i;
const LOREM_SHORT = /\bfeature (?:one|two|three|four|[1-9])\b|\bplaceholder (?:text|copy|title|heading)\b|\bsample (?:text|copy|title|heading)\b|\b(?:heading|title|subtitle) (?:goes )?here\b/i;
const FAKE_PROOF = [
  [/\b(?:acme(?: corp| inc)?|globex|initech|umbrella corp|logoipsum|company [abc123]|(?:your |client )?logo here|logo placeholder|logo ?[1-9])\b/i, "high", "placeholder company or logo"],
  [/\b(?:john|jane) (?:doe|smith)\b/i, "high", "placeholder person"],
  [/\btrusted by (?:\d[\d,.]*\s?[km+]?|thousands|millions|over|leading|top|teams|companies|businesses|brands)\b/i, "medium", "'trusted by' claim"],
  [/\b(?:loved|used) by (?:\d[\d,.]*\s?[km+]?|thousands|millions|over)\b/i, "medium", "popularity claim"],
  [/\b\d{1,3}(?:,\d{3})+\+/, "medium", "round big-number stat"], [/\b\d+(?:\.\d)?[kKmM]\+/, "medium", "round big-number stat"], [/\b99\.9+%/, "medium", "uptime-style stat"],
];
const ARCADE_FONTS = ["press start 2p", "vt323", "orbitron", "audiowide", "silkscreen", "share tech mono", "share tech", "major mono display", "russo one", "oxanium", "chakra petch", "monoton", "pixelify sans", "tiny5", "jersey 10", "micro 5", "rubik glitch", "bungee outline", "nova square", "iceland", "electrolize", "black ops one", "zen dots", "turret road"];
const GENERIC_FAMILIES = new Set(["serif", "sans-serif", "monospace", "system-ui", "ui-sans-serif", "ui-serif", "ui-monospace", "ui-rounded", "cursive", "fantasy", "-apple-system", "blinkmacsystemfont", "inherit", "initial", "unset", "math", "emoji"]);

/* ------------------------------------------------------------------ state */
const hits = new Map();
function add(rule, file, line, detail, sev) {
  if (!enabled(rule)) return;
  const list = hits.get(rule) || [];
  if (list.some((h) => h.file === file && h.line === line && h.detail === detail)) return;
  list.push({ file, line, detail, sev: sev || RULES[rule].severity });
  hits.set(rule, list);
}
const P = { fonts: new Map(), sizes: [], neon: [], dark: [], rootDark: [], tw: new Map(), centered: 0, headings: 0, hues: new Map(), radiusTw: new Map(), radiusCss: new Map(),
  motion: [], reduce: false, outlineNone: [], focusReplace: false, textWrap: false, revealMarkers: new Map(), grays: 0, grayHex: 0, blackText: [], twChroma: new Map(), emoji: [] };
const twCount = (k, n = 1) => P.tw.set(k, (P.tw.get(k) || 0) + n);

/* ------------------------------------------------------------------ per file */
function analyse(file, text, ext) {
  const rel = file.startsWith("http") ? file : relative(process.cwd(), file) || basename(file);
  const idx = lineIndex(text);
  const L = (off) => lineOf(idx, off);
  const markup = MARKUP.has(ext), isDoc = ext === ".md" || ext === ".mdx", isStyle = [".css", ".scss", ".sass", ".less"].includes(ext);
  let clean = text;
  if (markup || ext === ".md") clean = blankAll(clean, /<!--[\s\S]*?-->/g);
  if (!isDoc || ext === ".mdx") clean = blankAll(clean, /\/\*[\s\S]*?\*\//g);
  if ([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".astro", ".vue", ".svelte", ".mdx", ".scss", ".less"].includes(ext)) clean = blankLineComments(clean);
  const codeish = !isDoc || ext === ".mdx";

  if (codeish) {
    /* ---- colours */
    for (const m of clean.matchAll(COLOR_RE)) {
      const before = clean.slice(Math.max(0, m.index - 8), m.index);
      if (/href=["']?$|id=["']?$|to=["']?$|url\(["']?$|&$/.test(before)) continue;
      const c = parseColor(m[0]);
      if (!c) continue;
      const lineStart = clean.lastIndexOf("\n", m.index) + 1;
      const ctx = clean.slice(lineStart, m.index);
      const prop = (ctx.match(/([\w-]+)\s*[:=]\s*[^:;=]*$/) || [])[1]?.toLowerCase() || "";
      if (isNeon(c)) P.neon.push({ file: rel, line: L(m.index), value: m[0], c, prop });
      if (isDark(c) && /background|^bg|-bg$|^--bg|ground|canvas|^--color-(?:bg|background|base|page)|surface|backdrop/.test(prop)) P.dark.push({ file: rel, line: L(m.index), value: m[0] });
      if (/^(color|--color-text|--text|--foreground|--color-fg)$/.test(prop) && lum(c) === 0 && c.a === 1) P.blackText.push({ file: rel, line: L(m.index) });
      const { h, s, l } = hsl(c);
      if (s >= 0.45 && l >= 0.25 && l <= 0.8 && c.a > 0.5) {
        const key = hex(c);
        if (!P.hues.has(key)) P.hues.set(key, { h, file: rel, line: L(m.index) });
      }
      if (["#6b7280", "#9ca3af", "#374151", "#1f2937", "#111827", "#e5e7eb", "#f3f4f6", "#d1d5db", "#4b5563", "#f9fafb", "#64748b", "#94a3b8", "#334155", "#1e293b", "#0f172a", "#e2e8f0", "#f1f5f9", "#cbd5e1", "#71717a", "#a1a1aa", "#3f3f46", "#27272a", "#18181b", "#e4e4e7", "#f4f4f5"].includes(m[0].toLowerCase())) P.grayHex++;
    }
    for (const m of clean.matchAll(/(?:^|[\s;{"'`])color\s*:\s*(?:black|#000(?:000)?)\b/gim)) P.blackText.push({ file: rel, line: L(m.index) });

    /* root background */
    for (const m of clean.matchAll(/(?:^|[}\s,])(html|body|:root)\b[^{};]*\{([^{}]*)\}/g)) {
      const bg = m[2].match(/(?:background(?:-color)?|--color-bg|--bg|--background)\s*:\s*([^;]+)/i);
      if (bg) { const c = parseColor(bg[1].trim().split(/\s+/)[0]); if (isDark(c)) P.rootDark.push({ file: rel, line: L(m.index), value: bg[1].trim() }); }
    }
    for (const m of clean.matchAll(/<(?:body|html)\b[^>]*class(?:Name)?=["'{`][^"'`}]*\b(bg-(?:black|(?:gray|zinc|neutral|slate|stone)-(?:900|950))|dark)\b/g)) P.rootDark.push({ file: rel, line: L(m.index), value: m[1] });

    /* ---- glow */
    for (const m of clean.matchAll(/(text-shadow|box-shadow|textShadow|boxShadow)\s*:\s*["'`]?([^;{}\n"'`]+)/g)) {
      const isText = /text/i.test(m[1]);
      const layers = m[2].split(/,(?![^(]*\))/);
      for (const layer of layers) {
        if (/\binset\b/.test(layer)) continue;
        const colStr = (layer.match(COLOR_RE) || [])[0];
        const c = colStr ? parseColor(colStr) : null;
        const nums = layer.replace(COLOR_RE, " ").match(/-?\d*\.?\d+(?:px|rem|em)?/g) || [];
        const px = nums.map((n) => (n.endsWith("rem") || n.endsWith("em") ? parseFloat(n) * 16 : parseFloat(n)));
        if (px.length < 2 || !c) continue;
        const [ox, oy, blur = 0] = px;
        const { s, l } = hsl(c);
        const coloured = (s >= 0.4 && l >= 0.3 && c.a >= 0.25) || isNeon(c);
        if (Math.abs(ox) <= 2 && Math.abs(oy) <= 2 && blur >= (isText ? 3 : 8) && coloured) add("glow", rel, L(m.index), `${m[1]}: ${snip(m[2], 50)}`);
      }
    }
    for (const m of clean.matchAll(/drop-shadow\(\s*0(?:px)?\s+0(?:px)?\s+(\d+)px\s+([^)]*\)?)\)/g)) {
      const c = parseColor((m[2].match(COLOR_RE) || [m[2]])[0]);
      if (+m[1] >= 6 && c && hsl(c).s >= 0.4) add("glow", rel, L(m.index), snip(m[0], 50));
    }
    for (const m of clean.matchAll(/\b(?:shadow|drop-shadow|text-shadow)-\[0_0_(\d+)px[^\]]*\]/g)) {
      const c = parseColor((m[0].match(COLOR_RE) || [""])[0]);
      if (+m[1] >= 6 && (!c || hsl(c).s >= 0.4)) add("glow", rel, L(m.index), m[0]);
    }
    for (const m of clean.matchAll(/\bshadow-(?:lime|green|emerald|cyan|teal|fuchsia|purple|violet|pink|sky|blue|indigo)-\d{3}(?:\/\d+)?\b/g)) add("glow", rel, L(m.index), m[0]);

    /* ---- neon via Tailwind classes, dark grounds via Tailwind */
    for (const m of clean.matchAll(/\b(?:text|bg|border|fill|stroke|from|via|to|decoration|outline|ring|caret|accent)-(lime|green|emerald|cyan|fuchsia)-(300|400|500)\b/g))
      P.neon.push({ file: rel, line: L(m.index), value: m[0], prop: "tailwind" });
    for (const m of clean.matchAll(/\b(?:text|bg|border|fill|stroke|from|via|to)-\[(#[0-9a-fA-F]{3,8})\]/g)) {
      const c = parseColor(m[1]);
      if (/^bg/.test(m[0]) && isDark(c)) P.dark.push({ file: rel, line: L(m.index), value: m[0] });
    }
    for (const m of clean.matchAll(/\bbg-(?:black|(?:gray|zinc|neutral|slate|stone)-950)\b/g)) P.dark.push({ file: rel, line: L(m.index), value: m[0] });

    /* ---- fonts */
    const addFont = (name, off, how) => {
      name = name.replace(/["']/g, "").replace(/\+/g, " ").replace(/_/g, " ").trim();
      if (!name || name.startsWith("var(") || name.startsWith("$") || GENERIC_FAMILIES.has(name.toLowerCase())) return;
      const key = name.toLowerCase();
      if (!P.fonts.has(key)) P.fonts.set(key, { name, file: rel, line: L(off), how });
      if (ARCADE_FONTS.includes(key)) add("arcade-font", rel, L(off), name);
    };
    for (const m of clean.matchAll(/(?:font-family|fontFamily|--font-[\w-]+)\s*:\s*\[?\s*["'`]?([^;,{}\n\]]+)/g)) {
      const first = m[1].split(",")[0];
      if (/^\s*var\(|^\s*inherit/.test(first)) continue;
      addFont(first, m.index, "css");
    }
    for (const m of clean.matchAll(/fonts\.googleapis\.com\/css2?\?[^"'\s)>]+/g)) {
      for (const f of m[0].matchAll(/family=([^:&|"']+)/g)) addFont(decodeURIComponent(f[1]), m.index, "google");
      const v1 = m[0].match(/css\?family=([^&"']+)/);
      if (v1) for (const f of v1[1].split("|")) addFont(decodeURIComponent(f.split(":")[0]), m.index, "google");
    }
    for (const m of clean.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g)) for (const n of m[1].split(",")) addFont(n.split(/\s+as\s+/)[0], m.index, "next/font");
    for (const m of clean.matchAll(/["']@fontsource(?:-variable)?\/([\w-]+)/g)) addFont(m[1].replace(/-/g, " "), m.index, "fontsource");

    /* ---- sizes */
    const toPx = (v) => {
      v = v.trim();
      let m;
      if ((m = v.match(/^clamp\((.*)\)$/))) { const parts = m[1].split(/,(?![^(]*\))/); return toPx(parts[parts.length - 1]); }
      if ((m = v.match(/^(?:max)\((.*)\)$/))) return Math.max(...m[1].split(/,(?![^(]*\))/).map(toPx).filter((x) => !isNaN(x)));
      if ((m = v.match(/^(?:min)\((.*)\)$/))) return Math.min(...m[1].split(/,(?![^(]*\))/).map(toPx).filter((x) => !isNaN(x)));
      if ((m = v.match(/^(-?\d*\.?\d+)(px|rem|em|vw|pt)?$/))) { const n = parseFloat(m[1]); return m[2] === "rem" || m[2] === "em" ? n * 16 : m[2] === "vw" ? n * 14.4 : m[2] === "pt" ? n * 1.333 : n; }
      if ((m = v.match(/^calc\((.*)\)$/))) { const n = m[1].match(/(\d*\.?\d+)(rem|px)/g); return n ? Math.max(...n.map(toPx)) : NaN; }
      return NaN;
    };
    for (const m of clean.matchAll(/(?:font-size|fontSize|--(?:step|text|fs|font-size|size)-(?:hero|display|h1|xxl|[3-9]xl|[4-9]|jumbo|giant|mega)[\w-]*)\s*:\s*["'`]?([^;"'`}\n]+)/g)) {
      const px = toPx(m[1].replace(/!important/, ""));
      if (!isNaN(px) && px > 0 && px < 600) P.sizes.push(px);
    }
    const TW = { "5xl": 48, "6xl": 60, "7xl": 72, "8xl": 96, "9xl": 128, "4xl": 36, "3xl": 30, "2xl": 24, xl: 20 };
    for (const m of clean.matchAll(/\btext-(xl|[2-9]xl)\b/g)) P.sizes.push(TW[m[1]]);
    for (const m of clean.matchAll(/\btext-\[([^\]]+)\]/g)) { const px = toPx(m[1].replace(/_/g, " ")); if (!isNaN(px) && px > 8) P.sizes.push(px); }
    if (/\btext-hero\b/.test(clean)) P.sizes.push(64);

    /* ---- typography: gradient text, text-wrap */
    for (const m of clean.matchAll(/(?:-webkit-)?background-clip\s*:\s*text|backgroundClip\s*:\s*["']text|\bbg-clip-text\b/g)) add("gradient-text", rel, L(m.index), snip(m[0]));
    if (/text-wrap\s*:\s*(balance|pretty)|textWrap|\btext-(balance|pretty)\b/.test(clean)) P.textWrap = true;

    /* ---- crt and terminal effects */
    for (const m of clean.matchAll(/(?:class(?:Name)?=["'{`][^"'`}]*|@keyframes\s+|\.|id=["'])\b([\w-]*(?:scan-?lines?|crt|glitch|matrix-?rain|rgb-?split|chromatic-?aberration|terminal-?cursor|typewriter-?cursor|blink-?caret)[\w-]*)/gi))
      add("crt-effects", rel, L(m.index), m[1]);

    /* ---- purple gradients and blobs */
    for (const m of clean.matchAll(/(?:linear|radial|conic)-gradient\(((?:[^()]|\([^()]*\))*)\)/g)) {
      const cols = (m[1].match(COLOR_RE) || []).map(parseColor).filter(Boolean).map(hsl).filter((x) => x.s >= 0.35 && x.l >= 0.2 && x.l <= 0.8);
      const purple = cols.some((x) => x.h >= 245 && x.h <= 300);
      const partner = cols.some((x) => (x.h >= 190 && x.h <= 345) && !(x.h >= 245 && x.h <= 300)) || cols.filter((x) => x.h >= 245 && x.h <= 300).length >= 2;
      if (purple && partner) add("purple-gradient", rel, L(m.index), snip(m[0], 60));
    }
    if (/#667eea|#764ba2/i.test(clean)) add("purple-gradient", rel, L(clean.search(/#667eea|#764ba2/i)), "#667eea → #764ba2");
    for (const m of clean.matchAll(/\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*`([^`]*)`)/g)) {
      const cls = m[1] ?? m[2] ?? m[3] ?? "";
      if (/\bfrom-(?:indigo|violet|purple|fuchsia)-\d+/.test(cls) && /\b(?:via|to)-(?:blue|purple|pink|violet|indigo|fuchsia|cyan|sky)-\d+/.test(cls)) add("purple-gradient", rel, L(m.index), snip(cls.match(/from-\S+.*?(?:to-\S+)/)?.[0] || cls, 60));
      if (/\bblur-(?:2xl|3xl|\[\d{2,}px\])/.test(cls) && /\brounded-full\b/.test(cls) && /\b(?:bg|from)-/.test(cls)) add("gradient-blob", rel, L(m.index), snip(cls, 60));
      if (/\brounded-(?:lg|xl|2xl|3xl)\b/.test(cls) && /\bshadow(?:-sm|-md|-lg|-xl)?\b/.test(cls) && /\bp-(?:4|5|6|8)\b/.test(cls) && /\bbg-white\b|\bbg-card\b|\bborder\b/.test(cls)) twCount("default-card");
      if (/\btext-center\b/.test(cls)) P.centered++;
    }
    for (const m of clean.matchAll(/\{[^{}]*filter\s*:\s*blur\((\d+)px\)[^{}]*\}/g)) if (+m[1] >= 40 && /border-radius\s*:\s*(?:50%|9999px|999px|100%)|gradient/.test(m[0])) add("gradient-blob", rel, L(m.index), `filter: blur(${m[1]}px)`);
    P.centered += (clean.match(/text-align\s*:\s*center/g) || []).length;

    /* ---- greys, chroma, radius */
    for (const m of clean.matchAll(/\b(?:text|bg|border|divide|ring|fill|stroke)-(gray|slate|zinc|neutral)-\d{2,3}\b/g)) P.grays++;
    for (const m of clean.matchAll(/\b(?:text|bg|border|ring|fill|stroke|from|to|via)-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g)) P.twChroma.set(m[1], (P.twChroma.get(m[1]) || 0) + 1);
    for (const m of clean.matchAll(/\b(rounded(?:-(?:sm|md|lg|xl|2xl|3xl|\[[^\]]+\]))?)(?=[\s"'`])/g)) P.radiusTw.set(m[1], (P.radiusTw.get(m[1]) || 0) + 1);
    for (const m of clean.matchAll(/border-radius\s*:\s*([\d.]+(?:px|rem))\s*;/g)) P.radiusCss.set(m[1], (P.radiusCss.get(m[1]) || 0) + 1);
    for (const m of clean.matchAll(/\btext-black\b/g)) P.blackText.push({ file: rel, line: L(m.index) });

    /* ---- components */
    let gl = 0; for (const m of clean.matchAll(/backdrop-filter\s*:\s*blur|backdropFilter|\bbackdrop-blur(?:-\w+)?\b/g)) if (++gl <= 6) twCount("glass", 1), (gl === 1 && P.glassAt == null) && (P.glassAt = { file: rel, line: L(m.index) });
    for (const m of clean.matchAll(/\bhover:scale-1(?:0[5-9]|[1-9]\d)\b|:hover[^{]*\{[^}]*scale\((?:1\.0[5-9]|1\.[1-9])/g)) { twCount("hover-scale"); P.hoverAt ??= { file: rel, line: L(m.index) }; }

    /* ---- motion */
    if (/@keyframes\b|animation\s*:\s*(?!none)[\w-]|\banimate-(?!none\b)[a-z][\w-]*|\bgsap\b|framer-motion|from\s+["']motion(?:\/react)?["']|data-aos|IntersectionObserver|scroll-behavior\s*:\s*smooth|\bscroll-smooth\b|ScrollTrigger|@react-spring|\blenis\b|\.animate\(\s*\[/.test(clean)) P.motion.push(rel);
    if (/prefers-reduced-motion|motion-reduce:|motion-safe:|useReducedMotion|reducedMotion|matchMedia\([^)]*reduce/.test(clean)) P.reduce = true;
    for (const m of clean.matchAll(/\banimate-bounce\b|@keyframes\s+(?:bounce|elastic|wobble|jello|rubber-?band|boing)\w*|ease-?out-?back|ease-?in-?out-?back|easeOutBack|easeOutElastic|easeOutBounce|back\.out|elastic\.out|bounce\.out/gi)) add("bounce-ease", rel, L(m.index), m[0]);
    for (const m of clean.matchAll(/cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/g)) {
      const y1 = +m[2], y2 = +m[4];
      if (y1 < -0.1 || y2 > 1.15 || y1 > 1.3) P.beziers = [...(P.beziers || []), { file: rel, line: L(m.index), value: m[0].replace(/\s+/g, "") }];
    }
    for (const m of clean.matchAll(/data-aos=|\b(?:fade-?up|fade-?in-?up|animate-on-scroll|scroll-reveal|reveal-on-scroll|js-reveal)\b|<Reveal\b|<FadeIn\b|<motion\.\w+[^>]*whileInView/g)) {
      const k = m[0].replace(/[=<]/g, "").split(/\s/)[0]; P.revealMarkers.set(k, (P.revealMarkers.get(k) || 0) + 1);
    }

    /* ---- code */
    for (const m of clean.matchAll(/outline\s*:\s*(?:none|0)\b|\boutline-none\b|outlineStyle\s*:\s*["']none/g)) P.outlineNone.push({ file: rel, line: L(m.index) });
    if (/:focus-visible|focus-visible:|:focus\s*(?:,[^{]*)?\{[^}]*(?:outline|box-shadow|border|text-decoration)|focus:(?:ring|outline|border|shadow|underline)|focus-within:|:focus-within/.test(clean)) P.focusReplace = true;
    let ta = 0; for (const m of clean.matchAll(/transition\s*:\s*all\b|transition-property\s*:\s*all|\btransition-all\b/g)) if (++ta === 3) add("transition-all", rel, L(m.index), `${ta}+ in this file`);
    for (const m of clean.matchAll(/z-index\s*:\s*(\d{3,})|\bz-\[(\d{3,})\]|zIndex\s*:\s*(\d{3,})/g)) if (+(m[1] || m[2] || m[3]) >= 999) add("z-index-wars", rel, L(m.index), m[0]);
    const noReduce = clean.replace(/@media[^{]*prefers-reduced-motion[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, blank);
    const imp = (noReduce.match(/!important/g) || []).length;
    if (imp >= 5) add("important", rel, L(noReduce.indexOf("!important")), `${imp} in this file`);
    const inl = [...clean.matchAll(/\bstyle\s*=\s*(?:"[^"]*(?:color|background|font-size|#[0-9a-f]{3})[^"]*"|\{\{[^}]*(?:color|background|fontSize|#[0-9a-f]{3})[^}]*\}\})/gi)];
    if (inl.length >= 5) add("inline-styles", rel, L(inl[0].index), `${inl.length} in this file`);

    /* ---- imagery */
    for (const m of clean.matchAll(/(?:images\.unsplash\.com|source\.unsplash\.com|unsplash\.com\/photos|pexels\.com|pixabay\.com|shutterstock|istockphoto|gettyimages|freepik)[^\s"'`)]*/g)) add("stock-visuals", rel, L(m.index), `stock: ${snip(m[0], 50)}`);
    for (const m of clean.matchAll(/(?:placehold\.co|placeholder\.com|via\.placeholder|picsum\.photos|dummyimage\.com|placekitten|loremflickr|fakeimg\.pl)[^\s"'`)]*/g)) add("stock-visuals", rel, L(m.index), `placeholder service: ${snip(m[0], 50)}`);

    /* ---- icon libraries */
    let icons = 0;
    for (const m of clean.matchAll(/import\s*\{([^}]+)\}\s*from\s*["'](?:lucide-react|lucide-vue-next|@heroicons\/react[^"']*|react-icons[^"']*|@phosphor-icons\/react|@tabler\/icons-react|@radix-ui\/react-icons)["']/g)) icons += m[1].split(",").filter((s) => s.trim()).length;
    icons += (clean.match(/data-lucide=|<i\s+class=["'](?:fa[srlb]?|fa-solid|fa-regular|bi|ri|material-icons)\b|<iconify-icon\b/g) || []).length;
    if (icons >= 4 && /grid-cols-(?:3|4)\b|grid-template-columns\s*:\s*repeat\(\s*(?:3|4|auto-fit|auto-fill)/.test(clean)) add("icon-grid", rel, 1, `${icons} icons with a 3–4 column grid`);
  }

  /* ---- markup structure */
  if (markup) {
    const forTags = blankAll(blankAll(clean, /<script\b[\s\S]*?<\/script>/gi), /<style\b[\s\S]*?<\/style>/gi);
    const tags = parseTags(forTags);
    const isCard = (el) => {
      if (/card/i.test(el.name) && /^[A-Z]/.test(el.name)) return true;
      const c = classOf(el.attrs);
      // a class token that *is* a card ("card", "price-card"), not a BEM part of one ("card-note", "card__body")
      return c.split(/\s+/).some((t) => /^(?:[\w]+-)*card$/.test(t)) || (/\brounded(?:-(?:sm|md|lg|xl|2xl|3xl))?\b/.test(c) && /\b(?:border|shadow(?:-\w+)?|ring-\d)\b/.test(c) && /\bp[xy]?-\d/.test(c));
    };
    let nested = 0;
    const firstH1 = tags.find((t) => t.lname === "h1");
    const sectionSigs = [];
    const seq = [];
    const canon = (s) => (/hero/i.test(s) ? "hero" : /logo|trusted|clients|partners/i.test(s) ? "logos" : /feature|benefit/i.test(s) ? "features" : /testimonial|review/i.test(s) ? "testimonials" : /pricing|plans/i.test(s) ? "pricing" : /faq/i.test(s) ? "faq" : /\bcta\b|call-to-action|^CTA/i.test(s) ? "cta" : null);
    for (const el of tags) {
      if (isCard(el)) { for (let p = el.parent; p; p = p.parent) if (isCard(p)) { nested++; if (nested <= 3) add("nested-cards", rel, L(el.start), `<${el.name}> inside <${p.name}>`); break; } }
      if (/^h[1-3]$/.test(el.lname)) {
        P.headings++;
        const t = innerText(forTags, el);
        const words = t.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w));
        if (words.length >= 4 && t !== t.toUpperCase()) {
          const big = words.filter((w) => w.length > 3);
          if (big.length >= 3 && big.filter((w) => /^[A-Z]/.test(w)).length / big.length >= 0.85) add("title-case", rel, L(el.start), snip(t, 60));
        }
        if (el.lname !== "h3") for (const re of GENERIC_HEADLINES) if (re.test(t)) { add("generic-headline", rel, L(el.start), snip(t, 60)); break; }
      }
      if ((el.lname === "img" || el.name === "Image") && !/\balt\s*=/.test(el.attrs) && !/\{\s*\.\.\./.test(el.attrs)) add("missing-alt", rel, L(el.start), snip(`<${el.name}${el.attrs.slice(0, 50)}`, 60));
      if (el.lname === "section" || el.name === "Section") {
        const sig = classOf(el.attrs).split(/\s+/).filter((c) => /^(?:[a-z0-9]+:)*(?:py|pt|pb|p)-/.test(c)).sort().join(" ");
        if (sig) sectionSigs.push(sig);
      }
      const id = (el.attrs.match(/\bid\s*=\s*["']([^"']+)/) || [])[1];
      const k = canon(/^[A-Z]/.test(el.name) ? el.name : id || "");
      if (k && seq[seq.length - 1] !== k && !seq.includes(k)) seq.push(k);
      if (firstH1 && el.start < firstH1.start && firstH1.start - el.start < 1500) {
        const c = classOf(el.attrs);
        if (/\brounded-full\b/.test(c) && /\b(?:text-xs|text-sm|px-3|px-2\.5|py-1)\b/.test(c)) {
          const t = innerText(forTags, el);
          if (/\b(?:new|introducing|now (?:live|available|open)|beta|announcing|launch)\b|[\u{2728}\u{1F389}\u{1F680}]/iu.test(t) && t.length < 80) add("hero-pill", rel, L(el.start), snip(t, 50));
        }
      }
    }
    if (sectionSigs.length >= 4 && new Set(sectionSigs).size === 1) add("uniform-padding", rel, 1, `${sectionSigs.length} sections all "${sectionSigs[0]}"`);
    const order = ["hero", "logos", "features", "testimonials", "pricing", "faq", "cta"];
    const lcs = seq.filter((k, i) => order.indexOf(k) > Math.max(-1, ...seq.slice(0, i).map((x) => order.indexOf(x)))).length;
    if (seq.includes("hero") && lcs >= 4) add("template-sequence", rel, 1, seq.join(" → "));
  }

  /* ---- copy */
  const chunks = [];
  if (markup || isDoc) {
    let t = markup ? blankAll(blankAll(clean, /<script\b[\s\S]*?<\/script>/gi), /<style\b[\s\S]*?<\/style>/gi) : clean;
    if (isDoc) t = blankAll(t, /```[\s\S]*?```/g);
    if (markup) {
      for (const m of t.matchAll(/>([^<>]+)</g)) if (/\S/.test(m[1])) chunks.push({ s: m[1].replace(/\{[^{}]*\}/g, (x) => blank(x)), off: m.index + 1 });
      for (const m of t.matchAll(/\b(?:alt|title|aria-label|placeholder|content|label|heading|subtitle|description|tagline|headline|eyebrow|cta)\s*=\s*(?:"([^"]{3,})"|'([^']{3,})')/g)) chunks.push({ s: m[1] ?? m[2], off: m.index });
    } else chunks.push({ s: t, off: 0 });
  }
  if (codeish && !isStyle) {
    for (const m of clean.matchAll(/(["'`])((?:(?!\1)[^\\\n]|\\.){12,400})\1/g)) {
      const s = m[2];
      if (!/\s\S+\s/.test(s) || /^(?:https?:|\/|\.\/|@|[\w-]+\/[\w-]+)/.test(s) || /\${/.test(s) && s.length < 20) continue;
      const toks = s.split(/\s+/);
      if (toks.filter((x) => /[-:[\]/]/.test(x) || /^[a-z]+-\d/.test(x)).length / toks.length > 0.4) continue; // class strings
      chunks.push({ s, off: m.index });
    }
  }
  for (const { s, off } of chunks) {
    for (const [re, sev] of PHRASES) { const m = s.match(re); if (m) add("ai-phrases", rel, L(off + (m.index || 0)), `"${m[0]}" in "${snip(s, 60)}"`, sev); }
    const lo = s.match(LOREM); if (lo) add("lorem", rel, L(off + (lo.index || 0)), snip(lo[0], 40));
    // "Placeholder text" or "Feature one" *as* the copy, not a sentence that mentions placeholder text
    const lo2 = s.trim().length <= 40 && s.match(LOREM_SHORT); if (lo2) add("lorem", rel, L(off + (lo2.index || 0)), snip(lo2[0], 40));
    for (const [re, sev, what] of FAKE_PROOF) { const m = s.match(re); if (m) add("fake-proof", rel, L(off + (m.index || 0)), `${what}: "${m[0]}"`, sev); }
    if (markup) for (const m of s.matchAll(/[\u{1F300}-\u{1FAFF}\u{2728}\u{26A1}\u{2705}\u{2B50}\u{2764}]/gu)) P.emoji.push({ file: rel, line: L(off + m.index), ch: m[0] });
  }
}

/* ------------------------------------------------------------------ run */
const files = [];
const starts = [];
for (const t of targets) {
  if (/^https?:\/\//i.test(t)) { try { files.push(...(await fetchTarget(t))); } catch (e) { console.error(`Could not fetch ${t}: ${e.message}`); process.exit(2); } continue; }
  const abs = resolve(t);
  if (!existsSync(abs)) { console.error(`Not found: ${t}`); process.exit(2); }
  const st = statSync(abs);
  starts.push(st.isDirectory() ? abs : dirname(abs));
  for (const f of st.isDirectory() ? walk(abs, []) : [abs]) files.push({ path: f, text: readFileSync(f, "utf8"), ext: extname(f).toLowerCase() });
}
starts.push(process.cwd());
const designPath = findDesign(starts);
const design = designPath ? readFileSync(designPath, "utf8") : "";
const designTheme = (design.match(/\*\*Theme:\*\*\s*([^\n·|]+)/i) || [])[1] || "";
const designFont = (n) => (design.match(new RegExp(`--font-${n}\\s*:\\s*["']?([^"',;]+)`)) || [])[1]?.trim().toLowerCase();
const designBeziers = new Set((design.match(/cubic-bezier\([^)]*\)/g) || []).map((s) => s.replace(/\s+/g, "")));
const designHexes = new Set((design.match(/#[0-9a-fA-F]{6}\b/g) || []).map((s) => s.toLowerCase()));

for (const f of files) {
  try { analyse(f.path, f.text, f.ext); } catch (e) { if (process.env.ATELIER_DEBUG) console.error(f.path, e); }
}

/* ------------------------------------------------------------------ project-level rules */
const first = (list) => list[0] || { file: "(project)", line: 1 };
if (P.neon.length) {
  const darkCtx = P.dark.length || P.rootDark.length || /dark/i.test(designTheme);
  for (const n of P.neon.slice(0, 8)) {
    const desc = n.c ? (() => { const { h, s, l } = hsl(n.c); return `${n.value} (hue ${Math.round(h)}°, sat ${Math.round(s * 100)}%, light ${Math.round(l * 100)}%)`; })() : n.value;
    if (darkCtx) add("neon-on-dark", n.file, n.line, `${desc} with a dark ground (${(first(P.dark).value || first(P.rootDark).value || "theme")})`);
    else add("neon-on-dark", n.file, n.line, `${desc}: neon hue (on a light ground for now; never on dark, never as text)`, "medium");
  }
}
const families = [...P.fonts.values()].filter((f) => !/mono|code|consol|courier/i.test(f.name));
const deliberateSingle = designFont("display") && designFont("display") === designFont("body");
if (!deliberateSingle) {
  if (!P.fonts.size && files.some((f) => [".css", ".scss", ".html", ".tsx", ".jsx", ".astro", ".vue", ".svelte"].includes(f.ext))) add("single-font", "(project)", 1, "no web fonts found: the page is set in the default system font");
  else if (families.length === 1) add("single-font", families[0].file, families[0].line, `only "${families[0].name}"`);
}
if (P.sizes.length >= 3) {
  const max = Math.max(...P.sizes);
  if (max < 44) add("timid-scale", "(project)", 1, `largest type found is about ${Math.round(max)}px`);
}
if (!P.textWrap && P.headings >= 3) add("no-text-wrap", "(project)", 1, "no text-wrap: balance / pretty anywhere");
if (P.blackText.length) add("pure-bw", P.blackText[0].file, P.blackText[0].line, `${P.blackText.length} use${P.blackText.length > 1 ? "s" : ""} of pure black text`);
if (P.grays >= 12 || P.grayHex >= 4) add("default-grays", "(project)", 1, `${P.grays} gray/slate/zinc/neutral classes, ${P.grayHex} stock grey hexes`);
{
  const twFamilies = [...P.twChroma.entries()].filter(([, n]) => n >= 2).map(([k]) => k);
  const buckets = new Set([...P.hues.entries()].filter(([k]) => !designHexes.has(k)).map(([, v]) => Math.floor(v.h / 30)));
  if (twFamilies.length >= 4) add("many-accents", "(project)", 1, `Tailwind colour families: ${twFamilies.join(", ")}`);
  else if (buckets.size >= 6) add("many-accents", "(project)", 1, `${buckets.size} different saturated hues outside DESIGN.md`);
}
if (P.rootDark.length && !/dark/i.test(designTheme)) add("dark-default", P.rootDark[0].file, P.rootDark[0].line, `page ground ${P.rootDark[0].value}${design ? "" : " (no DESIGN.md found)"}`);
if (P.headings >= 3 && P.centered >= Math.max(5, P.headings * 0.8)) add("all-centered", "(project)", 1, `${P.centered} centred blocks for ${P.headings} headings`);
if ((P.tw.get("default-card") || 0) >= 3) add("default-card", "(project)", 1, `${P.tw.get("default-card")} rounded + shadow + padded white boxes`);
{
  const tw = [...P.radiusTw.entries()].sort((a, b) => b[1] - a[1]), total = tw.reduce((s, [, n]) => s + n, 0);
  if (total >= 10 && tw[0][1] / total >= 0.8 && /^rounded(?:-(?:md|lg|xl|2xl))?$/.test(tw[0][0])) add("uniform-radius", "(project)", 1, `${tw[0][0]} on ${tw[0][1]} of ${total} rounded elements`);
  const css = [...P.radiusCss.entries()].sort((a, b) => b[1] - a[1]), ct = css.reduce((s, [, n]) => s + n, 0);
  if (ct >= 8 && css[0][1] / ct >= 0.8) { const px = parseFloat(css[0][0]) * (css[0][0].endsWith("rem") ? 16 : 1); if (px >= 6 && px <= 20) add("uniform-radius", "(project)", 1, `border-radius ${css[0][0]} in ${css[0][1]} of ${ct} rules`); }
}
if ((P.tw.get("glass") || 0) >= 2 && P.glassAt) add("glass", P.glassAt.file, P.glassAt.line, `${P.tw.get("glass")} backdrop blurs`);
if ((P.tw.get("hover-scale") || 0) >= 3 && P.hoverAt) add("hover-scale", P.hoverAt.file, P.hoverAt.line, `${P.tw.get("hover-scale")} hover scales`);
if (P.emoji.length >= 3) add("emoji-icons", P.emoji[0].file, P.emoji[0].line, `${P.emoji.length} emoji in markup: ${[...new Set(P.emoji.map((e) => e.ch))].slice(0, 8).join(" ")}`);
{
  const total = [...P.revealMarkers.values()].reduce((a, b) => a + b, 0);
  if (total >= 8 && P.revealMarkers.size === 1) add("uniform-reveal", "(project)", 1, `${total} × ${[...P.revealMarkers.keys()][0]}`);
}
for (const b of P.beziers || []) if (!designBeziers.has(b.value)) add("bounce-ease", b.file, b.line, b.value);
if (P.motion.length && !P.reduce) add("no-reduced-motion", P.motion[0], 1, `motion in ${P.motion.length} file${P.motion.length > 1 ? "s" : ""}, no prefers-reduced-motion handling found`);
if (P.outlineNone.length && !P.focusReplace) add("no-focus", P.outlineNone[0].file, P.outlineNone[0].line, `outline removed in ${P.outlineNone.length} place${P.outlineNone.length > 1 ? "s" : ""}; no :focus-visible style found`);

/* ------------------------------------------------------------------ score and report */
const findings = [...hits.entries()].map(([id, list]) => {
  const sev = list.some((h) => h.sev === "high") ? "high" : list.some((h) => h.sev === "medium") ? "medium" : "low";
  return { rule: id, ...RULES[id], severity: sev, count: list.length, locations: list };
}).sort((a, b) => RANK[b.severity] - RANK[a.severity] || b.count - a.count);
let score = 100;
for (const f of findings) score -= WEIGHT[f.severity] + (f.count > 1 ? Math.ceil(WEIGHT[f.severity] / 2) : 0);
score = Math.max(0, score);
const counts = { high: 0, medium: 0, low: 0 };
for (const f of findings) counts[f.severity]++;
const failed = failOn !== "never" && findings.some((f) => RANK[f.severity] >= RANK[failOn]);

if (flag("json")) {
  console.log(JSON.stringify({ score, files: files.length, design: designPath, counts, findings: findings.map(({ rule, group, severity, title, count, fix, doc, locations }) => ({ rule, group, severity, title, count, fix, doc: `references/ai-tells.md → ${doc}`, locations: locations.slice(0, 20).map(({ file, line, detail }) => ({ file, line, detail })) })) }, null, 2));
} else {
  const quiet = flag("quiet");
  console.log(`\natelier slop-check · ${files.length} file${files.length === 1 ? "" : "s"} · score ${score}/100 · ${counts.high} high, ${counts.medium} medium, ${counts.low} low${designPath ? ` · using ${relative(process.cwd(), designPath) || "DESIGN.md"}` : ""}\n`);
  const label = { high: "HIGH: fix before calling it done", medium: "MEDIUM: fix, or write down why it stays", low: "LOW: polish notes" };
  for (const sev of ["high", "medium", "low"]) {
    const group = findings.filter((f) => f.severity === sev);
    if (!group.length || (quiet && sev !== "high")) continue;
    console.log(label[sev]);
    for (const f of group) {
      console.log(`  ✗ ${f.rule.padEnd(18)} ${f.title}`);
      for (const h of f.locations.slice(0, 4)) console.log(`      ${h.file}${h.line > 1 || !h.file.startsWith("(") ? ":" + h.line : ""}  ${h.detail}`);
      if (f.locations.length > 4) console.log(`      … and ${f.locations.length - 4} more`);
      console.log(`      → ${f.fix}`);
    }
    console.log("");
  }
  if (!findings.length) console.log("No tells found. Now look at the screenshots: the scanner can't judge composition.\n");
  if (!quiet) console.log("Not checked here (look at the screenshots): grid tension, image art direction, hierarchy, whether it fits the brief.\nWhy each rule matters: references/ai-tells.md\n");
}
process.exit(failed ? 1 : 0);
