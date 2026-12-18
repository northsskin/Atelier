# Test results (December 2026)

## Verified
- `node tools/selftest.mjs`: all checks pass. That covers all 24 styles (contrast for palettes A, B and C, sections, tokens, unique display faces), SKILL.md (frontmatter, under 400 lines, every referenced file exists), the plugin manifests, script syntax, the scanner fixtures and style-preview for every style.
- `slop-check`: the sloppy fixture scores 0/100 (12 high findings, exit 1); the clean fixture scores 100/100.
- Scanning the house-site source: Lynkwell scores 100/100. Aurelle scores 81/100, flagged for a "Your headline here" default in an ad tool, pure-black text in an Instagram mock, and inline styles.
- `screenshot.mjs --extract` on both live house sites returns the correct fonts, sizes, colours and radii.
- `style-preview.mjs`: all 24 styles render. Three sets were inspected by eye.

## Not run
The seven with-skill prompts and two baselines in `prompts.md` were started but stopped before finishing, to save credits. Run them yourself with `/atelier` on each prompt, then grade them with `node tools/grade-runs.mjs <runs-folder> --shoot`.
