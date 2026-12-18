# Warm Organic

> A sunny kitchen table: earthy colour, soft shapes, things made by people who like what they make.

## 1. Best for / avoid for
**Best for:** natural food and drink brands, plant shops, farms and farm shops, DTC wellness and personal care, family-run producers, community gardens, children's clothing in natural fabrics, vegetarian restaurants.
**Avoid for:** finance and law, enterprise tech, luxury that should feel cool and distant.

## 2. Typography
**Pairing A (default):** Fraunces (opsz 9–144, 400–700; use high opsz for display) + Figtree (400, 500, 600) + Caveat (hand-written annotations, sparingly). Google Fonts.
**Pairing B:** Young Serif + Instrument Sans + Caveat. Google Fonts.
**Pairing C:** Gloock + Karla. Google Fonts.
**Paid alternative:** Recoleta (Latinotype) + Apercu (Colophon); Cooper BT revivals.
**Scale:** ratio 1.4. Hero `clamp(2.75rem, 1.5rem + 5.4vw, 6.25rem)`/0.98; h2 `clamp(2rem, 1.45rem + 2.4vw, 3.5rem)`/1.05; h3 1.5rem/1.2; lead 1.25rem/1.5; body 1.0625rem/1.65.
**Weights:** display 600 with soft, wonky shapes (Fraunces at large opsz); body 400.
**Case and tracking:** sentence case; display −0.015em; labels sentence case in Figtree 600 (not caps).
**Rules:** one hand-written annotation per section at most ("picked this morning →"), in Caveat at 1.375rem, rotated −3°, with a drawn arrow.

## 3. Color
**Palette A, Oat & Terracotta (default):**
| Role | Hex |
|---|---|
| bg | `#F4EDE1` |
| surface | `#EADCC6` |
| text | `#2E2A20` |
| muted | `#625949` |
| line | `#D9C9AE` |
| accent | `#B4502A` |
| accent-ink | `#FFF8EE` |
**Palette B, Sage & Clay:** bg `#EEF0E6`, surface `#DFE4D2`, text `#262B20`, muted `#596050`, line `#CCD3BC`, accent `#9A5236`, accent-ink `#FBF8F1`.
**Palette C, Sun & Olive:** bg `#FAF1DA`, surface `#F1DFB4`, text `#2D2A1C`, muted `#625B42`, line `#E2CF9E`, accent `#5F6B2A`, accent-ink `#FCF8EA`.
**Accent rules:** terracotta on buttons and drawn marks; secondary earth tones (olive `#6B7A3A`, mustard `#C9962E`) only for illustration and section bands.

## 4. Layout grammar
12 columns, max 1280px, soft asymmetry. Photos masked into organic shapes (arches, pebbles) and overlapping section edges; text flush left beside them. Sections alternate between paper-coloured bands. Density medium. Product grids with irregular image shapes but aligned captions.

## 5. Spacing
8px base, comfortable. Sections `--section-m`; bands carry rhythm. Pattern: hero with arch-masked photo → "how it's made" three steps with drawings → product grid → story band in sage → visit/stockists → footer.

## 6. Shape and surface
Radius 24px on images and panels, full pill on buttons. Organic masks via `border-radius: 58% 42% 46% 54% / 47% 53% 47% 53%` or arch (`border-radius: 999px 999px 0 0`). No hard shadows; a very soft one at most. Paper grain overlay 4%. Hand-drawn SVG underlines and arrows.

## 7. Imagery and art direction
Warm, sunlit, natural photography: produce, hands, kitchens, gardens, real people mid-task. Slight warmth in the grade, soft shadows. Ratios 4:5 and 1:1, with arch or pebble masks. Illustrations: simple ink line drawings of produce and tools, single stroke weight, in `text` colour with one earth fill. Without photos: line drawings + colour bands.

## 8. Motion
Gentle and a little bouncy at small scale. Entrances fade up 16px over 700ms `cubic-bezier(0.22, 0.61, 0.36, 1)`. Hand-drawn underlines draw on (SVG `stroke-dashoffset`) once, 900ms. Hover on product images: mask morphs slightly, 400ms. Reduced motion: drawings shown complete.

## 9. Signature moves
1. Arch- or pebble-masked photos overlapping section edges.
2. Hand-drawn underline under one word of each headline.
3. Caveat annotations with arrows pointing at real details.
4. Line-drawn produce or tools as section markers.
5. Paper grain over everything.

## 10. Component notes
**Nav:** wordmark in Fraunces, links in Figtree, pill CTA in terracotta. **Hero:** split with an arch-masked photo, headline with a drawn underline, one pill button and a hand-written note. **Buttons:** pill, 48px, terracotta fill; secondary outline in text colour. **Cards:** rounded product tiles with no borders; price set in Fraunces. **Forms:** rounded fields on surface colour, friendly labels. **Footer:** sage band, a drawing, the farm address and market days.

## 11. Copy voice
Warm, first person plural, specific about ingredients and people. Light humour.
**Sample business:** Hollow Oak Farm, organic vegetable boxes in East Sussex.
**Sample headline:** Vegetables picked on Monday, at your door by Tuesday.
**Sample subhead:** Thirty-one kinds of vegetable from our fields near Lewes, packed in boxes that come back to us.

## 12. What kills it
Gradient blobs pretending to be "organic" shapes; stock salad photos; too many hand-drawn elements (it becomes a template); script fonts for body; green-washed palettes of mint and teal; rounded everything with no structure underneath. Never shift the green toward lime or neon; natural greens are olive, moss and sage.

## 13. Real-world references
Independent food brands' packaging translated to the web; farm shop and bakery sites; seed catalogues; illustrated cookbook layouts.

## 14. Mixing notes
Lends colour to Local & Friendly and Craft. Takes Wellness Soft spacing. Clashes with Swiss, Tech Precision, Dark Cinematic.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Figtree:wght@400;500;600&family=Caveat:wght@500&display=swap */
:root {
  --font-display: "Fraunces", "Cooper Black", Georgia, serif;
  --font-body: "Figtree", system-ui, sans-serif;
  --font-hand: "Caveat", "Bradley Hand", cursive;
  --weight-display: 600; --case-display: none; --tracking-display: -0.015em; --leading-display: 0.98;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem);
  --step-2: clamp(1.375rem, 1.25rem + 0.5vw, 1.625rem);
  --step-3: clamp(2rem, 1.45rem + 2.4vw, 3.5rem);
  --step-hero: clamp(2.75rem, 1.5rem + 5.4vw, 6.25rem);
  --color-bg: #F4EDE1; --color-surface: #EADCC6; --color-text: #2E2A20; --color-muted: #625949;
  --color-line: #D9C9AE; --color-accent: #B4502A; --color-accent-ink: #FFF8EE;
  --radius: 24px; --radius-control: 999px; --border-width: 1px; --shadow: 0 12px 30px -18px rgba(46, 42, 32, 0.35);
  --space-section: clamp(4.5rem, 3rem + 6vw, 9rem); --measure: 60ch;
  --ease: cubic-bezier(0.22, 0.61, 0.36, 1); --dur: 700ms; --dur-fast: 200ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--font-hand` (`font-hand`) and an `.arch` utility for `border-radius: 999px 999px 0 0`.
