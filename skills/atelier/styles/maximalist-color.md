# Maximalist Color

> An ice-cream parlour designed by a textile artist: clashing colours on purpose, pattern everywhere, pure joy, still organised.

## 1. Best for / avoid for
**Best for:** ice cream and dessert shops, toy shops, festivals and parades, queer nightlife and Pride events, playful fashion and accessories, kids' parties and events, pottery-painting cafés, colourful homeware, florists with attitude.
**Avoid for:** finance, healthcare, grief services, B2B, anything where calm equals trust.

## 2. Typography
**Pairing A (default):** Bungee (display) + Rubik (400, 500, 700) + DM Serif Display (italic accent words). Google Fonts.
**Pairing B:** Shrikhand (display, short words) + Outfit (400, 600). Google Fonts.
**Pairing C:** Titan One (display) + Nunito (400, 700). Google Fonts.
**Paid alternative:** Gooper (Gooper Type), Ginto Nord (Dinamo), Roxborough (for a bold serif version).
**Scale:** ratio 1.5+. Hero `clamp(3rem, 1rem + 8.5vw, 9rem)`/0.9; h2 `clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem)`/0.95; h3 1.5rem/1.2; body 1.0625rem/1.6.
**Weights:** display as drawn; body 400, emphasis 700.
**Case and tracking:** display caps or mixed; body normal.
**Rules:** the noise lives in colour and pattern, so the body text is calm, dark and on a light panel; never put paragraphs on pattern.

## 3. Color
**Palette A, Sundae (default):**
| Role | Hex |
|---|---|
| bg | `#FFE8D6` |
| surface | `#FFFFFF` |
| text | `#2B0F3A` |
| muted | `#5E4466` |
| line | `#2B0F3A` |
| accent | `#FF2E88` |
| accent-ink | `#2B0F3A` |
Pattern and block colours (all with aubergine text): tangerine `#FF8A1F`, cobalt `#2D3FE0` (white text), lilac `#C7A6FF`, butter `#FFD84D`.
**Palette B, Tropical:** bg `#FFF3C7`, surface `#FFFFFF`, text `#122B2A`, muted `#41504E`, line `#122B2A`, accent `#FF5D3A`, accent-ink `#122B2A` (blocks: teal `#13A89E`, pink `#FF9AC1`, violet `#6B4BD8` with white text).
**Palette C, Disco Daylight:** bg `#F4ECFF`, surface `#FFFFFF`, text `#1E1035`, muted `#544567`, line `#1E1035`, accent `#FF4FA3`, accent-ink `#1E1035` (blocks: orange `#FF9B42`, sky `#62B6FF`, lemon `#FFE45E`).
**Accent rules:** many colours, but a *fixed palette* of five assigned to categories, sections and patterns; every pairing of text and ground is checked for contrast. Colour sits on a light ground or in blocks; this style is daytime joy, not a dark room with neon. No glow, no lime-on-black, no rainbow gradients.

## 4. Layout grammar
Dense and layered, but on a grid: colour-block sections, patterned borders, stickers and shapes overlapping section edges, product photos cut out on colour. 12-column grid, max 1320px. Every section has one colour role; reading panels are white or the ground. Density high.

## 5. Spacing
8px base. Sections `--section-m`, each in its own colour block, with patterned dividers (checks, waves, dots) 24–48px tall. Rhythm: hero (colour, giant name, product cut-out) → flavours / products in colour-coded tiles → what's on (events) → a patterned "visit us" block → order / book.

## 6. Shape and surface
Mixed on purpose but systematic: blobs and circles for stickers, 24px radius for tiles, 999px for buttons. Borders 3px in the text colour. Shadows: hard offset in a contrasting palette colour (`6px 6px 0 #2D3FE0`). Patterns as CSS gradients or SVG tiles (checkerboard, polka dot, wavy stripes).

## 7. Imagery and art direction
Products and people on solid colour backgrounds (shoot on coloured paper or cut out), saturated but natural colour grading, playful props. Illustrations: flat, bold, with the palette only. Never generic stock, never AI-generated pattern soup.

## 8. Motion
Joyful but bounded: stickers wobble once on view (rotate ±3°, 400ms, overshoot), patterns drift slowly (background-position, 30s loop, paused when off-screen), buttons squash on press. One marquee max, with pause. Reduced motion: everything still.

## 9. Signature moves
1. Colour-block sections, each owning one palette colour.
2. Patterned dividers (checks, waves, dots).
3. Cut-out product photos on solid colour.
4. Stickers overlapping section edges.
5. A mixed display headline with one italic serif word.

## 10. Component notes
**Nav:** a colour bar with the logo in the display face and pill links. **Hero:** giant name or offer + cut-out product + sticker with hours or price. **Buttons:** pill, accent fill, 3px border, hard offset shadow. **Cards:** colour tiles with white inner panels for text. **Forms:** white panel with thick-bordered fields. **Footer:** patterned band, hours, address, socials.

## 11. Copy voice
Exuberant but clear; puns allowed once; the facts (hours, prices, location) still plain.
**Sample business:** Scoop Theory, a small-batch ice-cream shop in Brighton with 24 rotating flavours.
**Sample headline:** 24 flavours. Zero chill.
**Sample subhead:** Small-batch ice cream churned every morning on Gardner Street. Today: burnt honey, blood orange sorbet and a very serious pistachio.

## 12. What kills it
Colour without a system (random per element); text on patterns; rainbow gradients; neon on black with glow (that's a nightclub cliché, not joy); too many fonts; unreadable contrast on block colours.

## 13. Real-world references
Memphis-era design; contemporary textile and homeware brands; ice-cream and sweet-shop packaging; Pride and carnival graphics.

## 14. Mixing notes
Takes layout discipline from Neo-Brutalist or Swiss; lends colour to Playful Pop and Zine. Clashes with Quiet Minimal, Corporate Refined, Architectural, Heritage.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Bungee&family=Rubik:wght@400;500;700&family=DM+Serif+Display:ital@1&display=swap */
:root {
  --font-display: "Bungee", "Arial Black", sans-serif;
  --font-body: "Rubik", system-ui, sans-serif;
  --font-accent: "DM Serif Display", "Georgia", serif;
  --weight-display: 400; --case-display: uppercase; --tracking-display: 0em; --leading-display: 0.9;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem);
  --step-3: clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem);
  --step-hero: clamp(3rem, 1rem + 8.5vw, 9rem);
  --color-bg: #FFE8D6; --color-surface: #FFFFFF; --color-text: #2B0F3A; --color-muted: #5E4466;
  --color-line: #2B0F3A; --color-accent: #FF2E88; --color-accent-ink: #2B0F3A;
  --color-tangerine: #FF8A1F; --color-cobalt: #2D3FE0; --color-lilac: #C7A6FF; --color-butter: #FFD84D;
  --radius: 24px; --radius-control: 999px; --border-width: 3px; --shadow: 6px 6px 0 #2D3FE0;
  --space-section: clamp(3.5rem, 2.5rem + 4vw, 7rem); --measure: 58ch;
  --ease: cubic-bezier(0.34, 1.56, 0.64, 1); --dur: 400ms; --dur-fast: 150ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add the four block colours and pattern utilities (`bg-checks`, `bg-dots`) as `@utility` rules.
