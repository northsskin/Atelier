# Heritage / Old World

> A wine list in a club that has been open since 1887: Caslon, small caps, a gold rule, deep green leather.

## 1. Best for / avoid for
**Best for:** wineries and wine merchants, country and town-house hotels, private members' clubs, colleges and schools with history, barristers' chambers, tailors and shirtmakers, distilleries, antique dealers, historic venues, funeral directors (in Palette B).
**Avoid for:** startups, kids, tech, anything that should feel new or casual.

## 2. Typography
**Pairing A (default):** Libre Caslon Display (display 400) + EB Garamond (400, 500, italic; small caps via `font-variant-caps`). Google Fonts.
**Pairing B:** Playfair Display SC (titles only) + Libre Caslon Text (400, 700). Google Fonts.
**Pairing C:** IM Fell English (display, sparingly) + Crimson Pro (400, 500). Google Fonts.
**Paid alternative:** Big Caslon / Adobe Caslon Pro, Mrs Eaves (Emigre), Founders Caslon.
**Scale:** classical, ratio 1.333. Hero `clamp(2.5rem, 1.5rem + 4.2vw, 5rem)`/1.05; h2 `clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem)`/1.1; h3 small caps 1.125rem +0.08em; body 1.125rem/1.65 (Garamond runs small).
**Weights:** display 400; body 400, emphasis italic rather than bold.
**Case and tracking:** display title case allowed here (it's traditional); small caps for labels, dates and names (+0.06em); old-style figures in text (`font-variant-numeric: oldstyle-nums`), lining in tables.
**Rules:** centred, symmetrical title pages are correct in this style; use ligatures and real quotation marks; a drop cap at the start of the main story.

## 3. Color
**Palette A, Parchment & Racing Green (default):**
| Role | Hex |
|---|---|
| bg | `#F1E9D8` |
| surface | `#E7DCC5` |
| text | `#1E1B16` |
| muted | `#5B5245` |
| line | `#CDBE9F` |
| accent | `#1F3D2B` |
| accent-ink | `#F1E9D8` |
Plus burgundy `#6B1E2A` (second ink, for one band or seals) and gold `#A88B4C` (rules and ornaments only; never text).
**Palette B, Mourning Grey (funeral directors, memorials):** bg `#F2F0EC`, surface `#E6E3DD`, text `#22211F`, muted `#5A5752`, line `#D0CCC4`, accent `#3B3A4A`, accent-ink `#FFFFFF`.
**Palette C, Library at Night:** bg `#1C211D`, surface `#252B26`, text `#EDE4CF`, muted `#ADA48F`, line `#3A423B`, accent `#B89A5A`, accent-ink `#1C211D`.
**Accent rules:** deep green and burgundy as fields and buttons; gold only as hairlines, ornaments and a monogram, at 1px or as SVG. No bright colours, no gradients except a very faint paper texture.

## 4. Layout grammar
Book-like: centred title pages for hero and section openers, then classical two-column text or a text column with marginal notes. 12-column grid, max 1160px; text at 60–66ch. Ornamental rules (❦ or a custom SVG flourish) between sections. Density medium.

## 5. Spacing
8px base. Sections `--section-m`, opened by a small-caps label and a rule. Rhythm: crest + name + established date → a short history in story form → rooms / wines / services as an elegant list → the people (portraits, titles) → visiting, booking, dress code → contact with address in full.

## 6. Shape and surface
Radius 0. Double rules and fine single rules; a thin inset border around key panels (like a bookplate). No shadows. Paper texture faint (3–5%). A wax-seal or crest SVG as the single ornament.

## 7. Imagery and art direction
Interiors with depth and lamplight, portraits in a painted or rich photographic style, close-ups of craft (stitching, barrels, bindings), archival photos and documents where they exist. Warm, slightly dark grade. Engravings or line drawings for illustration. Never shiny or flat-lit.

## 8. Motion
Almost none: a slow fade (600ms) for sections; a drop cap or ornament draws in once. Page transitions as a gentle cross-fade. Reduced motion: none.

## 9. Signature moves
1. A centred title page with crest, name, and "Established 1887" in small caps.
2. Drop cap opening the main story.
3. Gold hairline rules and one ornament between sections.
4. Small caps for names, dates and labels; old-style figures in text.
5. A list (wines, rooms, cloths) set like a menu with leaders and prices.

## 10. Component notes
**Nav:** centred crest with links either side in small caps; on mobile, crest and "Menu". **Hero:** centred title page over a parchment ground, or a framed interior photograph with a caption. **Buttons:** square, green fill, small caps label, gold hairline on hover. **Cards:** bookplate panels with inset borders. **Forms:** reservation or enquiry with underlined fields and a note on dress code or deposits. **Footer:** address in full, telephone, company or charity number, a closing ornament.

## 11. Copy voice
Courteous, assured, precise; history told as story, not boasts. British or formal register where it fits.
**Sample business:** Hartwell & Sons, shirtmakers on Jermyn Street since 1891.
**Sample headline:** Shirts cut by hand, since 1891.
**Sample subhead:** Made-to-measure and bespoke shirts, sewn in our workroom above the shop. Fittings by appointment, Monday to Saturday.

## 12. What kills it
Fake "olde" fonts (blackletter, Papyrus energy); too many ornaments; clip-art crests; modern UI chrome (rounded cards, gradients) fighting the type; a dark mode with glowing gold (gold glow reads as casino). Keep gold as thin ink.

## 13. Real-world references
Victorian and Edwardian printed ephemera; old wine labels; bookplates; the stationery of historic shops and colleges.

## 14. Mixing notes
Takes Quiet Minimal layout for a lighter version and Craft textures for a distillery. Lends small caps and rules to Corporate Refined. Clashes with Tech Precision, Playful Pop, Chrome Futurism, Zine.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap */
:root {
  --font-display: "Libre Caslon Display", "Big Caslon", "Georgia", serif;
  --font-body: "EB Garamond", "Garamond", "Georgia", serif;
  --weight-display: 400; --case-display: none; --tracking-display: 0em; --leading-display: 1.05;
  --step-0: clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem);
  --step-1: clamp(1.1875rem, 1.13rem + 0.3vw, 1.3125rem);
  --step-2: clamp(1.3125rem, 1.2rem + 0.5vw, 1.625rem);
  --step-3: clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem);
  --step-hero: clamp(2.5rem, 1.5rem + 4.2vw, 5rem);
  --color-bg: #F1E9D8; --color-surface: #E7DCC5; --color-text: #1E1B16; --color-muted: #5B5245;
  --color-line: #CDBE9F; --color-accent: #1F3D2B; --color-accent-ink: #F1E9D8;
  --color-burgundy: #6B1E2A; --color-gold: #A88B4C;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(4rem, 3rem + 4vw, 8rem); --measure: 64ch;
  --ease: cubic-bezier(0.25, 0.1, 0.25, 1); --dur: 600ms; --dur-fast: 200ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--color-burgundy`, `--color-gold`; use `[font-variant-caps:small-caps]` for labels.
