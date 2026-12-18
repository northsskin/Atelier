# Tech Precision

> An engineering drawing that someone made beautiful: grid lines, measured labels, real diagrams, one cool signal colour.

## 1. Best for / avoid for
**Best for:** developer tools, API products, engineering consultancies, hardware and robotics, data and analytics products, research labs, manufacturing, energy and infrastructure, technical B2B.
**Avoid for:** restaurants, wellness, weddings, anything that should feel warm or sensual.

## 2. Typography
**Pairing A (default):** Geist (display 500–600, body 400) + Geist Mono (labels, data, code). Google Fonts / Vercel (OFL).
**Pairing B:** Inter Tight (display 600) + JetBrains Mono (labels). Google Fonts.
**Pairing C:** Space Grotesk (display 500, use sparingly; it is common) + IBM Plex Mono (labels). Google Fonts.
**Paid alternative:** Söhne + Söhne Mono (Klim), or ABC Diatype + Diatype Mono (Dinamo).
**Scale:** ratio 1.333 with a big jump for the hero. Hero `clamp(2.5rem, 1.4rem + 4.8vw, 5.25rem)`/1.0; h2 `clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem)`/1.1; h3 1.25rem/1.3; body 1rem/1.6; labels 0.75rem mono caps.
**Weights:** display 600 (500 for long headlines); body 400.
**Case and tracking:** display sentence case −0.025em; mono labels caps +0.06em.
**Rules:** every number, unit, version and spec in mono with tabular figures; code blocks are real and syntax-highlighted in the site's own palette.

## 3. Color
**Palette A, Drafting Light (default):**
| Role | Hex |
|---|---|
| bg | `#F5F6F7` |
| surface | `#FFFFFF` |
| text | `#0E1116` |
| muted | `#565C66` |
| line | `#DADDE2` |
| accent | `#FF4F00` |
| accent-ink | `#0E1116` |
International orange is a *signal* colour: it fills buttons, marks a status, highlights one diagram path. On this light ground it is never used for text (too little contrast); links are text-coloured with an orange underline.
**Palette B, Cobalt:** bg `#F4F5F8`, surface `#FFFFFF`, text `#0D1220`, muted `#535B6B`, line `#D8DCE5`, accent `#1F4FE0`, accent-ink `#FFFFFF`.
**Palette C, Graphite (dark):** bg `#0E1116`, surface `#161A21`, text `#E6E8EB`, muted `#9AA1AC`, line `#262B33`, accent `#FF6A2B`, accent-ink `#0E1116`.
**Accent rules:** one accent, used for the single most important thing on each screen. In the dark palette the accent is orange or cobalt, **never green, lime or cyan**, and nothing glows; this is the style most likely to fall into the "hacker terminal" look, and that look is banned.

## 4. Layout grammar
A visible grid: 12 columns with hairline column guides in some sections; content snaps hard to them. Specs in tables, features as annotated diagrams rather than icon cards. Asymmetric hero (headline left, product/diagram right). Max 1320px. Density medium-high, like documentation.

## 5. Spacing
4px base (engineering feel), stepping 4/8/12/16/24/32/48/64/96. Sections `--section-m`; sections separated by full-width hairlines with a small mono label ("02 / Architecture"). Rhythm: claim + product shot or diagram → how it works (diagram with numbered callouts) → specs or code → proof (logos only if real, or numbers with sources) → docs / pricing → contact.

## 6. Shape and surface
Radius 6px for cards and controls (one value). Borders 1px `--color-line`; dashed borders for "drafting" frames. Shadows: none or a 1px ring; depth comes from lines. Corner tick marks (+) on key panels like registration marks.

## 7. Imagery and art direction
Real product UI (cropped to the interesting part, at 1:1 or 2x), hardware photographed on neutral grey with hard light, exploded diagrams, line drawings in SVG with the accent on one path. No abstract "data" blobs, no circuit-board stock, no glowing particles.

## 8. Motion
Precise and quick: 150–250ms with `cubic-bezier(0.2, 0, 0, 1)`. A diagram path draws once on view (stroke-dashoffset), numbers tick between states only when they are live data, code tabs switch with no animation. Reduced motion: diagrams appear drawn.

## 9. Signature moves
1. Mono section labels with numbers and a hairline rule.
2. Annotated diagrams with numbered callouts instead of feature cards.
3. Corner tick marks on key panels.
4. A specs table set in mono with units.
5. A code or CLI snippet that actually works, with a copy button.

## 10. Component notes
**Nav:** logo, 4–5 links, "Docs" and a primary button; a small status pill if there's a real status page. **Hero:** headline + one-line subhead + install command or primary CTA + product visual on the right. **Buttons:** 6px radius, 40–44px, accent fill with dark ink; secondary outlined. **Cards:** bordered with a mono label top-left. **Forms:** compact, 1px borders, mono hints. **Footer:** dense sitemap columns, version number, status link.

## 11. Copy voice
Precise, unhyped, specific numbers and verbs. Show, then tell.
**Sample business:** Tolerance, a strain-gauge sensor maker for bridge monitoring.
**Sample headline:** Know when a bridge moves 0.1 mm.
**Sample subhead:** Wireless strain sensors that run five years on one battery and report every 30 seconds. Installed on 140 bridges across the UK and Norway.

## 12. What kills it
Neon green or cyan on black, glow, scanlines, "terminal" cosplay and fake command prompts (the top AI tell in tech sites); gradient blobs; icon grids with "Lightning-fast / Secure / Scalable"; fake logo walls; too many accent colours in charts.

## 13. Real-world references
Engineering drawings and technical manuals; well-made developer documentation; industrial product catalogues; scientific instrument interfaces.

## 14. Mixing notes
Takes Swiss grids and Editorial Mono labels; lends diagrams to Architectural and Corporate Refined. Clashes with Warm Organic, Playful Pop, Wellness Soft, Craft.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400;500&display=swap */
:root {
  --font-display: "Geist", system-ui, sans-serif;
  --font-body: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --weight-display: 600; --case-display: none; --tracking-display: -0.025em; --leading-display: 1.0;
  --step-0: 1rem;
  --step-1: clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem);
  --step-2: clamp(1.125rem, 1.07rem + 0.3vw, 1.25rem);
  --step-3: clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem);
  --step-hero: clamp(2.5rem, 1.4rem + 4.8vw, 5.25rem);
  --color-bg: #F5F6F7; --color-surface: #FFFFFF; --color-text: #0E1116; --color-muted: #565C66;
  --color-line: #DADDE2; --color-accent: #FF4F00; --color-accent-ink: #0E1116;
  --radius: 6px; --radius-control: 6px; --border-width: 1px; --shadow: 0 0 0 1px #DADDE2;
  --space-section: clamp(4rem, 3rem + 4vw, 7rem); --measure: 68ch;
  --ease: cubic-bezier(0.2, 0, 0, 1); --dur: 220ms; --dur-fast: 120ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; use `font-mono` for labels and `decoration-accent` for link underlines.
