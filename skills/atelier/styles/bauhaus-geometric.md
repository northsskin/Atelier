# Bauhaus Geometric

> Circle, square, triangle, red, yellow, blue: structure you can see, and a lesson in every shape.

## 1. Best for / avoid for
**Best for:** schools and education programmes, architecture and design schools, kids' learning products, design shops, cultural programmes and museums, toy makers, maths and coding clubs, a bold trades or cleaning company that wants to be unforgettable.
**Avoid for:** luxury, healthcare, grief or legal matters, anything that should be quiet.

## 2. Typography
**Pairing A (default):** Jost (400, 500, 700) for display and body. Google Fonts (a Futura-like geometric).
**Pairing B:** League Spartan (600–800) + Work Sans (400). Google Fonts.
**Pairing C:** Outfit (500–800) + Outfit (400). Google Fonts.
**Paid alternative:** Futura PT (Paratype), Neue Plak (Monotype), Bauer Bodoni for a contrast headline.
**Scale:** ratio 1.5. Hero `clamp(2.75rem, 1.2rem + 6.6vw, 7rem)`/0.95; h2 `clamp(2rem, 1.4rem + 2.6vw, 3.75rem)`/1.0; h3 1.375rem/1.2; body 1.0625rem/1.6; labels 0.8125rem.
**Weights:** display 700 or 500 (pick one); body 400.
**Case and tracking:** display lowercase or caps (Bauhaus loved lowercase), −0.01em; labels caps +0.1em.
**Rules:** text can sit inside shapes (a circle with a number, a square with a word); headlines aligned to the shapes' edges.

## 3. Color
**Palette A, Primaries on Paper (default):**
| Role | Hex |
|---|---|
| bg | `#F1EADB` |
| surface | `#E5DCC8` |
| text | `#1B1B1B` |
| muted | `#4F4B43` |
| line | `#1B1B1B` |
| accent | `#D6352B` (red) |
| accent-ink | `#FFFFFF` |
Secondary shape colours with fixed roles: blue `#1F4E9E` (structure, links on light), yellow `#F2B90C` (highlights, never text).
**Palette B, Muted Primaries:** bg `#EEE9E0`, surface `#E0D8CA`, text `#222222`, muted `#55504A`, line `#222222`, accent `#B8442F`, accent-ink `#FFFFFF` (blue `#2F5D8A`, ochre `#D9A23A`).
**Palette C, Night Primaries:** bg `#1C1C1E`, surface `#262628`, text `#EFE9DC`, muted `#A9A397`, line `#EFE9DC`, accent `#EA5A4D`, accent-ink `#1C1C1E` (blue `#4E7BD1`, yellow `#F2C230`).
**Accent rules:** the three primaries are shapes and fields, assigned by role and used in roughly 3:2:1 proportion (red:blue:yellow). Text sits on paper or on red/blue; yellow carries no text except black.

## 4. Layout grammar
Strict grid with shapes as structural elements: a big circle that a heading sits on, a square that holds an image, a triangle that points to the CTA. 12 columns, max 1320px. Shapes align to grid lines and to each other; composition is asymmetrical but balanced. Density medium.

## 5. Spacing
8px base. Shapes define much of the spacing (a section's height may be set by its circle). Sections `--section-m`, separated by colour fields. Rhythm: shape-composition hero → three-up "subjects" each with its own shape → full red band → timetable/list → footer with a shape pattern.

## 6. Shape and surface
Radius 0 for rectangles, 50% for circles; nothing in between. Borders 2px black where outlines are needed. No shadows, no gradients, no textures (optionally a faint paper grain).

## 7. Imagery and art direction
Black-and-white photography, high contrast, cropped into circles or squares and sometimes overlaid with a flat primary shape (`mix-blend-mode: multiply`). Illustration = geometric compositions only. Without photos: shapes and type are enough; this style needs no photography.

## 8. Motion
Geometric and mechanical: shapes slide in along one axis or rotate 90°, 500ms `cubic-bezier(0.65, 0, 0.35, 1)`; a circle may scale from 0 to 1 behind a heading. Hover: shape colour swap or 45° rotation of a small square. Reduced motion: static composition.

## 9. Signature moves
1. Headings sitting on or inside large primary shapes.
2. B&W photos in circles with a colour shape overlap.
3. Numbers in circles for steps or lessons.
4. A shape-pattern footer (grid of circles, quarter-circles and squares).
5. Lowercase display type.

## 10. Component notes
**Nav:** a simple bar with the name in lowercase and a red square as a mark. **Hero:** an asymmetric shape composition with the headline aligned to a circle's edge. **Buttons:** rectangular, red or blue fill, white text; or a circle button with an arrow. **Cards:** shape-topped modules (circle, square, triangle per category). **Forms:** square fields with 2px black borders. **Footer:** shape pattern band with contact details.

## 11. Copy voice
Clear, instructive, optimistic. Short sentences, active verbs.
**Sample business:** Form & Function, a Saturday design school for 8–14-year-olds in Bristol.
**Sample headline:** make things that work. then make them beautiful.
**Sample subhead:** Saturday workshops in drawing, building and coding for ages 8–14. Twelve children per class, materials included.

## 12. What kills it
Using primaries as decoration on a normal template; rounded corners; gradients; too many small shapes (confetti); pastel versions that lose the punch; clip-art icons. In the dark palette, don't let red/blue drift toward neon or glow.

## 13. Real-world references
The Bauhaus school's posters and teaching materials; mid-century educational toys; contemporary design-school and museum identities that use geometric systems.

## 14. Mixing notes
Lends colour to Swiss and Playful Pop; takes Swiss grids. Clashes with Editorial Luxe, Heritage, Wellness Soft.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700&display=swap */
:root {
  --font-display: "Jost", "Futura", "Century Gothic", sans-serif;
  --font-body: "Jost", "Futura", "Century Gothic", sans-serif;
  --weight-display: 500; --case-display: lowercase; --tracking-display: -0.01em; --leading-display: 0.95;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2rem, 1.4rem + 2.6vw, 3.75rem);
  --step-hero: clamp(2.75rem, 1.2rem + 6.6vw, 7rem);
  --color-bg: #F1EADB; --color-surface: #E5DCC8; --color-text: #1B1B1B; --color-muted: #4F4B43;
  --color-line: #1B1B1B; --color-accent: #D6352B; --color-accent-ink: #FFFFFF;
  --color-blue: #1F4E9E; --color-yellow: #F2B90C;
  --radius: 0px; --radius-control: 0px; --border-width: 2px; --shadow: none;
  --space-section: clamp(4rem, 3rem + 5vw, 8rem); --measure: 60ch;
  --ease: cubic-bezier(0.65, 0, 0.35, 1); --dur: 500ms; --dur-fast: 180ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--color-blue` and `--color-yellow` to `@theme` for `bg-blue`/`bg-yellow`.
