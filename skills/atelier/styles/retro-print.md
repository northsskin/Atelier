# Retro Print / Risograph

> A gig poster pinned up in a good café: two inks on cheap paper, slightly off-register, full of character.

## 1. Best for / avoid for
**Best for:** cafés and bakeries with personality, record and book shops, breweries and taprooms, festivals and gigs, small design and print studios, neighbourhood restaurants, bike shops, independent cinemas.
**Avoid for:** luxury, corporate and financial services, clinical healthcare, anything that must feel cool and precise.

## 2. Typography
**Pairing A (default):** Bagel Fat One (display) + Courier Prime (400, 700 body). Google Fonts.
**Pairing B:** Bowlby One (display) + Work Sans (400, 500). Google Fonts.
**Pairing C:** Rubik Mono One (display) + IBM Plex Sans Condensed (400, 500). Google Fonts.
**Paid alternative:** Cooper Black revivals, GT Alpina (Grilli Type) Condensed; Recoleta Black.
**Scale:** ratio 1.6, with hand-set display lines. Hero `clamp(3rem, 1rem + 8.5vw, 9rem)`/0.88; h2 `clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem)`/0.95; h3 1.375rem/1.2; body 1rem → 1.0625rem/1.6 (Courier needs the leading).
**Weights:** display as drawn (single weight); body 400, emphasis 700.
**Case and tracking:** display mixed: some lines caps, some lowercase, set at different sizes on purpose; tracking −0.01em; small labels caps +0.1em.
**Rules:** headlines can be stacked with lines in different sizes to fill a box; prices and dates big; a mono or typewriter body is part of the look.

## 3. Color
Riso is two (sometimes three) spot inks overprinting on paper. Pick two inks; the overlap (multiply) gives a third colour for free.

**Palette A, Pink & Blue on cream (default):**
| Role | Hex |
|---|---|
| bg | `#F3EEDC` |
| surface | `#E9E1C8` |
| text | `#1D2B5A` |
| muted | `#4A5068` |
| line | `#C9C0A2` |
| accent | `#F47AA8` |
| accent-ink | `#1D2B5A` |
(Second ink = text colour, a riso medium blue. Overprint pink × blue gives a purple-brown used for shadows.)
**Palette B, Teal & Orange:** bg `#F1ECDD`, surface `#E6DEC7`, text `#0E4F55`, muted `#46595A`, line `#C8C0A6`, accent `#F26B2A`, accent-ink `#0E2E31`.
**Palette C, Green & Red:** bg `#F2EEE3`, surface `#E6E0CF`, text `#16523A`, muted `#4A5A50`, line `#C9C3AF`, accent `#C0392B`, accent-ink `#FFF6EC`.
**Accent rules:** the two inks share the page roughly 70/30; text is always the darker ink, never black. The pink here is a *spot ink on paper*: it's flat, matte and never on a dark ground, never glowing.

## 4. Layout grammar
Poster-like modules: big stacked headline blocks, menu or event listings in columns, images in bold rectangles. 12-column grid with modules that span odd widths (5, 7). Things can butt up against each other; an occasional element rotated 1–3°. Density medium-high, like a printed flyer.

## 5. Spacing
8px base, compact inside modules (16–24px), medium between sections (`--section-m`). Sections separated by full-width colour bands of the second ink or by dotted rules.

## 6. Shape and surface
Radius 0 (or a fully circular badge). Borders 2px in text colour. No shadows; instead, *misregistration*: a duplicate of a headline or shape offset 2–4px in the accent ink with `mix-blend-mode: multiply`. Grain overlay 6–8% and a halftone dot pattern on images.

## 7. Imagery and art direction
Photos converted to two-colour duotone or halftone in the inks (use pre-processed assets or SVG `feColorMatrix`), slightly overexposed, cropped tight. Simple hand-cut shapes and illustrations in flat ink. Without photos: stacked type, illustrated icons of the actual products (a croissant, a record), patterns from shapes.

## 8. Motion
Minimal and playful: stamp-in (scale 1.06 → 1 with opacity) at 200ms; a misregistered layer shifting 2px on hover; marquee for event dates with pause. Use `steps(3)` for a printed jitter on one element at most. Reduced motion: static.

## 9. Signature moves
1. Misregistered duplicate headline in the second ink, multiplied.
2. Duotone photos in the two inks.
3. Stacked headline lines at different sizes filling a box.
4. A circular badge sticker with a date or price.
5. Menu or listings set like a printed flyer, with dot leaders to prices.

## 10. Component notes
**Nav:** a band of the second ink with the name in the display face; links in caps. **Hero:** big stacked type poster with a duotone photo block and a sticker; CTA as a bold rectangle. **Buttons:** 2px border, flat accent fill, square; hover offsets a misregistered shadow. **Cards:** event or product modules with a top band in ink. **Forms:** bordered fields on paper colour, typewriter labels. **Footer:** a poster-style block with hours, address and a small "printed in Leeds" joke.

## 11. Copy voice
Friendly, local, punchy, with dates and prices. A little wordplay is fine.
**Sample business:** Side B Records & Coffee, a record shop with an espresso bar in Sheffield.
**Sample headline:** New in, Friday. Coffee's on from eight.
**Sample subhead:** Second-hand soul, jazz and local releases, plus the best flat white on Division Street. Listening booths free, always.

## 12. What kills it
Too many colours (it stops being print); gradients; soft shadows; perfect alignment everywhere; generic sans body; pink or green inks moved onto a black background with glow, which turns riso charm into an arcade flyer. Keep it on paper, flat and matte.

## 13. Real-world references
Risograph print studios and their zines; independent gig posters; 1970s–80s community flyers; specialty coffee packaging.

## 14. Mixing notes
Lends colour to Swiss layouts and Local & Friendly. Takes Zine imagery. Clashes with Editorial Luxe, Corporate Refined, Chrome Futurism.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Courier+Prime:wght@400;700&display=swap */
:root {
  --font-display: "Bagel Fat One", "Cooper Black", serif;
  --font-body: "Courier Prime", "Courier New", monospace;
  --weight-display: 400; --case-display: none; --tracking-display: -0.01em; --leading-display: 0.88;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem);
  --step-hero: clamp(3rem, 1rem + 8.5vw, 9rem);
  --color-bg: #F3EEDC; --color-surface: #E9E1C8; --color-text: #1D2B5A; --color-muted: #4A5068;
  --color-line: #C9C0A2; --color-accent: #F47AA8; --color-accent-ink: #1D2B5A;
  --radius: 0px; --radius-control: 0px; --border-width: 2px; --shadow: 4px 3px 0 var(--color-accent);
  --space-section: clamp(3.5rem, 2.5rem + 4vw, 7rem); --measure: 58ch;
  --ease: cubic-bezier(0.3, 0, 0.2, 1); --dur: 300ms; --dur-fast: 150ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `mix-blend-multiply` layers for misregistration and a `.halftone` background utility.
