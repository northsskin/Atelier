# Quiet Minimal / Japandi

> A tea room in the morning: rice paper, oiled wood, one object in the light, and time to look at it.

## 1. Best for / avoid for
**Best for:** ceramicists and makers of objects, tea and coffee merchants, interior and furniture studios, boutique stays and onsen-style spas, therapists and counsellors, slow fashion, florists, independent bookshops.
**Avoid for:** discount retail, events and nightlife, trades that need the phone number shouting, kids.

## 2. Typography
**Pairing A (default):** Shippori Mincho (400, 500) + Zen Kaku Gothic New (400, 500). Google Fonts. Both cover Latin and Japanese.
**Pairing B:** Newsreader (300, 400, italics; opsz) + Work Sans (400). Google Fonts.
**Pairing C:** Gilda Display + Jost (300, 400). Google Fonts.
**Paid alternative:** Tiempos Text (Klim) + Untitled Sans; Romie (Displaay) + Neue Haas Unica.
**Scale:** ratio 1.2: deliberately small. Hero `clamp(1.875rem, 1.5rem + 1.6vw, 2.875rem)`/1.25; h2 `clamp(1.5rem, 1.3rem + 0.9vw, 2rem)`/1.3; h3 1.125rem/1.4; body 0.9375rem → 1rem/1.9; labels 0.75rem.
**Weights:** display 400; body 400; nothing heavier than 500.
**Case and tracking:** sentence case; display +0.01em (serifs at small display sizes like a touch of air); labels caps +0.2em in the gothic.
**Rules:** generous line height (1.8–2.0) on body; short paragraphs; vertical text (`writing-mode: vertical-rl`) allowed for one label or Japanese phrase as an accent.

## 3. Color
**Palette A, Rice Paper & Walnut (default):**
| Role | Hex |
|---|---|
| bg | `#EFEBE4` |
| surface | `#E6E0D6` |
| text | `#2B2723` |
| muted | `#655D54` |
| line | `#D3CBBE` |
| accent | `#6E4F35` |
| accent-ink | `#F5F2EC` |
**Palette B, Ash & Moss:** bg `#ECECE8`, surface `#E1E1DB`, text `#262824`, muted `#5E625A`, line `#CFD0C8`, accent `#55613F`, accent-ink `#F3F3EF`.
**Palette C, Charcoal Room (evening):** bg `#24221F`, surface `#2D2A26`, text `#E6E0D6`, muted `#A79E92`, line `#3B3732`, accent `#C2A27C`, accent-ink `#24221F`.
**Accent rules:** barely there: links, one small mark, the active state. Colour comes from materials in the photographs.

## 4. Layout grammar
Asymmetric and sparse: a 12-column grid used mostly empty. Text blocks narrow (5 columns) and offset; images small to medium, placed off-centre with large margins around them, like objects on a table. One element per view is normal. Lists of products as a calm grid with lots of space between items. Never full-bleed photography with text on top.

## 5. Spacing
8px base, very generous. Sections `--section-l`; space between a heading and its text small, space around groups very large. Rhythm is slow and even, with one tighter band (opening hours, prices) for contrast.

## 6. Shape and surface
Radius 0–2px. No shadows. 1px hairlines used sparingly. Optional paper texture at 2% opacity. Natural materials in photos do the surface work.

## 7. Imagery and art direction
Still life in soft daylight: one object, lots of negative space, natural materials (clay, linen, wood, paper), muted colour, slight warmth. Ratios 4:5 and 1:1, placed at modest sizes. People shown as hands at work, never posed portraits. Without photos: empty space and type are enough; a single hand-drawn ensō or line can mark a section.

## 8. Motion
Slow, soft, rare. Fades only: opacity 0 → 1 over 1200ms `cubic-bezier(0.4, 0, 0.2, 1)`; images fade and drift 8px. Hover: text colour shift 400ms. No marquees, no parallax, no scroll scenes. Reduced motion: none.

## 9. Signature moves
1. Small type at large distances: a 40px headline alone in a full screen of paper.
2. Objects photographed like museum pieces with a tiny caption (name, material, size, price).
3. A single vertical label or kanji-style mark in the margin.
4. Hairline divider with a small centred dot.
5. Opening hours and prices set as a quiet table.

## 10. Component notes
**Nav:** small text links, wordmark in the mincho, no CTA button (a quiet "Visit" or "Shop" link). **Hero:** a small headline offset to one side and one photograph placed asymmetrically; no buttons, or one text link. **Buttons:** text with a thin underline; if a button is needed, 1px outline, 44px, square. **Cards:** none; products are image + caption. **Forms:** bottom-border fields, lots of space. **Footer:** address, hours, a single line of thanks.

## 11. Copy voice
Calm, few words, present tense. Describe materials and time. No exclamation marks, no urgency.
**Sample business:** Kiln & Grain, a ceramics studio and tea room in Hebden Bridge.
**Sample headline:** Cups thrown by hand, fired twice, used every day.
**Sample subhead:** A small studio and tea room by the canal. Open Thursday to Sunday, ten until four.

## 12. What kills it
Filling the space ("it looks empty"); standard card grids; sans-serif-only systems at default sizes; bright white backgrounds; stock spa imagery with orchids and stones; urgency banners; any motion faster than 600ms. In the dark palette, never let the accent drift to a cool glowing tone; keep it a warm wood or brass.

## 13. Real-world references
Japanese and Scandinavian craft shops online; museum shop catalogues; small-batch ceramic studios' sites; minimalist interior magazines.

## 14. Mixing notes
Lends layout and colour to Editorial Luxe and Heritage type. Takes Architectural imagery. Clashes with Maximalist, Neo-Brutalist, Playful Pop, Sport.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500&family=Zen+Kaku+Gothic+New:wght@400;500&display=swap */
:root {
  --font-display: "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", Georgia, serif;
  --font-body: "Zen Kaku Gothic New", "Hiragino Sans", system-ui, sans-serif;
  --weight-display: 400; --case-display: none; --tracking-display: 0.01em; --leading-display: 1.25;
  --step-0: clamp(0.9375rem, 0.92rem + 0.1vw, 1rem);
  --step-1: clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem);
  --step-2: clamp(1.125rem, 1.08rem + 0.2vw, 1.25rem);
  --step-3: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  --step-hero: clamp(1.875rem, 1.5rem + 1.6vw, 2.875rem);
  --color-bg: #EFEBE4; --color-surface: #E6E0D6; --color-text: #2B2723; --color-muted: #655D54;
  --color-line: #D3CBBE; --color-accent: #6E4F35; --color-accent-ink: #F5F2EC;
  --radius: 2px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(6rem, 4rem + 10vw, 15rem); --measure: 52ch;
  --ease: cubic-bezier(0.4, 0, 0.2, 1); --dur: 1200ms; --dur-fast: 400ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`. Prefer `leading-loose` on body and large `gap`s.
