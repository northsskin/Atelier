# Style spec template

Every file in `styles/` follows this structure, with these exact headings, so that two sessions given the same style build sites from the same family, and so `scripts/style-preview.mjs` can read it. No section may say only "modern and clean": every line must be specific enough to act on.

When adding a style: copy this file, fill every section, add a line to `_index.md`, then run `node <skill>/scripts/style-preview.mjs <name>` and look at the swatch.

---

```markdown
# <Style name>

> <One-line feeling: what a visitor should feel in the first second.>

## 1. Best for / avoid for
**Best for:** <industries, audiences, business sizes>
**Avoid for:** <where it misfires, and why>

## 2. Typography
**Pairing A (default):** <display> + <body> (+ <mono/script> for <job>), all free (source).
**Pairing B:** …
**Pairing C:** …
**Paid alternative:** <foundry faces worth proposing when budget allows>
**Scale:** <ratio>; hero `clamp(…)`, h2 `clamp(…)`, h3, lead, body, label, with line-heights.
**Weights:** <display weight(s), body weight(s)>
**Case and tracking:** <sentence/caps; tracking values per size>
**Rules:** <special handling: italics, numerals, small caps, line breaks>

## 3. Color
**Palette A, <name> (default):**
| Role | Hex |
|---|---|
| bg | |
| surface | |
| text | |
| muted | |
| line | |
| accent | |
| accent-ink | |
**Palette B, <name>:** <same roles, one line>
**Palette C, <name>:** <same roles, one line>
**Accent rules:** <how much, where, where never>

## 4. Layout grammar
<grid, columns, max widths, alignment habits, how sections are composed, density, what overlaps or bleeds>

## 5. Spacing
<scale base, section sizes, the rhythm pattern down the page>

## 6. Shape and surface
<radii, borders, shadows (or their deliberate absence), textures, grain>

## 7. Imagery and art direction
<photo treatment, crops and ratios, illustration rules, what to do with no images>

## 8. Motion
<what moves, durations, easing cubic-beziers, scroll behaviour, libraries allowed, reduced-motion fallback>

## 9. Signature moves
1. <specific, recognisable detail>
2. …
(3–5 items)

## 10. Component notes
**Nav:** … **Hero:** … **Buttons:** … **Cards:** … **Forms:** … **Footer:** …

## 11. Copy voice
<tone, sentence length, what to avoid>
**Sample business:** <a plausible business>
**Sample headline:** <headline>
**Sample subhead:** <subhead>

## 12. What kills it
<the specific mistakes that turn this style generic, including how it drifts toward neon/arcade and how to stay clear>

## 13. Real-world references
<the kind of site, publication, designer or movement it echoes, in words; no copied assets>

## 14. Mixing notes
<what it lends well to other styles, and what clashes>

## 15. Starter tokens
```css
/* fonts: <Google Fonts css2 URL or Fontshare URL for prototypes; self-host in production> */
:root {
  --font-display: …; --font-body: …;
  --weight-display: …; --case-display: none|uppercase; --tracking-display: …; --leading-display: …;
  --step-0: …; --step-1: …; --step-2: …; --step-3: …; --step-hero: …;
  --color-bg: …; --color-surface: …; --color-text: …; --color-muted: …; --color-line: …;
  --color-accent: …; --color-accent-ink: …;
  --radius: …; --radius-control: …; --border-width: …; --shadow: …;
  --space-section: …; --measure: …;
  --ease: cubic-bezier(…); --dur: …; --dur-fast: …;
}
```
Tailwind v4: after these tokens, import `templates/tailwind-theme.css` (maps them to `bg-bg`, `text-accent`, `font-display`, `text-hero`, `rounded-card`, `ease-brand`…). Add style-specific utilities here if any.
```

---

## Token rules (shared by every style)

- Names are fixed. Don't invent `--primary` or `--brand-500`; use the roles above so components and `remix` work across styles.
- `--color-muted` must pass 4.5:1 on `--color-bg` and `--color-surface`; `--color-accent-ink` must pass 4.5:1 on `--color-accent`.
- `--case-display`, `--weight-display`, `--tracking-display`, `--leading-display` describe the headline treatment so previews and components render it correctly.
- Type steps are fluid between 390px and 1440px.
- The `/* fonts: … */` comment is read by `style-preview.mjs`. Keep it the first line of the block.
