# Big Type / Poster

> The words are the picture: a few giant words filling the width, set tight, with almost nothing else on the page.

## 1. Best for / avoid for
**Best for:** agencies and studios, campaigns and non-profits with one message, events and conferences, personal brands with a point of view, product launches, bands, small brands with no photography yet.
**Avoid for:** catalogue or content-heavy sites, e-commerce with many products, accessibility-critical public information (unless the giant type is backed by clear plain sections).

## 2. Typography
**Pairing A (default):** Bricolage Grotesque (display 700–800, variable width/optical size) + Inter (400, 500). Google Fonts.
**Pairing B:** Archivo (display 800, expanded width via `font-stretch`) + Archivo (400). Google Fonts. (Our Lynkwell site's family; vary it.)
**Pairing C:** Fraunces (display 900, soft optical size, for a warmer poster) + Inter Tight (400). Google Fonts.
**Paid alternative:** Druk / Druk Wide (Commercial Type), PP Neue Machina, Obviously (OH no Type Co).
**Scale:** enormous jumps. Hero sized to fill the width: `clamp(3.5rem, 0.5rem + 13vw, 15rem)`/0.85 (or fit with JS-free `font-size: min(13vw, 15rem)`); h2 `clamp(2.5rem, 1rem + 6vw, 7rem)`/0.9; body 1.0625rem/1.6. Nothing in between: the gap between headline and body is the drama.
**Weights:** display 800; body 400.
**Case and tracking:** caps or lowercase (pick one), tracking −0.03 to −0.05em at the largest sizes; leading 0.82–0.9.
**Rules:** line breaks are designed, not left to chance (use `<br>` or spans per line on desktop, `text-wrap: balance` on mobile); one idea per screen; giant words still need real heading semantics.

## 3. Color
**Palette A, Bone & Vermilion (default):**
| Role | Hex |
|---|---|
| bg | `#EDE8DF` |
| surface | `#E2DBCF` |
| text | `#141210` |
| muted | `#57514A` |
| line | `#CFC6B7` |
| accent | `#D93A25` |
| accent-ink | `#FFFFFF` |
**Palette B, Ink on Lemon:** bg `#F2EA5E`, surface `#F7F1A0`, text `#121212`, muted `#3E3B1F`, line `#121212`, accent `#121212`, accent-ink `#F2EA5E` (a single-colour poster; the ground is the colour).
**Palette C, Black Poster:** bg `#121212`, surface `#1D1D1D`, text `#F0ECE4`, muted `#A8A39A`, line `#333333`, accent `#FF6B3D`, accent-ink `#121212`.
**Accent rules:** two colours carry the page (ground + ink); the accent is for one word, a button, or a whole section ground. Never gradient text on the giant words; never glow.

## 4. Layout grammar
Full-width type blocks, flush left or justified-to-width, stacked screen by screen; small text tucked into corners (date, location, CTA) like poster small print. 12-column grid underneath with very wide margins on the small text. Density: very low per screen, but every screen is full.

## 5. Spacing
8px base. Sections are full viewport-ish (`min-height: 80svh`) with the giant line at top or bottom, small print in the opposite corner. Rhythm: statement → statement → the plain details (what, when, where, price) → CTA as giant words → footer.

## 6. Shape and surface
Radius 0. No borders except a single full-width rule. No shadows. No textures (or one: paper grain).

## 7. Imagery and art direction
Optional. If used: one image per screen, cropped hard, sometimes behind or between lines of type (with `mix-blend-mode` only if contrast holds). Black-and-white or duotone in the two colours. Type is the hero; images are punctuation.

## 8. Motion
Scroll-tied type: giant lines slide horizontally a little as you scroll (translateX ±5vw, CSS scroll-driven animations where supported), or letters rise in once on load (staggered 30ms per line, not per letter). Hover on the CTA swaps fill colour instantly. Reduced motion: static type.

## 9. Signature moves
1. One headline filling the full width at tight leading.
2. Poster small print in the corners.
3. A whole-section colour flip for the key message.
4. Designed line breaks.
5. The CTA itself set as giant words.

## 10. Component notes
**Nav:** tiny: name left, 2–3 links right, in body size. **Hero:** the giant statement + small print + one CTA. **Buttons:** big text buttons (underline on hover) or a full-width bar. **Cards:** avoided; use giant numbered lines for lists ("01 Strategy"). **Forms:** one field + one button, big. **Footer:** the name huge, contact details small.

## 11. Copy voice
Few words with a point of view; active verbs; the headline must be worth setting at 200px.
**Sample business:** Common Ground, a campaign for more allotments in Bristol.
**Sample headline:** GROW MORE. WAIT LESS.
**Sample subhead:** Bristol has 3,400 people on allotment waiting lists. We're asking the council for 500 new plots by 2027. Add your name.

## 12. What kills it
Weak words set huge (a generic headline at 200px is worse than at 40px); gradient text; too many sizes; stock photos behind type; long paragraphs; letter-by-letter animation; neon colour on black with glow (Big Type becomes a gaming splash screen). Lynkwell shows the right way: heavy, tight, one accent, light ground.

## 13. Real-world references
Swiss and Polish poster traditions; protest placards; contemporary type-led studio identities; our own Lynkwell site's hero.

## 14. Mixing notes
Lends scale to Swiss (Lynkwell), Sport and Studio Agency. Takes colour from Retro Print or Neo-Brutalist. Clashes with Quiet Minimal, Heritage, Gallery Index (both want to be the quiet one).

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter:wght@400;500&display=swap */
:root {
  --font-display: "Bricolage Grotesque", "Arial Black", sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --weight-display: 800; --case-display: uppercase; --tracking-display: -0.04em; --leading-display: 0.85;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2.5rem, 1rem + 6vw, 7rem);
  --step-hero: clamp(3.5rem, 0.5rem + 13vw, 15rem);
  --color-bg: #EDE8DF; --color-surface: #E2DBCF; --color-text: #141210; --color-muted: #57514A;
  --color-line: #CFC6B7; --color-accent: #D93A25; --color-accent-ink: #FFFFFF;
  --radius: 0px; --radius-control: 0px; --border-width: 2px; --shadow: none;
  --space-section: clamp(4rem, 2rem + 8vw, 10rem); --measure: 56ch;
  --ease: cubic-bezier(0.7, 0, 0.2, 1); --dur: 600ms; --dur-fast: 150ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; use `text-hero leading-[0.85] tracking-[-0.04em]` and `min-h-[80svh]` sections.
