# Chrome Futurism (Y2K, with restraint)

> A pearl phone from a future that never came: silver, soft light, wide type, and a wink.

## 1. Best for / avoid for
**Best for:** beauty and skincare launches, fashion drops, music artists and labels, consumer tech accessories, design and fashion events, perfume, nail and lash studios with a young audience.
**Avoid for:** traditional professions, heritage brands, food, trades, anything that should feel rooted.

## 2. Typography
**Pairing A (default):** Unbounded (300–700, wide) + Hanken Grotesk (400, 500). Google Fonts.
**Pairing B:** Syne (600–800) + Inter Tight (400, 500). Google Fonts.
**Pairing C:** Krona One (display, use sparingly) + Figtree (400, 500). Google Fonts.
**Paid alternative:** Monument Extended (Pangram Pangram), ABC Whyte Inktrap (Dinamo).
**Scale:** ratio 1.5. Hero `clamp(2.5rem, 1rem + 6.4vw, 6.5rem)`/0.95; h2 `clamp(1.75rem, 1.2rem + 2.4vw, 3.25rem)`/1.0; h3 1.25rem/1.25; body 1rem/1.6; labels 0.75rem.
**Weights:** display 500 (wide faces get heavy fast); body 400.
**Case and tracking:** display caps or lowercase (pick one), −0.01em; labels caps +0.12em.
**Rules:** wide display only for short lines (under 20 characters); body always in the quiet sans.

## 3. Color
**Palette A, Pearl & Periwinkle (default):**
| Role | Hex |
|---|---|
| bg | `#EEF0F3` |
| surface | `#E0E4EA` |
| text | `#15171C` |
| muted | `#5A606B` |
| line | `#CBD1D9` |
| accent | `#4F5BD5` |
| accent-ink | `#FFFFFF` |
Plus a chrome gradient for objects only: `linear-gradient(160deg, #F7F8FA 0%, #B9C0CB 38%, #F2F4F7 52%, #8E97A5 100%)`.
**Palette B, Silver & Bubblegum:** bg `#F1EEF1`, surface `#E5E0E6`, text `#1A161C`, muted `#625A66`, line `#D3CBD5`, accent `#C7377F`, accent-ink `#FFFFFF`.
**Palette C, Graphite Pearl (dark, sparing):** bg `#1A1C21`, surface `#24272E`, text `#E8EAEE`, muted `#A1A7B2`, line `#343842`, accent `#B9C3FF`, accent-ink `#1A1C21`.
**Accent rules:** the hero colour is *silver*: light falling on metal. The accent is soft and cool, used for actions. Iridescence, if any, is a very low-contrast pearl sheen on surfaces (`conic-gradient` of `#F6F1FF`, `#E9F6F7`, `#FFF3E8` at under 40% opacity).

## 4. Layout grammar
Centred hero allowed here (it suits the poster-like object focus), but the rest asymmetric: product renders large and overlapping section boundaries; capsule-shaped containers; generous whitespace. 12 columns, max 1280px. Density low to medium.

## 5. Spacing
8px base, airy. Sections `--section-m`; product moments `--section-l`. Rhythm: object hero → short statement → product grid in capsules → lookbook strip → drop date / signup.

## 6. Shape and surface
Pill and capsule shapes (radius 999px) for buttons, tags and image masks; 28px radius for panels. Soft inner highlights on surfaces (`inset 0 1px 0 rgba(255,255,255,.7)`); a soft drop shadow under objects. No hard edges, no glow.

## 7. Imagery and art direction
Studio product shots on pale grey, glossy and reflective; 3D renders of chrome or pearl objects (real renders, not CSS blobs); fashion images with cool, clean light and a slight overexposure. Ratios 4:5 and 1:1 in capsule masks. Without imagery: one chrome 3D object (render or SVG with a metal gradient) as the hero.

## 8. Motion
Smooth and floaty but controlled. Objects rotate slowly (one turn per 20s) only if the brand asks; capsule buttons shift the sheen on hover (background-position over 600ms); entrances scale from 0.96 with opacity, 900ms `cubic-bezier(0.16, 1, 0.3, 1)`. Reduced motion: static objects.

## 9. Signature moves
1. One chrome or pearl object as the hero image.
2. Capsule-masked product photos.
3. Wide display type in short lines.
4. A drop countdown or date set in the wide face (real dates only).
5. Pearl sheen on one surface.

## 10. Component notes
**Nav:** a floating capsule bar centred at the top, pale with an inner highlight. **Hero:** centred object render with the product name in wide caps and one capsule CTA. **Buttons:** capsule, 48px, accent or chrome fill with dark text. **Cards:** capsule or 28px-radius panels on surface. **Forms:** capsule email field + button joined. **Footer:** small, pale, with a tiny chrome mark.

## 11. Copy voice
Short, cool, a little playful. Lowercase allowed. Drop language with real dates.
**Sample business:** Halo Lab, a lash and brow studio launching a home-care range.
**Sample headline:** glossy, but make it last.
**Sample subhead:** The aftercare serum from our Shoreditch studio, now for home. First batch ships 14 March.

## 12. What kills it
Chrome as a lazy gradient on everything; purple-to-blue gradients and glowing orbs; dark mode with neon accents (this is where Y2K turns into arcade: no glow, no cyan on black, no lime); 3D blobs that mean nothing; too many wide-type paragraphs. Keep it pale, silver and soft, with one real object.

## 13. Real-world references
Late-1990s/early-2000s consumer electronics and fashion advertising, re-read through current beauty and music-drop sites; product photography of metallic packaging.

## 14. Mixing notes
Takes Quiet Minimal spacing for a calmer version; lends its objects to Studio Agency. Clashes with Heritage, Craft, Warm Organic, Retro Print.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Unbounded:wght@300..700&family=Hanken+Grotesk:wght@400;500&display=swap */
:root {
  --font-display: "Unbounded", "Arial Black", sans-serif;
  --font-body: "Hanken Grotesk", system-ui, sans-serif;
  --weight-display: 500; --case-display: none; --tracking-display: -0.01em; --leading-display: 0.95;
  --step-0: clamp(1rem, 0.98rem + 0.1vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem);
  --step-2: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem);
  --step-3: clamp(1.75rem, 1.2rem + 2.4vw, 3.25rem);
  --step-hero: clamp(2.5rem, 1rem + 6.4vw, 6.5rem);
  --color-bg: #EEF0F3; --color-surface: #E0E4EA; --color-text: #15171C; --color-muted: #5A606B;
  --color-line: #CBD1D9; --color-accent: #4F5BD5; --color-accent-ink: #FFFFFF;
  --radius: 28px; --radius-control: 999px; --border-width: 1px;
  --shadow: 0 24px 48px -24px rgba(21, 23, 28, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.7);
  --chrome: linear-gradient(160deg, #F7F8FA 0%, #B9C0CB 38%, #F2F4F7 52%, #8E97A5 100%);
  --space-section: clamp(4.5rem, 3rem + 6vw, 10rem); --measure: 56ch;
  --ease: cubic-bezier(0.16, 1, 0.3, 1); --dur: 900ms; --dur-fast: 200ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--background-image-chrome: var(--chrome)` for `bg-chrome`.
