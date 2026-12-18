# Inspiration analysis

Goal: understand *why* a reference works, take the principles, and leave the property. The output is a short analysis the user can read in a minute, plus a direction mapped onto the style library.

## 1. Gather

- **URLs:** `node <skill>/scripts/screenshot.mjs <url> --extract --out .atelier/inspiration --name <short-name>`. This saves fold and full-page shots at 390/768/1440 and prints the page's real fonts, type sizes, colours and radii. **Open and look at the PNGs** (Read tool on the image files); the numbers alone miss most of what matters. Add `--slices` for long pages with pinned or scroll-driven sections.
- **Screenshots the user attached:** look at them directly. Ask for a URL only if you need the motion or the mobile layout.
- **"Like Apple" / "like Aesop" with no link:** work from what you know of the brand's design, and say that you're working from memory; offer to screenshot it if they want accuracy.
- **Several references:** analyse each, then look for what they share. The overlap is the real brief.

Never download or reuse a reference's assets (images, fonts files, logos, icons, illustrations, video) or copy its text.

## 2. Analyse (8 dimensions)

For each reference, one or two lines per dimension. Be specific: measurements and names, not adjectives.

| Dimension | Look for |
|---|---|
| **Type** | Display and body faces (from `--extract` or by eye: serif/sans/mono, contrast, width), weights, case, tracking, size of the hero relative to body (e.g. 7×), line length. |
| **Colour** | Ground, text, accent(s) with hex; how much of the page each covers; light or dark; tinted or neutral greys. |
| **Layout** | Grid (columns, max width, margins), alignment (left/centred/mixed), symmetry, what overlaps or breaks the grid, density. |
| **Spacing** | Section rhythm (same or varied?), generosity, how groups are separated (space, rules, colour). |
| **Shape** | Radius (one value or several), borders, shadows, textures. |
| **Imagery** | Photo vs illustration vs type-only; subject, grade, crop, ratio; how images meet the layout (full-bleed, framed, cut-out). |
| **Motion** | What moves, when, how fast, what curve; scroll behaviour; hover states. |
| **Voice** | Headline length and tone, specificity, person ("we"/"I"/none), how CTAs are worded. |

Then answer three questions in one line each:
- **The one move:** what single decision makes this reference memorable? (Usually one of: a type choice at an unusual scale, a colour used with discipline, an image treatment, a layout break.)
- **What it's for:** what kind of business and audience is it built for, and does that match ours?
- **What's weak:** what wouldn't survive our checks (`references/ai-tells.md`, accessibility, performance)?

## 3. Map to the library

Pick the closest 1–2 styles from `styles/_index.md` and read them. The style file gives you a complete, tested system (tokens that pass contrast, motion curves, component rules); the reference tells you how to tune it. Typical mappings:

| The reference has… | Start from |
|---|---|
| Huge serif, lots of white, fashion photos | Editorial Luxe |
| Strict grid, grotesk, one red or blue | Swiss / International |
| Black borders, hard shadows, flat loud colour | Neo-Brutalist |
| Pale, quiet, small type, natural materials | Quiet Minimal |
| Full-bleed video on dark, pale serif | Dark Cinematic |
| Giant words filling the width | Big Type / Poster |
| A list of projects with hover previews | Gallery Index |
| Phone number first, prices, real photos of a van | Local & Friendly |

If the reference doesn't map well, mix (one style owns type, one owns colour, one owns layout; see `_index.md` → Mixing) rather than inventing from nothing.

## 4. The distance rule (never clone)

Take **principles**, not **property**. Concretely:
- Never copy text, images, logos, icons, illustrations, or the brand name's treatment.
- Take **at most two** of these three from any single reference: the palette, the type pairing, the layout structure. Change the third substantially. (Taking all three is a clone, even with new words.)
- If you take the palette, shift the accent toward the client's own brand colour or industry.
- If you take the type pairing, set it at a different scale or case, or swap one face for its closest free alternative.
- If you take the layout, change the content order and the signature moment.
- The signature move must come from the client's business (their product, place, process), not from the reference.

## 5. Report to the user (short)

```
**What I'm taking from [reference]:** the oversized light serif against lots of empty space, and photos that run edge to edge with small captions underneath.
**What I'm not copying:** their copy, images and logo, and their black-and-gold palette (it belongs to them; you'll get your own green and stone).
**Closest library style:** Editorial Luxe, with Quiet Minimal spacing.
**Making it yours:** the signature moment is your own workshop photography, captioned like a catalogue.
```

If the reference relies on an AI tell (neon on black, purple gradient, glowing orbs, fake stats), say so in one sentence and translate what they like about it: "What I think you like here is the energy and the contrast; I'll get that from very large type and one hot colour on a light ground, which reads as confident rather than as a game." See `references/ai-tells.md` → Translating vague briefs.

Then continue with intake Step 2 (write BRIEF.md and DESIGN.md), recording the references and the distance decisions under *Direction* in BRIEF.md.
