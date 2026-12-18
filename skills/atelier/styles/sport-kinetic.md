# Sport / Kinetic

> A race number pinned to a vest: condensed italic caps, diagonal cuts, numbers you can read at a sprint.

## 1. Best for / avoid for
**Best for:** gyms and boxing clubs, running and cycling clubs, races and events, sports teams and academies, athletic apparel, personal trainers, physio for athletes, climbing walls, esports teams (in daylight colours, not neon).
**Avoid for:** calm services (therapy, spa), luxury, heritage, children under 8.

## 2. Typography
**Pairing A (default):** Barlow Condensed (display 700–800 italic) + Barlow (400, 500, 600). Google Fonts.
**Pairing B:** Saira Condensed (display 700–800) + Saira (400, 500). Google Fonts.
**Pairing C:** Oswald (display 600–700) + Roboto Flex (400). Google Fonts.
**Paid alternative:** Druk Condensed / Druk Wide (Commercial Type), Tungsten (Hoefler&Co), Knockout.
**Scale:** ratio 1.6+, numbers huge. Hero `clamp(3.25rem, 1rem + 10vw, 11rem)`/0.85; h2 `clamp(2.25rem, 1.3rem + 4vw, 5rem)`/0.9; h3 1.5rem/1.1 caps; body 1.0625rem/1.55; stat numbers `clamp(3rem, 2rem + 4vw, 6rem)`.
**Weights:** display 800 italic; body 400, labels 600.
**Case and tracking:** display caps, −0.01em; labels caps +0.08em.
**Rules:** italic display slants forward (speed); numbers (times, distances, weights, dates) are design elements in tabular figures; body text never italic.

## 3. Color
**Palette A, Chalk & Signal Red (default):**
| Role | Hex |
|---|---|
| bg | `#F2F1EE` |
| surface | `#FFFFFF` |
| text | `#101114` |
| muted | `#53555B` |
| line | `#D8D7D2` |
| accent | `#E10600` |
| accent-ink | `#FFFFFF` |
**Palette B, Track Night (dark):** bg `#101114`, surface `#1A1B1F`, text `#F2F1EE`, muted `#A3A5AB`, line `#2B2C31`, accent `#FF5A1F`, accent-ink `#101114`.
**Palette C, Club Colours:** bg `#F4F2EC`, surface `#FFFFFF`, text `#0F1B3D`, muted `#4E5670`, line `#D9D6CC`, accent `#F2B705`, accent-ink `#0F1B3D` (use the club's real colours when they exist).
**Accent rules:** one hot colour for energy and actions, used in big flat fields (a diagonal band, a number block). Dark palettes are allowed (training at night, boxing) but the accent stays red, orange or the club's colour, **not lime, neon green or cyan**, and nothing glows. Sport drifts into "gamer" looks faster than any other category.

## 4. Layout grammar
Diagonal energy on a straight grid: section edges cut at 4–8° (clip-path), photos cropped tight on action, numbers stacked big. 12-column grid, max 1400px. Strong left alignment; occasional full-bleed action photo with type over a solid band (not over a busy image). Density medium-high.

## 5. Spacing
8px base, compact. Sections `--section-m` with diagonal transitions. Rhythm: action hero with the next event or offer → timetable / classes as a scannable table → coaches with stats → membership prices → results or community → location and hours.

## 6. Shape and surface
Radius 0–2px. Shapes: parallelograms (`transform: skewX(-12deg)` with the inner text unskewed) for labels and buttons. Borders 2px. Shadows none; motion lines or stripes as decoration sparingly. Texture: none, or a subtle concrete or track grain.

## 7. Imagery and art direction
Real members and athletes mid-effort: sweat, chalk, mud, motion blur on purpose; high contrast, slightly desaturated except the accent colour. Tight crops on hands, feet, faces. Never stock fitness models with perfect skin. Without photos: big numbers, timetable, and diagonal colour fields.

## 8. Motion
Fast and directional: elements slide in from the left 24px with `cubic-bezier(0.2, 0.8, 0.2, 1)` at 300ms; a marquee of class names or results (with pause); numbers count up once for real stats only. Hover: button skew increases slightly. Reduced motion: no slides, no marquee, no counters.

## 9. Signature moves
1. Condensed italic caps headlines.
2. Diagonal section cuts and skewed labels.
3. Big numerals as graphics (times, distances, class counts).
4. A timetable designed like a race-day board.
5. Real-member action photography, desaturated except the accent.

## 10. Component notes
**Nav:** solid bar with the logo, links in caps, a skewed "Free trial" button. **Hero:** action photo + condensed headline + next class or event date + CTA. **Buttons:** skewed parallelogram, accent fill, caps 600. **Cards:** coach or class cards with a number block. **Forms:** trial booking with big fields, clear times and what to bring. **Footer:** hours, address, socials, a final diagonal band.

## 11. Copy voice
Short, direct, motivating without clichés; numbers, times, real outcomes.
**Sample business:** Northside Boxing Club, a community boxing gym in Manchester.
**Sample headline:** First class free. Hands wrapped by 6.
**Sample subhead:** Beginner boxing every weekday evening, coached by two former ABA champions. Gloves provided, no sparring until you want it.

## 12. What kills it
Neon green or cyan on black with glow ("gaming gym"); motivational poster clichés ("Unleash your potential"); stock models; gradients and lens flares; too many skewed elements so nothing reads; tiny timetable text.

## 13. Real-world references
Race-day posters and bib numbers; football kit typography; athletics broadcast graphics; boxing fight posters.

## 14. Mixing notes
Takes Big Type scale and Neo-Brutalist structure. Lends energy to Local & Friendly for a gym on a budget. Clashes with Quiet Minimal, Wellness Soft, Editorial Luxe, Heritage.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,700;1,800&family=Barlow:wght@400;500;600&display=swap */
:root {
  --font-display: "Barlow Condensed", "Arial Narrow", sans-serif;
  --font-body: "Barlow", system-ui, sans-serif;
  --weight-display: 800; --case-display: uppercase; --tracking-display: -0.01em; --leading-display: 0.85;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem);
  --step-3: clamp(2.25rem, 1.3rem + 4vw, 5rem);
  --step-hero: clamp(3.25rem, 1rem + 10vw, 11rem);
  --color-bg: #F2F1EE; --color-surface: #FFFFFF; --color-text: #101114; --color-muted: #53555B;
  --color-line: #D8D7D2; --color-accent: #E10600; --color-accent-ink: #FFFFFF;
  --radius: 0px; --radius-control: 0px; --border-width: 2px; --shadow: none;
  --space-section: clamp(3.5rem, 2.5rem + 4vw, 7rem); --measure: 60ch;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1); --dur: 300ms; --dur-fast: 140ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; use `italic` on display and `-skew-x-12` wrappers with `skew-x-12` inner text for labels.
