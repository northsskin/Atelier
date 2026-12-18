# Swiss / International

> A well-made timetable: everything in its place, nothing extra, and you trust it immediately.

## 1. Best for / avoid for
**Best for:** consultancies, architects and engineers, museums and cultural institutions, B2B services, design-literate startups, research groups, transport and civic projects, trades that want to look exact (electricians, surveyors).
**Avoid for:** cosy hospitality, kids' brands, romance (weddings), anything that should feel handmade.

## 2. Typography
**Pairing A (default):** Instrument Sans (400, 500, 600) for everything, Geist Mono (400) for figures and metadata. Google Fonts.
**Pairing B:** Schibsted Grotesk (400–800) + Schibsted Grotesk. Google Fonts.
**Pairing C:** Archivo (wdth 100–112, 400–700) + Archivo. Google Fonts.
**Paid alternative:** Neue Haas Grotesk / Helvetica Now (Monotype), Suisse Int'l (Swiss Typefaces), Basel Grotesk.
**Scale:** ratio 1.333 with one jump. Hero `clamp(3rem, 1.4rem + 6.6vw, 7.5rem)`/0.95; h2 `clamp(2rem, 1.5rem + 2.2vw, 3.5rem)`/1.0; h3 `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)`/1.15; lead 1.25rem/1.45; body 1rem → 1.0625rem/1.55; meta 0.8125rem mono.
**Weights:** display 600; body 400; labels 500.
**Case and tracking:** sentence case throughout; display −0.035em; body 0; mono meta +0.02em.
**Rules:** flush left, ragged right, always. No italics for emphasis (use weight or the accent). Numbers in tabular figures. Section numbers (1.0, 2.0) or a running index in mono.

## 3. Color
**Palette A, Paper & Signal Red (default):**
| Role | Hex |
|---|---|
| bg | `#F3F3EF` |
| surface | `#E7E7E1` |
| text | `#111111` |
| muted | `#585854` |
| line | `#CFCFC8` |
| accent | `#D7261E` |
| accent-ink | `#FFFFFF` |
**Palette B, Black & Yellow:** bg `#F5F4EE`, surface `#E9E7DD`, text `#0E0E0E`, muted `#55544E`, line `#CCCAC0`, accent `#FFD100`, accent-ink `#0E0E0E`.
**Palette C, Ink & Cobalt:** bg `#F2F1EC`, surface `#E4E3DC`, text `#121417`, muted `#565A60`, line `#CBCBC4`, accent `#1F3FD8`, accent-ink `#FFFFFF`.
**Accent rules:** red marks one thing per screen: the primary action, a key figure, a section number. Large red fields only as a single full-bleed band per page.

## 4. Layout grammar
Visible 12-column grid (optionally drawn as hairlines on a few sections), max 1440px, tight gutters (16–24px). Asymmetric: headings start at column 1, body at column 5 or 7. Information-dense: tables, lists and indexes over prose. Modules align to a baseline; images crop to the grid's column widths exactly. Overlap is rare; tension comes from scale contrast (a huge figure next to small text) and from empty columns.

## 5. Spacing
4px base. Section padding `--section-m` with tight internal spacing; dense modules separated by hairlines rather than space. Rhythm: hero (type only) → index table (dense) → full-bleed red band (statement) → two-column detail → contact block (dense).

## 6. Shape and surface
Radius 0 everywhere. No shadows. 1px rules in `line`; 2px rules in `text` for major divisions. No textures.

## 7. Imagery and art direction
Documentary, straight-on photography, often black and white or duotone (text colour + accent); hard rectangular crops aligned to columns; diagrams, maps and charts drawn in thin strokes count as imagery. Without photos: let type, numbers and diagrams carry the page.

## 8. Motion
Minimal and mechanical. Hover: underline or accent colour, 150ms `cubic-bezier(0.2, 0, 0, 1)`. Section entries: none, or a 300ms opacity fade. One allowed flourish: numbers counting only when they are real and the count is short (under 800ms). Reduced motion: none.

## 9. Signature moves
1. A running index: every section numbered in mono (`01 — Services`).
2. Huge figure + tiny label pairs ("48 h / average turnaround").
3. Tables for services and prices, with real column alignment.
4. One full-bleed accent band with a single sentence.
5. A grid overlay toggle (`G` key) as an easter egg for design-minded clients.

## 10. Component notes
**Nav:** a single line of text links at the top, flush left, with the current page in the accent; no logo graphic needed (the name in 600 is the logo). **Hero:** type only or type + one documentary photo cropped to 5 columns; headline across 9 columns. **Buttons:** rectangular, 48px, filled text-colour or accent; secondary as underlined text with →. **Cards:** avoided; use rows and tables. **Forms:** square fields with 1px borders, labels above in 500, mono help text. **Footer:** a full grid of facts (address, registration number, hours, contacts) in small type.

## 11. Copy voice
Factual and exact. Numbers first. No adjectives that can't be measured.
**Sample business:** Kessler Ingenieure, structural engineers for timber buildings.
**Sample headline:** Timber structures up to 18 storeys. Calculated, tested, signed.
**Sample subhead:** Structural design and fire engineering for mass-timber housing and offices. 140 buildings since 2011.

## 12. What kills it
Centring; rounded cards; more than one accent; Inter at default tracking; icons; decorative photography; drop shadows; Title Case. Drift to "tech dark mode" with a glowing accent turns it into generic SaaS; keep the ground light or a tinted ink, and the accent flat.

## 13. Real-world references
1950s–70s Swiss poster and corporate identity design; transit signage systems; contemporary Swiss and Dutch studio websites; well-designed annual reports.

## 14. Mixing notes
Lends layout to Big Type (Lynkwell), Retro Print and Tech Precision. Takes Bauhaus colour. Clashes with Warm Organic, Zine, Heritage.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap */
:root {
  --font-display: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
  --font-body: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SF Mono", monospace;
  --weight-display: 600; --case-display: none; --tracking-display: -0.035em; --leading-display: 0.95;
  --step-0: clamp(1rem, 0.98rem + 0.1vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem);
  --step-3: clamp(2rem, 1.5rem + 2.2vw, 3.5rem);
  --step-hero: clamp(3rem, 1.4rem + 6.6vw, 7.5rem);
  --color-bg: #F3F3EF; --color-surface: #E7E7E1; --color-text: #111111; --color-muted: #585854;
  --color-line: #CFCFC8; --color-accent: #D7261E; --color-accent-ink: #FFFFFF;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(4rem, 3rem + 5vw, 8rem); --measure: 64ch;
  --ease: cubic-bezier(0.2, 0, 0, 1); --dur: 300ms; --dur-fast: 150ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--font-mono` mapping (`font-mono`) and use `tabular-nums` on tables.
