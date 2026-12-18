# Gallery / Portfolio Index

> A list of work, set like a museum wall label; hover a line and the picture appears. The work is the design.

## 1. Best for / avoid for
**Best for:** photographers, illustrators, film directors and editors, small design studios, artists, set designers, stylists, curators, writers with published work.
**Avoid for:** e-commerce, services that need explaining, local businesses whose customers want prices and phone numbers first.

## 2. Typography
**Pairing A (default):** Schibsted Grotesk (400–600) for everything + Fragment Mono (index data). Google Fonts.
**Pairing B:** Instrument Sans (400–600) + Instrument Sans; years and numbers in tabular figures. Google Fonts.
**Pairing C:** Spectral (400) for everything, Spectral Italic for titles of works. A serif version for writers and curators. Google Fonts.
**Paid alternative:** Neue Montreal (Pangram Pangram), Favorit (Dinamo), Lyon Text (Commercial Type) for a serif version.
**Scale:** almost flat. The index line *is* the display: `clamp(1.5rem, 1rem + 2.2vw, 3rem)`/1.1; name/hero `clamp(1.75rem, 1rem + 3vw, 3.5rem)`; body 0.9375rem → 1rem/1.55; data 0.8125rem.
**Weights:** 400 for most; 500–600 for the name only.
**Case and tracking:** sentence case; titles of works in italic (if serif) or in quotes; tracking 0 to −0.01em.
**Rules:** columns of the index align on a strict grid (title / client / type / year); numbers tabular.

## 3. Color
**Palette A, White Wall (default):**
| Role | Hex |
|---|---|
| bg | `#FAFAF7` |
| surface | `#F0F0EC` |
| text | `#111111` |
| muted | `#636360` |
| line | `#E0E0DB` |
| accent | `#FF3B00` |
| accent-ink | `#111111` |
The accent appears only on hover and focus (the row turns accent, or the title underlines in accent).
**Palette B, Black Box:** bg `#0F0F0F`, surface `#1A1A1A`, text `#EDEDED`, muted `#9A9A9A`, line `#2A2A2A`, accent `#EDEDED`, accent-ink `#0F0F0F` (no colour at all; hover inverts the row).
**Palette C, Paper Archive:** bg `#EFEBE3`, surface `#E4DED2`, text `#1C1A17`, muted `#5F5A52`, line `#D3CCBF`, accent `#2340C9`, accent-ink `#FFFFFF`.
**Accent rules:** zero colour in the chrome at rest. The images bring colour; the interface steps back.

## 4. Layout grammar
A text index as the home page: one row per project, columns for title, client, discipline and year; hovering a row reveals a floating preview image (desktop) or a thumbnail inline (mobile). Project pages are image sequences at full width or in a strict 2-up, with a short text column. 12-column grid, max none (use the full width with 24–40px margins). Density: high for the index, low for project pages.

## 5. Spacing
4px base (tight rows). Index rows 12–20px vertical padding with hairline dividers. Project pages: image gaps 8–16px (tight, like contact sheets) or 120px+ (gallery); pick one per site. Sections are few: index, about, contact.

## 6. Shape and surface
Radius 0. Hairline rules only. No shadows, no cards, no backgrounds behind images.

## 7. Imagery and art direction
The client's work, at its real aspect ratios, never cropped to fit a card. High-resolution, correctly colour-managed, `srcset` sizes. Video as muted loops with a poster frame. If the work is mixed-media, give each project its own cover frame chosen by the artist.

## 8. Motion
Responsive to the cursor: the preview image follows the pointer with a 120ms lerp; rows change colour instantly on hover; project pages load with a quick fade (200ms). Filters (by discipline/year) reflow the list without animating each row. Reduced motion: preview appears in a fixed position, no follow.

## 9. Signature moves
1. The text index as home page with hover previews.
2. Columns that align like a spreadsheet of the work.
3. Accent only on hover.
4. Image sequences at true aspect ratios, no crops.
5. A plain-text "Information" page with clients, press and contact.

## 10. Component notes
**Nav:** name top-left; "Index, Information, Contact" top-right; nothing else. **Hero:** none; the index starts at the top, or one full-bleed recent piece with a caption. **Buttons:** none; text links. **Cards:** none. **Forms:** usually none; email address as a mailto link (obfuscated against scrapers only if the user asks). **Footer:** one line: name, year, email, Instagram.

## 11. Copy voice
Minimal and factual; credits matter. First person or name, never "we" for a solo artist.
**Sample business:** Ines Varga, a documentary photographer in Lisbon.
**Sample headline:** Ines Varga, photographer. Portraits, rivers, work.
**Sample subhead:** Editorial and long-form documentary for The Guardian, Monocle and NGOs across southern Europe. Represented by North Agency.

## 12. What kills it
Rounded image cards with drop shadows; a masonry grid that crops everything; heavy branding; "Hi, I'm…" hero with a waving emoji; dark mode with neon accent hovers and glowing cursors (keep hovers in one quiet accent or pure inversion).

## 13. Real-world references
Museum wall labels and exhibition catalogues; contact sheets; the index pages of independent photographers' and directors' sites.

## 14. Mixing notes
Lends the index to Architectural, Studio Agency and Dark Cinematic. Takes Editorial Mono's data columns. Clashes with Local & Friendly, Playful Pop, Maximalist.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..600&family=Fragment+Mono&display=swap */
:root {
  --font-display: "Schibsted Grotesk", system-ui, sans-serif;
  --font-body: "Schibsted Grotesk", system-ui, sans-serif;
  --font-mono: "Fragment Mono", ui-monospace, monospace;
  --weight-display: 500; --case-display: none; --tracking-display: -0.01em; --leading-display: 1.1;
  --step-0: clamp(0.9375rem, 0.92rem + 0.1vw, 1rem);
  --step-1: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-2: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-3: clamp(1.5rem, 1rem + 2.2vw, 3rem);
  --step-hero: clamp(1.75rem, 1rem + 3vw, 3.5rem);
  --color-bg: #FAFAF7; --color-surface: #F0F0EC; --color-text: #111111; --color-muted: #636360;
  --color-line: #E0E0DB; --color-accent: #FF3B00; --color-accent-ink: #111111;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(3rem, 2rem + 4vw, 6rem); --measure: 60ch;
  --ease: cubic-bezier(0.2, 0, 0, 1); --dur: 200ms; --dur-fast: 80ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; build the index as a CSS grid with `grid-cols-[2fr_1fr_1fr_auto]`.
