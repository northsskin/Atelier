#!/usr/bin/env node
// Maintainer self-test (not installed with the skill). No dependencies, no network.
//   node tools/selftest.mjs
// Checks: the style library (tools/check-styles.mjs), SKILL.md frontmatter and length,
// that every file SKILL.md points to exists, the plugin manifests parse, the scripts
// pass a syntax check, slop-check passes the clean fixture and fails the sloppy one on
// the rules it should, and style-preview renders every style.
import { readFileSync, readdirSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skills", "atelier");
let failures = 0;
const ok = (msg) => console.log(`  ok    ${msg}`);
const fail = (msg) => { failures++; console.log(`  FAIL  ${msg}`); };
const run = (args, opts = {}) => spawnSync(process.execPath, args, { cwd: root, encoding: "utf8", ...opts });

console.log("atelier self-test\n");

// 1. style library
{
  const r = run(["tools/check-styles.mjs", "--quiet"]);
  r.status === 0 ? ok(`styles: ${r.stdout.trim().split("\n").pop()}`) : fail(`styles:\n${r.stdout}${r.stderr}`);
}

// 2. SKILL.md
{
  const md = readFileSync(join(skill, "SKILL.md"), "utf8");
  const fm = md.match(/^---\n([\s\S]*?)\n---/);
  const lines = md.split("\n").length;
  if (!fm) fail("SKILL.md: no frontmatter");
  else {
    const name = fm[1].match(/^name:\s*(.+)$/m)?.[1];
    const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1] || "";
    name === "atelier" ? ok("SKILL.md name is atelier") : fail(`SKILL.md name is ${name}`);
    desc.length > 50 && desc.length <= 1024 ? ok(`SKILL.md description ${desc.length} chars`) : fail(`SKILL.md description ${desc.length} chars (want 50–1024)`);
  }
  lines < 400 ? ok(`SKILL.md ${lines} lines`) : fail(`SKILL.md ${lines} lines (want < 400)`);
  const paths = new Set([...md.matchAll(/`((?:workflows|references|styles|templates|scripts)\/[\w.-]+\.(?:md|mjs|css))`/g)].map((m) => m[1]));
  const missing = [...paths].filter((p) => !existsSync(join(skill, p)));
  missing.length ? fail(`SKILL.md points to missing files: ${missing.join(", ")}`) : ok(`SKILL.md: all ${paths.size} referenced files exist`);
}

// 3. manifests
for (const f of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) {
  try {
    const j = JSON.parse(readFileSync(join(root, f), "utf8"));
    if (f.endsWith("marketplace.json") && !(j.name && j.owner?.name && j.plugins?.[0]?.source)) throw new Error("missing name, owner.name or plugins[0].source");
    if (f.endsWith("plugin.json") && j.name !== "atelier") throw new Error("name should be atelier");
    ok(f);
  } catch (e) { fail(`${f}: ${e.message}`); }
}

// 4. scripts parse
for (const f of readdirSync(join(skill, "scripts")).filter((f) => f.endsWith(".mjs"))) {
  const r = run(["--check", join(skill, "scripts", f)]);
  r.status === 0 ? ok(`syntax ${f}`) : fail(`syntax ${f}: ${r.stderr}`);
}

// 5. slop-check on the fixtures
{
  const clean = run([join(skill, "scripts/slop-check.mjs"), "tests/fixtures/clean", "--json"]);
  const c = JSON.parse(clean.stdout || "{}");
  clean.status === 0 && c.counts?.high === 0 ? ok(`slop-check clean fixture: ${c.score}/100, no high findings`) : fail(`slop-check clean fixture: exit ${clean.status}, ${clean.stdout.slice(0, 400)}`);
  const slop = run([join(skill, "scripts/slop-check.mjs"), "tests/fixtures/slop", "--json"]);
  const s = JSON.parse(slop.stdout || "{}");
  const found = new Set((s.findings || []).map((f) => f.rule));
  const want = ["neon-on-dark", "glow", "arcade-font", "crt-effects", "gradient-text", "purple-gradient", "gradient-blob", "ai-phrases", "fake-proof", "lorem", "missing-alt", "no-reduced-motion", "hero-pill", "template-sequence", "emoji-icons"];
  const missed = want.filter((r) => !found.has(r));
  slop.status === 1 && !missed.length ? ok(`slop-check sloppy fixture: ${s.score}/100, ${found.size} rules fired, exit 1`) : fail(`slop-check sloppy fixture: exit ${slop.status}, missed ${missed.join(", ") || "none"}`);
}

// 6. style-preview renders every style
{
  const out = mkdtempSync(join(tmpdir(), "atelier-preview-"));
  const styles = readdirSync(join(skill, "styles")).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => f.replace(/\.md$/, ""));
  let bad = [];
  for (let i = 0; i < styles.length; i += 3) {
    const r = run([join(skill, "scripts/style-preview.mjs"), ...styles.slice(i, i + 3), "--out", out]);
    if (r.status !== 0 || /low contrast/.test(r.stdout)) bad.push(`${styles.slice(i, i + 3).join(", ")}: ${r.stdout}${r.stderr}`);
  }
  rmSync(out, { recursive: true, force: true });
  bad.length ? fail(`style-preview:\n${bad.join("\n")}`) : ok(`style-preview renders all ${styles.length} styles`);
}

console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
