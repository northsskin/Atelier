#!/usr/bin/env node
/**
 * atelier screenshot: full-page and above-the-fold shots at several widths,
 * plus a short report of problems a picture alone can hide.
 *
 *   node screenshot.mjs <url | file.html | folder> [options]
 *
 * Options
 *   --out <dir>         where to write PNGs (default ./.atelier/shots)
 *   --widths <list>     comma-separated widths (default 390,768,1440)
 *   --name <prefix>     file name prefix (default: derived from the target)
 *   --fold-only         only the first screen at each width
 *   --full-only         only the full page at each width
 *   --reduced-motion    emulate prefers-reduced-motion: reduce
 *   --dark              emulate prefers-color-scheme: dark
 *   --dpr <n>           device pixel ratio (default 1, keeps images small enough to read)
 *   --wait <ms>         extra settle time after load (default 600)
 *   --slices            also scroll down the page one screen at a time and capture each view
 *                       (-part-01.png …). These stay legible where a 10,000px-tall image does not,
 *                       and they show sticky, pinned and scroll-driven sections as a visitor sees them
 *   --extract           also read the page's design at the widest width: fonts actually loaded,
 *                       h1/h2/body/button type, the colours that cover the most area, text colours,
 *                       radii. Printed, and saved as <name>-extract.json (for inspiration analysis)
 *
 * A local file or folder is served over a throwaway static server, so ES modules,
 * fetch() and root-relative paths work the way they will in production.
 *
 * Needs Playwright. If it is missing:  npm i -D playwright && npx playwright install chromium
 * (an installed Google Chrome or Edge is used automatically when Playwright's own browser is absent).
 */
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, resolve, basename, normalize, dirname, delimiter } from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const args = process.argv.slice(2);
if (!args.length || args.includes("--help") || args.includes("-h")) {
  console.log(readFileSync(new URL(import.meta.url)).toString().split("*/")[0]);
  process.exit(args.length ? 0 : 1);
}

const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);
const valueFlags = new Set(["--out", "--widths", "--name", "--dpr", "--wait"]);
const target = args.find((a, i) => !a.startsWith("--") && !valueFlags.has(args[i - 1]));

const outDir = resolve(opt("out", ".atelier/shots"));
const widths = opt("widths", "390,768,1440").split(",").map((w) => parseInt(w, 10)).filter(Boolean);
const dpr = Number(opt("dpr", "1"));
const settle = Number(opt("wait", "600"));
const foldOnly = flag("fold-only");
const fullOnly = flag("full-only");
const slices = flag("slices");
const extract = flag("extract");
const extractWidth = Math.max(...widths);
let design = null;

const toHex = (c) => {
  const m = String(c).match(/rgba?\(([^)]+)\)/);
  if (!m) return c;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).map(Number);
  const hex = "#" + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
  return a < 1 ? `${hex} @${Math.round(a * 100)}%` : hex;
};

/** Run code in the page; if a redirect or client-side navigation wipes the context, wait and retry. */
async function inPage(page, fn, arg) {
  for (let i = 0; i < 3; i++) {
    try {
      return await page.evaluate(fn, arg);
    } catch (e) {
      if (!/context was destroyed|navigat/i.test(String(e?.message))) throw e;
      await page.waitForLoadState("load").catch(() => {});
      await page.waitForTimeout(500);
    }
  }
  return page.evaluate(fn, arg);
}

/* ---------- Playwright, found wherever it is installed ---------- */
async function loadPlaywright() {
  // Where to look, in order: the project the user is working in, the skill's own folder,
  // NODE_PATH entries, and the global npm folder (npm i -g playwright).
  const bases = [process.cwd(), dirname(fileURLToPath(import.meta.url))];
  for (const p of (process.env.NODE_PATH || "").split(delimiter).filter(Boolean)) bases.push(p.endsWith("node_modules") ? dirname(p) : p);
  try {
    const g = execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"], timeout: 8000 }).toString().trim();
    if (g) bases.push(dirname(g));
  } catch {}
  const tries = [() => import("playwright"), () => import("playwright-core")];
  for (const base of bases)
    for (const pkg of ["playwright", "playwright-core"])
      tries.push(() => import(pathToFileURL(createRequire(join(base, "noop.js")).resolve(pkg)).href));
  for (const t of tries) {
    try {
      const m = await t();
      return m.chromium ? m : m.default;
    } catch {}
  }
  console.error(
    "Playwright is not installed.\n  In the project:  npm i -D playwright && npx playwright install chromium\n" +
      "  (If Google Chrome is installed, the second command can be skipped.)"
  );
  process.exit(2);
}

async function launch(chromium) {
  const attempts = [{}, { channel: "chrome" }, { channel: "msedge" }];
  let lastErr;
  for (const a of attempts) {
    try {
      return await chromium.launch({ headless: true, ...a });
    } catch (e) {
      lastErr = e;
    }
  }
  console.error("Could not start a browser:", lastErr?.message?.split("\n")[0]);
  console.error("Run: npx playwright install chromium");
  process.exit(2);
}

/* ---------- tiny static server for local targets ---------- */
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
  ".mp4": "video/mp4", ".webm": "video/webm", ".ico": "image/x-icon", ".txt": "text/plain",
};

function serve(root, entry) {
  return new Promise((ok) => {
    const server = createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (p.endsWith("/")) p += "index.html";
      const file = normalize(join(root, p));
      if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) {
        res.writeHead(404).end("not found");
        return;
      }
      res.writeHead(200, { "content-type": TYPES[extname(file).toLowerCase()] || "application/octet-stream" });
      res.end(readFileSync(file));
    });
    server.listen(0, "127.0.0.1", () => ok({ server, url: `http://127.0.0.1:${server.address().port}/${entry}` }));
  });
}

async function resolveTarget(t) {
  if (/^https?:\/\//i.test(t)) return { url: t };
  const abs = resolve(t);
  if (!existsSync(abs)) {
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(t)) return { url: `https://${t}` };
    console.error(`Not found: ${t}`);
    process.exit(1);
  }
  const isDir = statSync(abs).isDirectory();
  const root = isDir ? abs : resolve(abs, "..");
  const entry = isDir ? "" : basename(abs);
  return serve(root, entry);
}

/* ---------- main ---------- */
const pw = await loadPlaywright();
const { url, server } = await resolveTarget(target);
const prefix =
  opt("name", null) ||
  (url.startsWith("http://127.0.0.1") ? basename(resolve(target)).replace(/\.html?$/, "") : new URL(url).hostname)
    .replace(/[^a-z0-9.-]+/gi, "-")
    .replace(/^www\./, "");

mkdirSync(outDir, { recursive: true });
const browser = await launch(pw.chromium);
const report = [];

for (const width of widths) {
  const height = width < 600 ? 844 : width < 1100 ? 1024 : 900;
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: width < 600,
    hasTouch: width < 900,
    reducedMotion: flag("reduced-motion") ? "reduce" : "no-preference",
    colorScheme: flag("dark") ? "dark" : "light",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failed = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text().slice(0, 200)));
  page.on("pageerror", (e) => consoleErrors.push(String(e.message).slice(0, 200)));
  page.on("requestfailed", (r) => failed.push(r.url().slice(0, 160)));

  await page.addInitScript(() => {
    window.__cls = 0;
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  } catch {
    await page.goto(url, { waitUntil: "load", timeout: 45000 }).catch(() => {});
  }
  await inPage(page, () => document.fonts && document.fonts.ready);
  await page.waitForTimeout(settle);

  const base = join(outDir, `${prefix}-${width}`);
  const files = [];
  if (!fullOnly) {
    await page.screenshot({ path: `${base}-fold.png` });
    files.push(`${base}-fold.png`);
  }

  // Walk the page so lazy images load and scroll reveals fire, then return to the top.
  // `scroll-behavior: smooth` would turn each jump into an animation that the next jump cancels,
  // so force instant scrolling for the walk, then put the page's own setting back.
  await inPage(page, async () => {
    const root = document.documentElement;
    const before = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    document.body.style.scrollBehavior = "auto";
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.max(200, Math.floor(innerHeight * 0.5));
    for (let y = 0; y < root.scrollHeight; y += step) {
      scrollTo({ top: y, behavior: "instant" });
      await wait(140);
    }
    scrollTo({ top: root.scrollHeight, behavior: "instant" });
    await wait(900);
    scrollTo({ top: 0, behavior: "instant" });
    await wait(900);
    root.style.scrollBehavior = before;
  });

  const facts = await inPage(page, () => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth - innerWidth;
    const wide = [];
    if (overflowX > 1) {
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.right > innerWidth + 1 && r.width > 0 && getComputedStyle(el).position !== "fixed") {
          wide.push(`${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}`);
          if (wide.length > 4) break;
        }
      }
    }
    const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src).slice(0, 5);
    const smallTargets = [...document.querySelectorAll("a, button, input, select, textarea, [role=button]")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24) && getComputedStyle(el).visibility !== "hidden";
      }).length;
    const tinyText = [...document.querySelectorAll("p, li, a, span, td, label")]
      .filter((el) => el.childElementCount === 0 && el.textContent.trim().length > 20 && parseFloat(getComputedStyle(el).fontSize) < 12).length;
    // Text that is still invisible after the walk: usually a scroll reveal that never fired,
    // which is what a visitor without JS (or with a slow device) would see too.
    const hidden = [...document.querySelectorAll("h1, h2, h3, p, li, a, button, img, form")]
      .filter((el) => {
        if (el.closest("[aria-hidden=true], [hidden], dialog:not([open]), details:not([open])")) return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const cs = getComputedStyle(n);
          if (cs.opacity === "0" || cs.visibility === "hidden") return true;
        }
        return false;
      }).length;
    return {
      title: document.title,
      stillHidden: hidden,
      pageHeight: doc.scrollHeight,
      overflowX: overflowX > 1 ? overflowX : 0,
      overflowCulprits: wide,
      brokenImages: brokenImgs,
      smallTapTargets: innerWidth < 900 ? smallTargets : undefined,
      textUnder12px: tinyText,
      cls: Math.round((window.__cls || 0) * 1000) / 1000,
    };
  });

  if (extract && width === extractWidth) {
    design = await inPage(page, () => {
      // any CSS colour (oklch, color-mix, named…) → #rrggbb, or "#rrggbb @NN%" when translucent
      const cv = document.createElement("canvas"); cv.width = cv.height = 1;
      const cx = cv.getContext("2d", { willReadFrequently: true });
      const hex = (c) => {
        if (!c || c === "transparent") return null;
        cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
        if (a === 0) return null;
        const h = "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
        return a < 250 ? `${h} @${Math.round((a / 255) * 100)}%` : h;
      };
      const radius = (v) => (parseFloat(v) > 999 ? "pill" : v);
      const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.opacity !== "0" && cs.display !== "none"; };
      const describe = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        return {
          sample: (el.innerText || el.textContent).trim().replace(/\s+/g, " ").slice(0, 70),
          family: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing, transform: cs.textTransform, style: cs.fontStyle, color: hex(cs.color),
          background: hex(cs.backgroundColor), radius: radius(cs.borderRadius),
        };
      };
      const first = (sel) => [...document.querySelectorAll(sel)].find(visible) || null;
      const main = document.querySelector("main") || document.body;
      // body copy: the visible paragraph with the most text, not the first one (often an eyebrow label)
      const paras = [...main.querySelectorAll("p")].filter(visible);
      const bodyEl = paras.sort((a, b) => b.innerText.length - a.innerText.length)[0] || null;
      // button: the first visible one that is actually filled, else the first visible one
      const btns = [...document.querySelectorAll('button, .button, .btn, a[class*="button"], a[class*="btn"], [role="button"], a[class*="cta"]')].filter(visible);
      const btnEl = btns.find((b) => hex(getComputedStyle(b).backgroundColor) && !/@/.test(hex(getComputedStyle(b).backgroundColor))) || btns[0] || null;

      const add = (m, k, v) => k && m.set(k, (m.get(k) || 0) + v);
      const bg = new Map(), text = new Map(), radii = new Map(), families = new Map();
      const vw = innerWidth;
      for (const el of document.querySelectorAll("body, body *")) {
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        add(bg, hex(cs.backgroundColor), Math.min(r.width, vw) * Math.min(r.height, 4000));
        const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join("");
        if (own) { add(text, hex(cs.color), own.length); add(families, cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), own.length); }
        if (cs.borderRadius && cs.borderRadius !== "0px") add(radii, radius(cs.borderRadius), 1);
      }
      const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, w]) => ({ value, weight: Math.round(w) }));
      const widest = paras.reduce((w, p) => Math.max(w, p.getBoundingClientRect().width), 0);
      return {
        fontsLoaded: [...new Set([...document.fonts].filter((f) => f.status === "loaded" && !/fallback/i.test(f.family)).map((f) => `${f.family.replace(/["']/g, "")} ${f.weight}${f.style !== "normal" ? " " + f.style : ""}`))],
        familiesByText: top(families, 5),
        h1: describe(first("h1")), h2: describe(first("h2")), body: describe(bodyEl), button: describe(btnEl),
        pageBackground: hex(getComputedStyle(document.body).backgroundColor) || hex(getComputedStyle(document.documentElement).backgroundColor) || "#ffffff (browser default)",
        backgroundsByArea: top(bg, 8), textColours: top(text, 6), radii: top(radii, 6),
        widestParagraphPx: Math.round(widest),
      };
    });
  }

  if (!foldOnly) {
    await page.screenshot({ path: `${base}-full.png`, fullPage: true });
    files.push(`${base}-full.png`);
  }
  if (slices) {
    // Scroll and capture the viewport, the way a visitor sees it. Unlike cutting up the full-page
    // image, this shows sticky headers, pinned scenes and scroll-driven animation in their real state.
    const vh = page.viewportSize().height;
    const stepY = Math.floor(vh * 0.9);
    const total = await inPage(page, () => document.documentElement.scrollHeight);
    for (let y = 0, n = 1; y < total && n <= 40; y += stepY, n++) {
      await inPage(page, (top) => {
        document.documentElement.style.scrollBehavior = "auto";
        scrollTo({ top, behavior: "instant" });
      }, y);
      await page.waitForTimeout(450);
      const f = `${base}-part-${String(n).padStart(2, "0")}.png`;
      await page.screenshot({ path: f });
      files.push(f);
    }
  }

  report.push({ width, ...facts, consoleErrors: consoleErrors.slice(0, 5), failedRequests: failed.slice(0, 5), files });
  await context.close();
}

await browser.close();
server?.close();

/* ---------- report ---------- */
console.log(`\natelier screenshots for ${url}\n`);
for (const r of report) {
  const warn = [];
  if (r.overflowX) warn.push(`horizontal overflow ${r.overflowX}px (${r.overflowCulprits.join(", ") || "source unclear"})`);
  if (r.cls > 0.05) warn.push(`layout shift ${r.cls} (aim for under 0.05, ideally 0)`);
  if (r.brokenImages.length) warn.push(`broken images: ${r.brokenImages.join(", ")}`);
  if (r.smallTapTargets) warn.push(`${r.smallTapTargets} tap targets under 24px`);
  if (r.stillHidden) warn.push(`${r.stillHidden} elements still invisible after scrolling: a scroll reveal that never fired, or the inactive steps of a pinned scene. Check which`);
  if (r.textUnder12px) warn.push(`${r.textUnder12px} text elements under 12px`);
  if (r.consoleErrors.length) warn.push(`console errors: ${r.consoleErrors.join(" | ")}`);
  if (r.failedRequests.length) warn.push(`failed requests: ${r.failedRequests.join(", ")}`);
  console.log(`${String(r.width).padStart(5)}px  page ${r.pageHeight}px tall  CLS ${r.cls}`);
  for (const f of r.files) console.log(`        ${f}`);
  for (const w of warn) console.log(`   !    ${w}`);
}
if (design) {
  const file = join(outDir, `${prefix}-extract.json`);
  const hexed = JSON.parse(JSON.stringify(design, (k, v) => (typeof v === "string" && /^rgba?\(/.test(v) ? toHex(v) : v)));
  writeFileSync(file, JSON.stringify(hexed, null, 2));
  const t = (x) => (x ? `${x.family.split(",")[0].replace(/["']/g, "")} ${x.weight} ${x.size}/${x.lineHeight}${x.letterSpacing !== "normal" ? ` tracking ${x.letterSpacing}` : ""}${x.transform !== "none" ? ` ${x.transform}` : ""}${x.style !== "normal" ? ` ${x.style}` : ""}` : "none");
  console.log(`\nDesign read at ${extractWidth}px (${file})`);
  console.log(`  fonts loaded   ${hexed.fontsLoaded.join(", ") || "none (system fonts)"}`);
  console.log(`  h1             ${t(hexed.h1)}  "${hexed.h1?.sample || ""}"`);
  console.log(`  h2             ${t(hexed.h2)}`);
  console.log(`  body           ${t(hexed.body)}  · widest paragraph ${hexed.widestParagraphPx}px`);
  if (hexed.button) console.log(`  button         ${t(hexed.button)} · bg ${hexed.button.background || "none"} · text ${hexed.button.color} · radius ${hexed.button.radius}`);
  console.log(`  page ground    ${hexed.pageBackground}`);
  console.log(`  by area        ${hexed.backgroundsByArea.map((b) => b.value).join("  ")}`);
  console.log(`  text colours   ${hexed.textColours.map((b) => b.value).join("  ")}`);
  console.log(`  radii          ${hexed.radii.map((b) => `${b.value}×${b.weight}`).join("  ") || "none"}`);
}
console.log("\nOpen every image above and look at it before calling the page done.");
