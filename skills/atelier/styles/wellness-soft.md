# Wellness Soft

> Morning light through linen: soft tones, an airy serif, slow pacing, and the feeling that someone will take care of you.

## 1. Best for / avoid for
**Best for:** spas and treatment rooms, med spas and aesthetic clinics, therapists and counsellors, physiotherapy, fertility and women's health, skincare brands, yoga and pilates studios, doulas, coaches.
**Avoid for:** trades, B2B data, events, anything urgent or loud.

## 2. Typography
**Pairing A (default):** Gilda Display (display 400) + Karla (400, 500). Google Fonts.
**Pairing B:** Italiana (display 400, large only) + Mulish (400, 500). Google Fonts.
**Pairing C (house):** Source Serif 4 (display 300, italic for the key phrase) + Hanken Grotesk (400, 500); the pairing on our Aurelle site, see `references/house-standards.md`. Google Fonts.
**Paid alternative:** Canela Light (Commercial Type), Ogg (Sharp Type), Saol Display with Graphik.
**Scale:** ratio 1.333, generous leading. Hero `clamp(2.5rem, 1.4rem + 4.6vw, 5.25rem)`/1.05; h2 `clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem)`/1.12; h3 1.25rem/1.3; body 1.0625rem/1.75; labels 0.75rem caps.
**Weights:** display 400 (light and elegant); body 400.
**Case and tracking:** display sentence case 0em; labels caps +0.14em.
**Rules:** headlines short and calm; one italic word allowed; plenty of line-height in body text.

## 3. Color
**Palette A, Linen & Sage (default):**
| Role | Hex |
|---|---|
| bg | `#F6F2EE` |
| surface | `#EFE7E0` |
| text | `#2D2A2E` |
| muted | `#615B60` |
| line | `#E0D6CD` |
| accent | `#5E7A6E` |
| accent-ink | `#FFFFFF` |
Tonal light (for one hero or band, never as text background behind long copy): `linear-gradient(160deg, #F7E3D7 0%, #F3EBE6 45%, #E9E2F2 100%)`.
**Palette B, Clay & Blush:** bg `#F7F1EC`, surface `#F0E4DA`, text `#33292A`, muted `#665856`, line `#E5D5C9`, accent `#9A5A4A`, accent-ink `#FFFFFF`.
**Palette C, Mist & Ink:** bg `#F1F3F2`, surface `#E5EAE8`, text `#1F2A2B`, muted `#55605F`, line `#D4DCDA`, accent `#2F5D62`, accent-ink `#FFFFFF`.
**Accent rules:** the accent is a quiet, muted colour (sage, clay, deep teal) for buttons and one detail; the tonal gradient is *light*, not a purple-blue tech gradient. Never saturated. Never dark mode by default.

## 4. Layout grammar
Soft asymmetry: large portrait images (4:5) with text beside them; rounded arches or soft-cornered image masks; content in calm two-column rows. 12-column grid, max 1240px. Fewer, bigger elements. Density low.

## 5. Spacing
8px base, generous. Sections `--section-l`. Rhythm: calm hero with a portrait or treatment image → who it's for / how you'll feel → treatments as a list with durations and prices → the practitioner (face, credentials) → testimonials (real, attributed) → booking and location.

## 6. Shape and surface
Radius 20–32px for images and panels; arch masks (`border-radius: 999px 999px 0 0`) on one or two images; 999px buttons. Borders hairline in `--color-line`. Shadows soft and warm (`0 24px 48px -24px rgba(45, 42, 46, .18)`), used rarely. Subtle grain allowed.

## 7. Imagery and art direction
Natural light, skin that looks like skin, hands in treatment, textures (linen, water, stone, plants), the real treatment room. Warm white balance, soft contrast, lots of negative space in frame. Never stock "woman laughing in towel". Without photos: tonal light fields, a single botanical line drawing, and typography.

## 8. Motion
Slow and breathing: fade + 12px rise at 900ms `cubic-bezier(0.22, 1, 0.36, 1)` on large blocks; images scale 1.04 → 1 on reveal; hover states soften colour over 300ms. No bounce, no snap, no marquees. Reduced motion: opacity only, or nothing.

## 9. Signature moves
1. One arch-masked portrait image.
2. A soft tonal light band behind the hero or the booking section.
3. Treatment list with duration and price, set like a menu.
4. The practitioner's face and credentials early on the page.
5. Generous line-height and quiet caps labels.

## 10. Component notes
**Nav:** light, wordmark in the display face, 4 links, "Book" as a pill. **Hero:** calm headline + subhead + one CTA + a portrait in an arch or soft frame. **Buttons:** pill, 48px, accent fill. **Cards:** soft panels with 24px radius, no hard borders. **Forms:** booking with soft fields, reassurance about cancellations and privacy. **Footer:** address, hours, map link, registration/insurance details where relevant.

## 11. Copy voice
Gentle, specific, reassuring; speaks to how the person feels and what happens at the appointment.
**Sample business:** Still Water Physiotherapy, a women's-health physio practice in Bath.
**Sample headline:** Recovery at your pace.
**Sample subhead:** Pelvic health and postnatal physiotherapy in a quiet clinic on Gay Street. First appointments are an hour, so there's time to talk.

## 12. What kills it
Purple-to-blue gradients (that's tech, not wellness); stock spa clichés (stones, orchids, towels); too-pale text that fails contrast; script fonts; sparkle emoji; dark mode with glowing accents, which turns calm into nightclub.

## 13. Real-world references
Independent skincare packaging; boutique clinic interiors; calm editorial wellness magazines; our own Aurelle site (photography and pacing).

## 14. Mixing notes
Takes Editorial Luxe type (that's our Aurelle mix) or Quiet Minimal spacing. Lends softness to Local & Friendly for a dentist or vet. Clashes with Sport, Neo-Brutalist, Zine, Maximalist.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Gilda+Display&family=Karla:wght@400;500&display=swap */
:root {
  --font-display: "Gilda Display", "Georgia", serif;
  --font-body: "Karla", system-ui, sans-serif;
  --weight-display: 400; --case-display: none; --tracking-display: 0em; --leading-display: 1.05;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.07rem + 0.25vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);
  --step-3: clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem);
  --step-hero: clamp(2.5rem, 1.4rem + 4.6vw, 5.25rem);
  --color-bg: #F6F2EE; --color-surface: #EFE7E0; --color-text: #2D2A2E; --color-muted: #615B60;
  --color-line: #E0D6CD; --color-accent: #5E7A6E; --color-accent-ink: #FFFFFF;
  --tonal-light: linear-gradient(160deg, #F7E3D7 0%, #F3EBE6 45%, #E9E2F2 100%);
  --radius: 24px; --radius-control: 999px; --border-width: 1px; --shadow: 0 24px 48px -24px rgba(45, 42, 46, 0.18);
  --space-section: clamp(5rem, 3.5rem + 6vw, 11rem); --measure: 58ch;
  --ease: cubic-bezier(0.22, 1, 0.36, 1); --dur: 900ms; --dur-fast: 250ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--background-image-tonal: var(--tonal-light)` for `bg-tonal`.
