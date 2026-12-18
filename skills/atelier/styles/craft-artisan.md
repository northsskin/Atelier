# Craft / Artisan

> A paper bag stamped by hand: kraft, slab type, a batch number, and the name of the person who made it.

## 1. Best for / avoid for
**Best for:** bakeries, butchers and delis, coffee roasters, breweries and distilleries, cheese shops, barbers, furniture makers, leatherworkers, farm shops, market stalls, small-batch candle and soap makers.
**Avoid for:** tech, clinics, finance, anything that needs to feel new or clinical.

## 2. Typography
**Pairing A (default):** Alfa Slab One (display) + Libre Franklin (400, 500, 600) + Caveat (hand notes, rare). Google Fonts.
**Pairing B:** Zilla Slab (display 600–700) + Source Sans 3 (400, 600). Google Fonts.
**Pairing C:** Abril Fatface (display) + Karla (400, 600) + Reenie Beanie (hand notes). Google Fonts.
**Paid alternative:** Sentinel or Archer (Hoefler&Co), Brandon Grotesque for labels; or a commissioned hand-lettered wordmark.
**Scale:** ratio 1.414. Hero `clamp(2.5rem, 1.3rem + 5.2vw, 5.75rem)`/0.95; h2 `clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem)`/1.05; h3 1.25rem/1.25 (often caps label style); body 1.0625rem/1.65.
**Weights:** display as drawn; body 400, labels 600.
**Case and tracking:** display mixed; labels and small headings caps +0.12em (like a printed label); batch numbers and dates in tabular figures.
**Rules:** the hand font only for one or two annotations ("baked at 4am"), never for paragraphs or buttons.

## 3. Color
**Palette A, Kraft & Brick (default):**
| Role | Hex |
|---|---|
| bg | `#E7D9BF` |
| surface | `#F3EBDD` |
| text | `#2A1F16` |
| muted | `#5E4D3C` |
| line | `#C3AE8A` |
| accent | `#A0361F` |
| accent-ink | `#FFF8EE` |
Secondary ink: bottle green `#2F4A3A` (for one band, stamps, or a second label colour).
**Palette B, Butcher's Paper:** bg `#F2EEE6`, surface `#FFFFFF`, text `#1F1A17`, muted `#57504A`, line `#D6CEC2`, accent `#8C1D18`, accent-ink `#FFFFFF`.
**Palette C, Roastery Dark:** bg `#211A15`, surface `#2D241D`, text `#EFE4D2`, muted `#B3A48F`, line `#45382C`, accent `#D08C3E`, accent-ink `#211A15`.
**Accent rules:** brick (or the secondary ink) behaves like a rubber stamp: prices, badges, a "new batch" label, buttons. Paper tones stay dominant. No gradients except a faint paper texture.

## 4. Layout grammar
Labels and boards: content set in bordered panels like product labels and chalkboard menus, with centred lockups for brand moments and left-aligned text for reading. 12-column grid, max 1200px; product grids in 3 or 4. Some centred symmetry is right here (labels are centred), but sections alternate so it doesn't become a template. Density medium.

## 5. Spacing
8px base. Panels with 24–40px padding and double rules. Sections `--section-m`, divided by a rule with an ornament or a stamp. Rhythm: wordmark + what we make + hours → today's bakes / products as labelled cards → the maker and the process (photos) → where to find us (map, hours, markets) → order / wholesale.

## 6. Shape and surface
Radius 0–4px; badges as circles or scalloped seals (SVG). Borders: 2px text colour or double rules (`border-style: double; border-width: 4px`). Shadows: none; depth comes from paper texture and photographs. Subtle paper grain at 5%.

## 7. Imagery and art direction
Process and hands: flour, knives, steam, sawdust, faces of the makers, morning light. Warm white balance, natural shadows, slight film grain. Products on wood, paper or marble; top-down for menus. Never shiny stock. Without photos: stamps, labels and a hand-drawn illustration of the product.

## 8. Motion
Tactile and slow: a stamp lands (scale 1.2 → 1, rotate −4°, 220ms, slight overshoot) for a "sold out" or "new" label; hover lifts a product card 2px and tilts it 0.5°. No parallax. Reduced motion: no stamping, no tilt.

## 9. Signature moves
1. A circular seal or stamp with batch, date or "est." year.
2. Label-style panels with double rules and caps headings.
3. A daily or seasonal board ("This week's bakes") that the owner can update.
4. One handwritten annotation by a product.
5. The maker's name and face on the page.

## 10. Component notes
**Nav:** centred wordmark, links either side; on mobile a left wordmark and a "Today" link. **Hero:** big slab headline over a process photo or beside it, hours and address in the first screen. **Buttons:** square, brick fill, caps label; secondary as a bordered label. **Cards:** product labels with price stamps. **Forms:** order or wholesale forms with plain bordered fields on paper. **Footer:** hours board, address, a stamp seal, "made in [town]".

## 11. Copy voice
Proud, specific, a little dry. Talk about ingredients, time and place.
**Sample business:** Fold & Proof, a sourdough bakery in Hackney, open Thursday to Sunday.
**Sample headline:** Bread takes two days. We don't rush it.
**Sample subhead:** Sourdough, rye and Saturday cardamom buns, baked at 4am on Mare Street. Thursday to Sunday, 8 until sold out.

## 12. What kills it
Fake vintage clip-art; distressed textures on everything; script fonts for body copy; generic "artisanal" and "crafted with love"; stock photos of hands with flour that aren't theirs; a dark roastery theme that drifts into neon signage colours and glow (keep accents as ink and copper, not LED).

## 13. Real-world references
Independent bakery and butcher packaging; 19th-century trade labels and seed packets; chalkboard menus in good delis.

## 14. Mixing notes
Takes Warm Organic photography and Local & Friendly practicality. Lends texture to Heritage. Clashes with Tech Precision, Chrome Futurism, Swiss.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Libre+Franklin:wght@400;500;600&family=Caveat:wght@500&display=swap */
:root {
  --font-display: "Alfa Slab One", "Rockwell", serif;
  --font-body: "Libre Franklin", system-ui, sans-serif;
  --font-hand: "Caveat", cursive;
  --weight-display: 400; --case-display: none; --tracking-display: 0em; --leading-display: 0.95;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);
  --step-3: clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem);
  --step-hero: clamp(2.5rem, 1.3rem + 5.2vw, 5.75rem);
  --color-bg: #E7D9BF; --color-surface: #F3EBDD; --color-text: #2A1F16; --color-muted: #5E4D3C;
  --color-line: #C3AE8A; --color-accent: #A0361F; --color-accent-ink: #FFF8EE; --color-ink-2: #2F4A3A;
  --radius: 2px; --radius-control: 0px; --border-width: 2px; --shadow: none;
  --space-section: clamp(3.5rem, 2.5rem + 4vw, 7rem); --measure: 62ch;
  --ease: cubic-bezier(0.3, 0, 0.2, 1); --dur: 300ms; --dur-fast: 160ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--color-ink-2` and a `.paper` grain utility.
