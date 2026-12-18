# Architectural

> A monograph from a good architecture practice: enormous photographs, thin type, more empty space than you think is allowed.

## 1. Best for / avoid for
**Best for:** architects, interior designers, landscape studios, property developers with real projects, furniture and lighting makers, high-end builders and joiners, stone and timber suppliers.
**Avoid for:** businesses without strong photography, anything that needs lots of explanation or urgency.

## 2. Typography
**Pairing A (default):** Red Hat Display (300–500) + Red Hat Text (400) + Red Hat Mono (project data). Google Fonts.
**Pairing B:** Albert Sans (300–500) + Albert Sans (400) + Azeret Mono (data). Google Fonts.
**Pairing C:** Cormorant (display 300, for a classical practice) + Hanken Grotesk (400). Google Fonts.
**Paid alternative:** Neue Haas Unica (Monotype), Founders Grotesk Light (Klim), GT America Light.
**Scale:** few sizes, big gaps. Hero `clamp(2.25rem, 1.2rem + 4.4vw, 5rem)`/1.05 in Light 300; h2 `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)`/1.15; body 1rem/1.7; data 0.8125rem mono.
**Weights:** display 300 (light type at large sizes is the signature); body 400.
**Case and tracking:** display sentence case 0 to −0.01em; project data caps +0.08em.
**Rules:** text blocks are short and narrow (45–55ch); project facts (location, year, area, client, photographer) in a small mono table.

## 3. Color
**Palette A, Concrete & Corten (default):**
| Role | Hex |
|---|---|
| bg | `#F2F2F0` |
| surface | `#E6E6E3` |
| text | `#1A1A1A` |
| muted | `#5C5C58` |
| line | `#CFCFCB` |
| accent | `#8E5F43` |
| accent-ink | `#FFFFFF` |
**Palette B, White Gallery:** bg `#FFFFFF`, surface `#F3F3F1`, text `#121212`, muted `#5E5E5E`, line `#E2E2E0`, accent `#121212`, accent-ink `#FFFFFF` (accent = black: totally achromatic; the photographs supply colour).
**Palette C, Night Plan:** bg `#1B1C1D`, surface `#242526`, text `#E8E7E3`, muted `#A3A29D`, line `#37383A`, accent `#C49A7A`, accent-ink `#1B1C1D`.
**Accent rules:** colour comes from the photography. The corten accent is for hover states, the active filter, and one small mark; it can be swapped for a material colour from the practice's work (timber, brick, verdigris).

## 4. Layout grammar
Image-led and spacious: full-bleed and 2/3-width photographs, text pinned to narrow columns, a project index as a list or a grid with captions under, never over, the images. 12-column grid, max 1600px (wide). Asymmetric placement; big white gaps. Density very low.

## 5. Spacing
8px base, very generous. Sections `--section-l` (up to 14rem). Image-to-caption 12px; caption-to-next 96px+. Rhythm: one full-bleed image with the practice name small → a short statement → selected projects (large) → the full index (list) → studio / people → contact with the address.

## 6. Shape and surface
Radius 0 everywhere. No borders except hairline rules in the index. No shadows. Images edge to edge, never in cards.

## 7. Imagery and art direction
Professional architectural photography: straight verticals, natural light, people small in frame or absent, plans and sections as line drawings, material close-ups. Always credit the photographer. Ratios from the photographer's crops; the layout bends to the images. Without professional photos, this style is wrong; choose another.

## 8. Motion
Slow and quiet: images fade in at 800ms `cubic-bezier(0.25, 0.1, 0.25, 1)`; the project index shows a small image preview following the cursor on hover (desktop only); page transitions are a cross-fade. No parallax on architecture (it distorts verticals). Reduced motion: static, instant.

## 9. Signature moves
1. Light-weight display type at large size.
2. A project index list with mono data columns (year, type, location).
3. Captions under images in small type with photographer credit.
4. Plans or sections drawn in fine line beside the photographs.
5. Extreme whitespace that makes one image do the talking.

## 10. Component notes
**Nav:** small wordmark top-left, 3–4 links top-right, nothing else. **Hero:** one full-bleed image with a two-line caption; the headline lives below the fold or in small type. **Buttons:** rarely; text links with an arrow (→) and underline on hover. **Cards:** none; image + caption units. **Forms:** a simple enquiry form with hairline underlined fields. **Footer:** studio address, phone, email, Instagram, registered practice details.

## 11. Copy voice
Measured, specific about place, material and light. No "spaces that inspire".
**Sample business:** Ostrom Field, a six-person architecture practice in Copenhagen.
**Sample headline:** Buildings made of timber, light and patience.
**Sample subhead:** Houses, schools and small public buildings in Denmark and southern Sweden, designed to last a hundred years.

## 12. What kills it
Rounded cards around projects; stock interiors; heavy bold headlines; too many words; colourful UI chrome competing with photos; a dark mode with glowing accent lines ("blueprint neon") that turns a practice into a game menu.

## 13. Real-world references
Architecture monographs and practice books; architecture award publications; the websites of small European practices that let photographs lead.

## 14. Mixing notes
Takes the project index from Gallery Index and diagram language from Tech Precision. Lends space to Quiet Minimal and Editorial Luxe. Clashes with Playful Pop, Maximalist, Zine, Neo-Brutalist.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@300..500&family=Red+Hat+Text:wght@400;500&family=Red+Hat+Mono:wght@400&display=swap */
:root {
  --font-display: "Red Hat Display", system-ui, sans-serif;
  --font-body: "Red Hat Text", system-ui, sans-serif;
  --font-mono: "Red Hat Mono", ui-monospace, monospace;
  --weight-display: 300; --case-display: none; --tracking-display: -0.01em; --leading-display: 1.05;
  --step-0: 1rem;
  --step-1: clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem);
  --step-2: clamp(1.125rem, 1.08rem + 0.25vw, 1.25rem);
  --step-3: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
  --step-hero: clamp(2.25rem, 1.2rem + 4.4vw, 5rem);
  --color-bg: #F2F2F0; --color-surface: #E6E6E3; --color-text: #1A1A1A; --color-muted: #5C5C58;
  --color-line: #CFCFCB; --color-accent: #8E5F43; --color-accent-ink: #FFFFFF;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(6rem, 4rem + 8vw, 14rem); --measure: 52ch;
  --ease: cubic-bezier(0.25, 0.1, 0.25, 1); --dur: 800ms; --dur-fast: 200ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; use `font-light` for display and `font-mono` for project data.
