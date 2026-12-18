# Neo-Brutalist

> The structure is the decoration: thick lines, hard shadows, flat loud colour, and a grin.

## 1. Best for / avoid for
**Best for:** indie software and creative tools, design and dev agencies with attitude, events and workshops, youth and streetwear brands, newsletters, community projects, a gym or a plumber that wants to stand out.
**Avoid for:** law, healthcare, luxury, funerals, anything where calm trust is the product.

## 2. Typography
**Pairing A (default):** Archivo Black (display) + Archivo (400, 500, 700 body) + DM Mono (labels). Google Fonts.
**Pairing B:** Bricolage Grotesque (800, opsz 96) + DM Sans + DM Mono. Google Fonts.
**Pairing C:** Rubik (800) + Rubik (400) + Space Mono. Google Fonts.
**Paid alternative:** Monument Grotesk (Pangram Pangram), ABC Favorit (Dinamo).
**Scale:** ratio 1.6. Hero `clamp(3rem, 1rem + 8.5vw, 9rem)`/0.9; h2 `clamp(2.25rem, 1.4rem + 3.6vw, 4.75rem)`/0.95; h3 `clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem)`/1.1; body 1.0625rem/1.55; labels 0.8125rem mono.
**Weights:** display 900 (Archivo Black); body 400, emphasis 700.
**Case and tracking:** display caps or sentence case (pick one per site), −0.02em; mono labels caps +0.06em.
**Rules:** highlight words with a flat accent block behind them (`background: var(--color-accent)` on an inline span with padding), not gradients. Underlines thick (3px).

## 3. Color
**Palette A, Cream & Orange (default):**
| Role | Hex |
|---|---|
| bg | `#F4EEE1` |
| surface | `#FFFFFF` |
| text | `#111111` |
| muted | `#4F4A42` |
| line | `#111111` |
| accent | `#FF5A1F` |
| accent-ink | `#111111` |
**Palette B, Lilac & Lemon:** bg `#E9E3F6`, surface `#FFFFFF`, text `#121212`, muted `#4A4558`, line `#121212`, accent `#FFE14D`, accent-ink `#121212` (second block colour `#8FD6B4`).
**Palette C, Mint & Tomato:** bg `#DDF1E6`, surface `#FFFFFF`, text `#101010`, muted `#3F4B44`, line `#101010`, accent `#F2493A`, accent-ink `#101010`.
**Accent rules:** blocks of flat colour are allowed and encouraged, but from a fixed set of two (accent + one secondary). Text on colour is always black.

## 4. Layout grammar
Visible containers: everything sits in boxes with 3px black borders, but the boxes are big and few. Uneven grid (e.g. 5/7, 8/4), stacked modules that butt against each other sharing borders. Elements are deliberately offset by their shadow. Density medium-high. Stickers and badges rotated 2–6° overlap box edges.

## 5. Spacing
8px base, chunky: inner padding 24–40px, gaps 16–24px. Sections separated by full-width 3px rules or colour changes rather than large padding. Rhythm: hero box → marquee of real facts → two uneven boxes → a full-colour band → pricing boxes → big footer box.

## 6. Shape and surface
Border 3px solid `text`. Radius 0, or 14px for a softer variant (pick one). Shadow hard and offset: `6px 6px 0 var(--color-text)`, no blur. Pressed state removes the offset. No gradients, no blur, no texture except an optional dot grid on the ground.

## 7. Imagery and art direction
Photos cut into boxes with borders; high-contrast, flash-lit, candid; or flat cut-out objects on colour. Simple bold illustrations with 3px outlines matching the borders. Without photos: big type blocks, stickers, and product UI screenshots inside bordered frames.

## 8. Motion
Snappy and physical. Hover on buttons/cards: `translate: -2px -2px` with shadow growing to 8px, 120ms `cubic-bezier(0.3, 0, 0, 1)`; active: `translate: 4px 4px`, shadow 2px. Marquee for real facts only, with pause. Occasional `steps(2)` jiggle on stickers. Reduced motion: no marquee movement, no jiggle.

## 9. Signature moves
1. Hard offset shadow that collapses when pressed.
2. Highlighted words in flat accent blocks.
3. Rotated sticker badges with real facts ("Est. 2019", "Ships Friday").
4. Shared-border module grid (boxes touching, one border between them).
5. Mono labels in caps on every module.

## 10. Component notes
**Nav:** a bordered bar with the logo in a box, links as bordered tabs, CTA filled accent. **Hero:** big box with headline, one sticker, a product or photo in a bordered frame to the side. **Buttons:** 52px, 3px border, accent fill, hard shadow. **Cards:** bordered boxes with a colour header strip. **Forms:** 3px bordered fields, chunky labels, focus = accent shadow. **Footer:** a giant bordered box with the name huge.

## 11. Copy voice
Blunt, funny, specific. Short imperatives. A bit of attitude, never smug.
**Sample business:** Pipeworks, a two-person plumbing crew in Leeds.
**Sample headline:** Leaks fixed. Mess cleaned. Price agreed first.
**Sample subhead:** Two plumbers, one van, no call-out fee inside the ring road. Usually there the same day.

## 12. What kills it
Using it as decoration on a soft template (rounded-2xl cards with a black border added); too many colours; gradients; drop shadows with blur; thin borders. The worst drift: a black background with neon green or magenta blocks and glow, which turns it into "cyber" kitsch. Keep the ground light or pastel, colours flat paint, shadows black and hard.

## 13. Real-world references
Web brutalism of the late 2010s refined into a friendlier commercial look; indie software landing pages; risograph-era zines in digital form; product sites for design tools.

## 14. Mixing notes
Lends its shapes to Playful Pop; takes Big Type headlines. Clashes with Editorial Luxe, Heritage, Wellness Soft, Quiet Minimal.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap */
:root {
  --font-display: "Archivo Black", "Arial Black", sans-serif;
  --font-body: "Archivo", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, monospace;
  --weight-display: 400; --case-display: uppercase; --tracking-display: -0.02em; --leading-display: 0.9;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem);
  --step-3: clamp(2.25rem, 1.4rem + 3.6vw, 4.75rem);
  --step-hero: clamp(3rem, 1rem + 8.5vw, 9rem);
  --color-bg: #F4EEE1; --color-surface: #FFFFFF; --color-text: #111111; --color-muted: #4F4A42;
  --color-line: #111111; --color-accent: #FF5A1F; --color-accent-ink: #111111;
  --radius: 0px; --radius-control: 0px; --border-width: 3px; --shadow: 6px 6px 0 #111111;
  --space-section: clamp(3rem, 2rem + 4vw, 6rem); --measure: 60ch;
  --ease: cubic-bezier(0.3, 0, 0, 1); --dur: 240ms; --dur-fast: 120ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--shadow-hard: 6px 6px 0 var(--color-text)` and `--shadow-hard-sm: 2px 2px 0 var(--color-text)`.
