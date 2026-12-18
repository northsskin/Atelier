# Editorial Luxe

> Opening a heavy fashion magazine: hushed, expensive, certain of itself.

## 1. Best for / avoid for
**Best for:** fashion and jewelry houses, boutique hotels, fine dining, wedding planners and photographers, high-end real estate, perfume, galleries, private members' clubs.
**Avoid for:** trades and emergency services (too slow to get to the point), discount retail, apps with dense UI, anything where the visitor is in a hurry.

## 2. Typography
**Pairing A (default):** Cormorant Garamond (300, 500, italics) + Manrope (400, 500, 600). Google Fonts.
**Pairing B:** Bodoni Moda (opsz axis, 400–600) + Inter Tight (400, 500). Google Fonts.
**Pairing C:** Instrument Serif (400 + italic) + Instrument Sans (400, 500). Google Fonts.
**Paid alternative:** Canela or Lyon Display (Commercial Type) + Söhne (Klim); GT Super + GT America.
**Scale:** ratio 1.5. Hero `clamp(3.25rem, 1.6rem + 7vw, 8.5rem)`/0.92; h2 `clamp(2.25rem, 1.5rem + 3.2vw, 4.5rem)`/1.0; h3 `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)`/1.1; lead `clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)`/1.55; body 1rem → 1.0625rem /1.7; labels 0.75rem.
**Weights:** display 300 (italic 300 for the emphasised phrase), headline numerals 500; body 400, UI 500.
**Case and tracking:** display sentence case, −0.02em (−0.03em at hero); labels all caps 0.75rem, +0.18em, Manrope 500.
**Rules:** one italic phrase per headline at most; old-style figures in running text (`font-variant-numeric: oldstyle-nums`); drop cap on the first paragraph of long reads; never bold the serif.

## 3. Color
**Palette A, Ivory & Oxblood (default):**
| Role | Hex |
|---|---|
| bg | `#F6F2EA` |
| surface | `#ECE5D8` |
| text | `#17130F` |
| muted | `#62594F` |
| line | `#D9CFBF` |
| accent | `#7A1E22` |
| accent-ink | `#F6F2EA` |
**Palette B, Stone & Bronze:** bg `#EEEDEA`, surface `#E2E0DB`, text `#141414`, muted `#5E5B56`, line `#D2CFC8`, accent `#7E5A36`, accent-ink `#F4F2EE`.
**Palette C, Noir (for evening venues):** bg `#12100E`, surface `#1C1916`, text `#ECE5D8`, muted `#A69C8E`, line `#2F2A25`, accent `#C9A979`, accent-ink `#12100E`.
**Accent rules:** under 3% of the page. Links, one rule under a key heading, the reservation button. Photography supplies the colour.

## 4. Layout grammar
12-column grid, max 1360px, generous outer margins (`clamp(1.25rem, 5vw, 6rem)`). Compose like magazine spreads: a full-bleed opener, then asymmetric pairs (a 7-column image against a 4-column text block with one column of air). Text is flush left, except short centred title pages. Captions set small beside or under images, never on top. Density is low: one idea per screen. Let images break the grid by bleeding off one edge.

## 5. Spacing
8px base. Sections `--section-l` (128–256px) for openers and statements, `--section-m` for spreads; space above headings 3× the space below. Rhythm: full-bleed opener → statement (huge air) → spread → spread (mirrored) → index of rooms/collections → quiet footer.

## 6. Shape and surface
Radius 0. No shadows. Hairlines at 1px in `line` colour, used rarely (under captions, between list rows). Images may sit in a thin mat (padding + surface background) in gallery moments.

## 7. Imagery and art direction
Large, warm, slightly underexposed photography with real grain; still life and detail crops (fabric, hands, glassware) alternating with one wide establishing shot. Ratios: 4:5 portrait, 3:2 landscape, full-bleed 16:9 or taller. Consistent grade (lifted blacks, warm mids). No people smiling at camera. Without photos: typographic title pages and designed placeholders with art-directed captions.

## 8. Motion
Slow and smooth. Image reveal by `clip-path: inset(0 0 100% 0)` → `inset(0)` over 1400ms `cubic-bezier(0.65, 0, 0.35, 1)`; headline lines rise 100% → 0 inside masks, 1000ms `cubic-bezier(0.19, 1, 0.22, 1)`, 120ms stagger. Hover: link underline draws left to right, 300ms. No parallax beyond 5%. Reduced motion: everything visible, images fade only.

## 9. Signature moves
1. One italic phrase per headline, in the light serif ("Rooms that *keep the evening.*").
2. Small-caps captions with a number: "Nº 04 — The Garden Suite".
3. A spread that pairs a tall image with a short, centred pull quote.
4. An oversized numeral or ampersand used once as a graphic.
5. A long, slow scroll with no cards anywhere.

## 10. Component notes
**Nav:** wordmark centred in the serif, two text links each side in tracked caps; transparent over the opener. **Hero:** full-bleed photograph or video, headline bottom-left at hero size, one text CTA ("Reserve →"). **Buttons:** text links with an underline, or a thin 1px outline rectangle 52px tall; no fills except the final booking action. **Cards:** none; use an index list with images on hover. **Forms:** underlined fields (bottom border only), serif labels in caps. **Footer:** address and hours set like a colophon, a short line in italics, tiny legal.

## 11. Copy voice
Sparse, sensory, unhurried. Nouns over adjectives. Short sentences, occasional fragment. Never superlatives.
**Sample business:** Maison Alder, a twelve-room hotel in a converted silk mill.
**Sample headline:** Twelve rooms. One long table. *No hurry.*
**Sample subhead:** A former silk mill on the river, restored room by room since 2019. Dinner is served at eight.

## 12. What kills it
Default card grids; centred everything; Playfair Display + Montserrat (the generic "luxury" pair); black and gold; script fonts; fake "As seen in" logos; stock champagne photos; gradient overlays; fast motion. The dark palette drifts toward nightclub if the accent turns neon or glowing: keep the accent a warm metal (`#C9A979`) or oxblood, never cyan, lime or magenta, and never with glow.

## 13. Real-world references
Print fashion magazines and their art-directed websites; small luxury hotel groups; jewelry houses' editorial lookbooks; museum exhibition microsites.

## 14. Mixing notes
Lends its type to Wellness Soft (as Aurelle does) and to Architectural. Takes Quiet Minimal colour well. Clashes with Neo-Brutalist, Playful Pop and Maximalist.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300;1,500&family=Manrope:wght@400;500;600&display=swap */
:root {
  --font-display: "Cormorant Garamond", "Iowan Old Style", Georgia, serif;
  --font-body: "Manrope", system-ui, sans-serif;
  --weight-display: 300; --case-display: none; --tracking-display: -0.025em; --leading-display: 0.92;
  --step-0: clamp(1rem, 0.98rem + 0.1vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem);
  --step-2: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
  --step-3: clamp(2.25rem, 1.5rem + 3.2vw, 4.5rem);
  --step-hero: clamp(3.25rem, 1.6rem + 7vw, 8.5rem);
  --color-bg: #F6F2EA; --color-surface: #ECE5D8; --color-text: #17130F; --color-muted: #62594F;
  --color-line: #D9CFBF; --color-accent: #7A1E22; --color-accent-ink: #F6F2EA;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(6rem, 4rem + 9vw, 14rem); --measure: 60ch;
  --ease: cubic-bezier(0.19, 1, 0.22, 1); --dur: 1000ms; --dur-fast: 300ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css` after these tokens. Add `--font-label: var(--font-body)` and a `.label` utility for the tracked caps.
