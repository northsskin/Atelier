# atelier

A Claude Code skill for designing and building websites that look as if a design studio made them, not like the average of every AI-generated page.

It asks for inspiration before it designs anything, chooses from a library of 24 distinct styles when you have none, writes the decisions down so every page agrees, screenshots its own work at phone, tablet and desktop widths, and scans the code for the tells that give generated sites away: neon on dark, glow, purple gradients, icon grids, fake logos and "elevate your workflow" copy.

![Three directions for a family-law firm, rendered by style-preview: Corporate Refined, Editorial Mono and Warm Organic](docs/preview-three-directions.jpg)

## What it does

- **Inspiration-first intake.** One round of at most four questions, then one of three branches: analyse sites you like (it screenshots them and reads their real fonts, colours and spacing), offer three directions from the library (restrained, expressive, unexpected), or match one of your past sites. If your brief is already complete, it asks nothing.
- **A contract on disk.** `BRIEF.md` (business, audience, goal, content status, assumptions) and `DESIGN.md` (fonts, type scale, colour roles, spacing, radii, motion, signature moves) go into your project root. Every later command reads them first.
- **24 styles** with real type pairings, three contrast-checked palettes each, layout grammar, signature moves, copy voice, "what kills it", and starter tokens as CSS custom properties that work in plain CSS or Tailwind v4.
- **It looks at its own work.** A Playwright script takes full-page and fold screenshots at 390, 768 and 1440 wide and reports overflow, broken images, small tap targets, layout shift and content stuck hidden behind scroll animations.
- **An AI-tell scanner.** `slop-check` gives a score out of 100 and lists each problem with its file, line and fix. It needs no dependencies.
- **A house standard.** The quality bar comes from two shipped studio sites, Aurelle Media and Lynkwell Digital. Both use tinted light grounds, one accent, committed display type, honest proof and no neon.

## Install

You need [Claude Code](https://claude.com/claude-code) and Node 18 or newer. Pick one of these three ways.

**As a plugin (easiest to keep updated).** In Claude Code:

```
/plugin marketplace add northsskin/atelier
```

```
/plugin install atelier@atelier
```

Plugin skills are namespaced, so the command is `/atelier:atelier …`. You can also just describe what you want ("make a website for my bakery") and the skill loads by itself.

**Globally, for every project** (the command is `/atelier`):

```bash
git clone https://github.com/northsskin/atelier.git && mkdir -p ~/.claude/skills && cp -R atelier/skills/atelier ~/.claude/skills/atelier
```

**In one project only**, so it's versioned with that project (run from the project root):

```bash
git clone https://github.com/northsskin/atelier.git /tmp/atelier && mkdir -p .claude/skills && cp -R /tmp/atelier/skills/atelier .claude/skills/atelier
```

**For screenshots** (recommended; the rest works without it), add Playwright to the project you're designing:

```bash
npm i -D playwright && npx playwright install chromium
```

The screenshot script also finds a global install (`npm i -g playwright`) and will use your installed Chrome or Edge if Playwright's own browser isn't downloaded.

## Try it

```
/atelier init
```

Or in plain words: *"Make a one-page site for Hale Plumbing, a two-person plumber in Stockport. We want calls, not form fills."*

## Commands

| Command | What it does |
|---|---|
| `/atelier` | Intake, then build. Same as describing the site you want. |
| `/atelier init` | Intake only: writes `BRIEF.md` and `DESIGN.md`, then stops. |
| `/atelier styles` | Lists the 24 styles. `styles retro-print` shows one, with a live swatch. |
| `/atelier inspire <links>` | Analyses sites or screenshots you like and proposes a direction. |
| `/atelier build` | Builds from `DESIGN.md`: tokens first, then the hero, a screenshot, then each section in turn. |
| `/atelier critique` | Scores ten criteria from 1 to 5, with specific fixes. Changes nothing. |
| `/atelier deslop` | Finds and removes AI tells in the layout, colour, motion and copy. |
| `/atelier polish` | Finishing passes: type, spacing, states, edge cases, motion, performance and meta. |
| `/atelier typeset` · `colorize` · `animate` · `copy` · `responsive` | One focused pass each. |
| `/atelier audit` | Technical checks only (accessibility, performance, responsive), grouped by severity. |
| `/atelier remix <style>` | Restyles the site in another style and keeps the content. |

## The 24 styles

| Style | Feels like |
|---|---|
| **Architectural** `architectural` | A monograph from a good architecture practice: enormous photographs, thin type, more empty space than you think is allowed. |
| **Bauhaus Geometric** `bauhaus-geometric` | Circle, square, triangle, red, yellow, blue: structure you can see, and a lesson in every shape. |
| **Big Type / Poster** `big-type-poster` | The words are the picture: a few giant words filling the width, set tight, with almost nothing else on the page. |
| **Chrome Futurism** `chrome-futurism` | A pearl phone from a future that never came: silver, soft light, wide type, and a wink. |
| **Corporate Refined** `corporate-refined` | The firm you'd trust with your house sale or your company accounts: calm, exact, a little bit warm. |
| **Craft / Artisan** `craft-artisan` | A paper bag stamped by hand: kraft, slab type, a batch number, and the name of the person who made it. |
| **Dark Cinematic** `dark-cinematic` | The lights go down before the film: footage fills the screen, and large pale words arrive slowly. |
| **Editorial Luxe** `editorial-luxe` | Opening a heavy fashion magazine: hushed, expensive, certain of itself. |
| **Editorial Mono** `editorial-mono` | A beautifully printed technical manual: monospace on warm paper, box rules, footnotes, one red pen. |
| **Gallery / Portfolio Index** `gallery-index` | A list of work, set like a museum wall label; hover a line and the picture appears. |
| **Heritage / Old World** `heritage` | A wine list in a club that has been open since 1887: Caslon, small caps, a gold rule, deep green leather. |
| **Local & Friendly** `local-friendly` | The van with the phone number on the side, made handsome: warm, practical, and built so people call. |
| **Maximalist Color** `maximalist-color` | An ice-cream parlour designed by a textile artist: clashing colours on purpose, pattern everywhere, still organised. |
| **Neo-Brutalist** `neo-brutalist` | The structure is the decoration: thick lines, hard shadows, flat loud colour, and a grin. |
| **Playful Pop** `playful-pop` | A cereal box designed by someone with taste: bright blocks, round letters, a character who waves. |
| **Quiet Minimal / Japandi** `quiet-minimal` | A tea room in the morning: rice paper, oiled wood, one object in the light, and time to look at it. |
| **Retro Print / Risograph** `retro-print` | A gig poster pinned up in a good café: two inks on cheap paper, slightly off-register, full of character. |
| **Sport / Kinetic** `sport-kinetic` | A race number pinned to a vest: condensed italic caps, diagonal cuts, numbers you can read at a sprint. |
| **Studio Agency** `studio-agency` | A studio that shows off by showing work: one bold ground colour, big claims, bigger case studies. |
| **Swiss / International** `swiss-international` | A well-made timetable: everything in its place, nothing extra, and you trust it immediately. |
| **Tech Precision** `tech-precision` | An engineering drawing that someone made beautiful: grid lines, measured labels, one cool signal colour. |
| **Warm Organic** `warm-organic` | A sunny kitchen table: earthy colour, soft shapes, things made by people who like what they make. |
| **Wellness Soft** `wellness-soft` | Morning light through linen: soft tones, an airy serif, slow pacing. |
| **Zine / Collage** `zine-collage` | Photocopied, cut out, taped down at 2am before the show: loud, human, deliberately imperfect. |

Each style also names the industries it suits and avoids. `skills/atelier/styles/_index.md` lists them, along with industry-by-industry picks and the rules for mixing two styles.

![Three of the louder styles: Maximalist Color, Neo-Brutalist and Playful Pop](docs/preview-loud.jpg)

## The scripts work on their own too

The scripts are plain Node, so you can run them outside Claude. Point them at any site (if you installed the skill in a project, swap `~/.claude/skills` for `.claude/skills`):

```bash
node ~/.claude/skills/atelier/scripts/slop-check.mjs ./src
```

```bash
node ~/.claude/skills/atelier/scripts/screenshot.mjs http://localhost:3000 --slices
```

```bash
node ~/.claude/skills/atelier/scripts/style-preview.mjs swiss-international heritage local-friendly --open
```

`slop-check` exits with code 1 when it finds a high-severity tell, so you can use it in CI. Add `--fail-on medium` to make it stricter.

## Repository layout

```
.claude-plugin/        plugin.json and marketplace.json
skills/atelier/        the skill itself (this folder is what gets installed)
  SKILL.md             entry point: philosophy, intake, command router, non-negotiables
  workflows/           intake, inspiration-analysis, build, critique, polish
  references/          house standards, AI tells, typography, colour, layout, spacing,
                       components, imagery, motion, copy, accessibility, responsive, performance
  styles/              _index, _template, and the 24 styles
  templates/           BRIEF.md, DESIGN.md, tailwind-theme.css
  scripts/             screenshot.mjs, slop-check.mjs, style-preview.mjs
tests/                 fixtures for the scanner, reference shots of the house sites, test results
tools/                 maintainer checks (check-styles.mjs, selftest.mjs)
docs/                  images for this README
```

## Contributing a style

1. Copy `skills/atelier/styles/_template.md` to `skills/atelier/styles/<new-style>.md` and fill in all 15 sections. Write specific values; "modern and clean" isn't a description.
2. Add it to `skills/atelier/styles/_index.md`.
3. Run `node tools/selftest.mjs`. It checks contrast for all three palettes, the sections and tokens, that "What kills it" names the neon and glow drift, and that no other style uses the same display face.
4. Run `node skills/atelier/scripts/style-preview.mjs <new-style> --open` and look at it.

## Licence

MIT. Fonts named in the styles are free fonts from Google Fonts and other open-source foundries; each style also names a paid alternative, which you'd need to license yourself.
