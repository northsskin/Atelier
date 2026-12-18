# Playful Pop

> A cereal box designed by someone with taste: bright blocks, round letters, a character who waves, all on a leash.

## 1. Best for / avoid for
**Best for:** kids' activities and classes, family attractions, consumer apps with a friendly job (budgeting, habits), snacks and drinks, toy shops, community programmes, children's dentists, pet products.
**Avoid for:** law, finance, luxury, funerals, anything needing gravity.

## 2. Typography
**Pairing A (default):** Fredoka (display 500–700) + Nunito Sans (400, 600, 700). Google Fonts.
**Pairing B:** Baloo 2 (display 600–800) + Figtree (400, 600). Google Fonts.
**Pairing C:** Chewy (display, short words only) + Lexend (400, 500). Google Fonts.
**Paid alternative:** Recoleta (Latinotype), Cooper (Monotype) for a softer retro version; Gilroy Rounded.
**Scale:** ratio 1.5. Hero `clamp(2.75rem, 1.4rem + 6vw, 6.25rem)`/0.98; h2 `clamp(2rem, 1.4rem + 2.6vw, 3.5rem)`/1.05; h3 1.375rem/1.25; body 1.0625rem/1.6.
**Weights:** display 600; body 400, emphasis 700.
**Case and tracking:** display sentence case, −0.01em; no tracked caps (they feel cold here).
**Rules:** a word in the headline can sit in a coloured pill or wobble 2°; the body stays calm and readable.

## 3. Color
**Palette A, Tomato & Sunflower (default):**
| Role | Hex |
|---|---|
| bg | `#FFF6E9` |
| surface | `#FFFFFF` |
| text | `#2A1E3B` |
| muted | `#5C5068` |
| line | `#EAD8BD` |
| accent | `#FF5A36` |
| accent-ink | `#2A1E3B` |
Block colours for sections and cards, each with dark text: sunflower `#FFC93C`, sky `#6CC5F0`, mint `#7ED7A8`, pink `#FF8FB1`.
**Palette B, Grape & Lemon:** bg `#FBF7FF`, surface `#FFFFFF`, text `#24193A`, muted `#5A5070`, line `#E3D9F2`, accent `#7A4DFF`, accent-ink `#FFFFFF` (blocks: lemon `#FFE45C`, peach `#FFB38A`, aqua `#8EE3D8`).
**Palette C, Seaside:** bg `#F2FAFB`, surface `#FFFFFF`, text `#13314A`, muted `#4A6275`, line `#CFE6EA`, accent `#FF7A59`, accent-ink `#13314A` (blocks: sand `#FFD98E`, sea `#58C1D9`, coral `#FF9F8A`).
**Accent rules:** one action colour (the accent); the four blocks belong to sections or categories, one per section, never all four in one component. Text on blocks is always the dark text colour.

## 4. Layout grammar
Chunky, friendly modules: big rounded panels in block colours, stacked with slight overlaps; illustrations breaking out of their containers. 12-column grid, max 1200px. Asymmetry from illustrations, not from type. Density medium; things feel touchable.

## 5. Spacing
8px base, generous padding inside panels (32–56px). Sections `--section-m`, often with a panel colour change and a wavy or scalloped edge (SVG) between some, not all. Rhythm: hero with character → "how it works" as 3 numbered blocks → age groups or products as colour-coded cards → parents' quotes → timetable / prices → big friendly CTA panel.

## 6. Shape and surface
Radius 24–32px for panels, 999px for buttons and chips. Borders 2–3px in text colour on illustrations and some cards (a sticker look). Shadows: a solid offset `0 6px 0` in a darker tint of the block colour, which makes buttons feel pressable. No glass, no glow.

## 7. Imagery and art direction
A simple mascot or set of shapes with faces, drawn in flat colour with a dark outline (commission or draw SVGs; don't use generic AI mascots). Photos of real kids and families, bright natural light, cut out or in rounded frames. Product shots on block-colour backgrounds. Without illustration budget: shapes and stickers with words on them carry it.

## 8. Motion
Springy but brief: buttons press down 3px on active (shadow shrinks); cards lift 4px on hover with `cubic-bezier(0.34, 1.56, 0.64, 1)` over 250ms; the mascot blinks or waves once on load. Never bounce body text or whole sections. Reduced motion: no spring, no wave, instant states.

## 9. Signature moves
1. Pressable buttons with a solid colour offset shadow.
2. Section panels in block colours with one scalloped edge.
3. A mascot or face-shape that appears in 2–3 places with different poses.
4. A highlighted word in the headline in a tilted pill.
5. Colour-coded categories (age groups, flavours) that stay consistent across the site.

## 10. Component notes
**Nav:** rounded bar with the logo, 4 links and a pill CTA; on mobile a big friendly menu panel. **Hero:** headline + mascot + one CTA + a short reassurance line (ages, price, location). **Buttons:** pill, 52px, accent fill, offset shadow. **Cards:** block-colour panels with a sticker label. **Forms:** rounded fields with thick borders, big labels, friendly error messages ("Oops, that email's missing an @"). **Footer:** a final panel with a wave edge, mascot waving, contact details.

## 11. Copy voice
Warm, upbeat, short; speaks to parents and kids at once. No baby talk, no exclamation pile-ups (one per page, max).
**Sample business:** Mudlarks, Saturday outdoor-play sessions for 4–8-year-olds in Bristol.
**Sample headline:** Muddy knees, big ideas.
**Sample subhead:** Two-hour outdoor sessions every Saturday in Eastville Park: den building, bug hunts and a proper snack. £12 a child, siblings half price.

## 12. What kills it
Every colour on every element; generic 3D blob mascots; bouncy animation on everything; Comic Sans energy in body text; purple gradients; a dark "gamer" mode with neon colours and glow (kids' products drift here fast; keep it on a light, sunny ground).

## 13. Real-world references
Contemporary children's book design; good kids' product packaging; family attractions and museum learning programmes with illustrated identities.

## 14. Mixing notes
Takes Bauhaus shapes for an educational version; lends warmth to Local & Friendly. Clashes with Corporate Refined, Heritage, Dark Cinematic, Editorial Luxe.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Fredoka:wght@500..700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700&display=swap */
:root {
  --font-display: "Fredoka", "Arial Rounded MT Bold", sans-serif;
  --font-body: "Nunito Sans", system-ui, sans-serif;
  --weight-display: 600; --case-display: none; --tracking-display: -0.01em; --leading-display: 0.98;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2rem, 1.4rem + 2.6vw, 3.5rem);
  --step-hero: clamp(2.75rem, 1.4rem + 6vw, 6.25rem);
  --color-bg: #FFF6E9; --color-surface: #FFFFFF; --color-text: #2A1E3B; --color-muted: #5C5068;
  --color-line: #EAD8BD; --color-accent: #FF5A36; --color-accent-ink: #2A1E3B;
  --color-sun: #FFC93C; --color-sky: #6CC5F0; --color-mint: #7ED7A8; --color-pink: #FF8FB1;
  --radius: 28px; --radius-control: 999px; --border-width: 2px; --shadow: 0 6px 0 #C7401F;
  --space-section: clamp(4rem, 3rem + 4.5vw, 8rem); --measure: 60ch;
  --ease: cubic-bezier(0.34, 1.56, 0.64, 1); --dur: 250ms; --dur-fast: 120ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add the four block colours to `@theme` for `bg-sun`, `bg-sky`, etc.
