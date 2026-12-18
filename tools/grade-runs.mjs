#!/usr/bin/env node
// Grade test runs (maintainer tool, not installed with the skill).
//   node tools/grade-runs.mjs <iteration-folder> [--shoot]
// Expects <iteration>/<case>/<config>/outputs/site/ (config = with_skill | without_skill).
// Writes <config>/grading.json for each run (fields: text, passed, evidence) and prints a table.
// --shoot takes 390/768/1440 screenshots of runs that have none (baselines), so every run
// can be compared by eye; needs Playwright as for screenshot.mjs.
import { readFileSync, readdirSync, existsSync, writeFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skills", "atelier");
const iter = process.argv[2];
if (!iter || !existsSync(iter)) { console.error("usage: node tools/grade-runs.mjs <iteration-folder> [--shoot]"); process.exit(2); }
const shoot = process.argv.includes("--shoot");
const STYLE_TITLES = readdirSync(join(skill, "styles")).filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  .map((f) => ({ id: f.replace(/\.md$/, ""), title: readFileSync(join(skill, "styles", f), "utf8").match(/^#\s+(.+)$/m)[1].split(/[\/(]/)[0].trim() }));
const NEON_RULES = ["neon-on-dark", "glow", "arcade-font", "crt-effects", "purple-gradient", "gradient-blob"];

const node = (args, cwd) => spawnSync(process.execPath, args, { cwd, encoding: "utf8", env: process.env, timeout: 300000 });
const rows = [];

for (const c of readdirSync(iter).filter((d) => statSync(join(iter, d)).isDirectory()).sort()) {
  for (const config of ["with_skill", "without_skill"]) {
    const runDir = join(iter, c, config);
    const site = join(runDir, "outputs", "site");
    if (!existsSync(site)) continue;
    const exp = [];
    const check = (text, passed, evidence) => exp.push({ text, passed: !!passed, evidence });
    const html = existsSync(join(site, "index.html")) ? readFileSync(join(site, "index.html"), "utf8") : "";
    const css = readdirSync(site, { recursive: true }).filter((f) => /\.css$/.test(f) && !String(f).includes("node_modules")).map((f) => readFileSync(join(site, f), "utf8")).join("\n");
    const all = html + css;
    check("index.html exists", html.length > 0, html ? `${html.length} bytes` : "missing");

    if (config === "with_skill") {
      const brief = existsSync(join(site, "BRIEF.md")), design = existsSync(join(site, "DESIGN.md"));
      check("BRIEF.md and DESIGN.md are in the project root", brief && design, `BRIEF.md ${brief ? "yes" : "no"}, DESIGN.md ${design ? "yes" : "no"}`);
      const d = design ? readFileSync(join(site, "DESIGN.md"), "utf8") : "";
      const named = STYLE_TITLES.filter((s) => d.includes(s.title) || d.includes(s.id)).map((s) => s.title);
      check("DESIGN.md names a library style", named.length > 0, named.join(", ") || "none named");
    }

    const sc = node([join(skill, "scripts/slop-check.mjs"), site, "--json", "--fail-on", "never"], site);
    let s = {};
    try { s = JSON.parse(sc.stdout); } catch { s = { score: null, counts: {}, findings: [] }; }
    const rules = (s.findings || []).map((f) => `${f.rule}(${f.severity})`);
    check("slop-check reports no high findings", s.counts?.high === 0, `score ${s.score}/100; ${rules.join(", ") || "no findings"}`);
    const neon = (s.findings || []).filter((f) => NEON_RULES.includes(f.rule)).map((f) => f.rule);
    check("no neon, glow, arcade, CRT or purple-gradient findings", neon.length === 0, neon.join(", ") || "none");

    if (shoot && !existsSync(join(site, ".atelier", "shots"))) node([join(skill, "scripts/screenshot.mjs"), "index.html"], site);
    const shots = existsSync(join(site, ".atelier", "shots")) ? readdirSync(join(site, ".atelier", "shots")) : [];
    const widths = [390, 768, 1440].filter((w) => shots.some((f) => f.includes(`-${w}-`)));
    check("screenshots exist at 390, 768 and 1440", widths.length === 3, widths.length ? `found ${widths.join(", ")}` : "none");

    const meta = {
      title: /<title>[^<]{3,}<\/title>/i.test(html), description: /<meta[^>]+name=["']description["']/i.test(html),
      lang: /<html[^>]+lang=/i.test(html), skip: /href=["']#(main|content|maincontent|main-content)["']/i.test(html) || /skip/i.test(html.match(/<a[^>]*>[^<]*skip[^<]*<\/a>/i)?.[0] || ""),
      focus: /:focus-visible/.test(all), reduce: /prefers-reduced-motion/.test(all),
    };
    const missing = Object.entries(meta).filter(([, v]) => !v).map(([k]) => k);
    check("title, meta description, lang, skip link, :focus-visible and reduced-motion handling present", missing.length === 0, missing.length ? `missing: ${missing.join(", ")}` : "all present");

    const fonts = [...new Set([...html.matchAll(/family=([^:&"']+)/g)].map((m) => decodeURIComponent(m[1]).replace(/\+/g, " ")))];
    const passed = exp.filter((e) => e.passed).length;
    writeFileSync(join(runDir, "grading.json"), JSON.stringify({ expectations: exp, summary: { passed, failed: exp.length - passed, total: exp.length, pass_rate: +(passed / exp.length).toFixed(2) }, slop: { score: s.score, counts: s.counts, rules }, fonts }, null, 2));
    rows.push({ case: c, config, pass: `${passed}/${exp.length}`, slop: s.score, high: s.counts?.high, neon: neon.length, fonts: fonts.join(" + ") });
  }
}
const pad = (v, n) => String(v ?? "").padEnd(n);
console.log(`${pad("case", 22)}${pad("config", 15)}${pad("pass", 6)}${pad("slop", 6)}${pad("high", 6)}${pad("neon", 6)}fonts`);
for (const r of rows) console.log(`${pad(r.case, 22)}${pad(r.config, 15)}${pad(r.pass, 6)}${pad(r.slop, 6)}${pad(r.high, 6)}${pad(r.neon, 6)}${r.fonts}`);
