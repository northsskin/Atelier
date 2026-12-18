# Imagery and art direction

Images decide whether a site feels like a real business. Art direction means the images were chosen and treated as a set. Read this for `build`, `inspire`, and whenever there are no photos.

## 1. The image brief

Before placing any image, write one line per image slot in BRIEF.md: subject, framing, light, mood, aspect ratio. Example for a bakery:

- Hero, 4:5: hands shaping dough on a floured bench, side light from a window, close crop, no faces.
- Menu band, 1:1 × 3: single pastries on the same linen, overhead, same distance.
- About, 3:2: the shop front at 7am, street visible, warm interior light.

This list doubles as a shot list for the client's photographer and as captions for placeholders.

## 2. Treatments

Every style chooses one treatment and applies it to all images. Options:

| Treatment | How (CSS/asset) | Styles |
|---|---|---|
| Natural, graded | consistent warm or cool grade in the source files; `filter: saturate(.9) contrast(1.02)` as a light unifier | Editorial Luxe, Wellness, Local & Friendly, Corporate |
| Black and white | `filter: grayscale(1) contrast(1.1)`; or real B&W files | Architectural, Gallery, Heritage, Studio |
| Duotone | SVG `feColorMatrix` or two blended layers (`mix-blend-mode: multiply` over a colour) | Retro Print, Swiss, Sport, Big Type |
| Grain | static noise overlay 3–6% | Dark Cinematic, Retro Print, Warm Organic |
| Halftone / riso | pre-processed assets or SVG pattern masks | Retro Print, Zine |
| Hard crop | tight, cropped mid-subject, deliberate | Sport, Studio, Zine |
| Framed | thin border + caption, generous mat | Heritage, Gallery, Editorial Mono |
| Cut-out | subject on flat colour, no background | Playful Pop, Maximalist, Chrome |
| Matte 3D | renders in the site's palette, soft studio light | Tech Precision, Chrome Futurism (silver), Lynkwell-style accents |

## 3. Aspect ratios and crops

- Fix a small set per site: e.g. 4:5 portrait, 3:2 landscape, 1:1 detail, 16:9 banner. Repeat them.
- Always reserve the space: `width`/`height` attributes or `aspect-ratio` plus `object-fit: cover`. This prevents layout shift.
- Set `object-position` per image so faces and subjects survive the mobile crop (check the 390px shot).
- Crop with intent: tight crops feel intimate or energetic; loose crops feel calm or architectural. Don't mix within a set.

## 4. When there are no photos

Never use grey boxes with an image icon, and never use random stock to fill space. In order of preference:

1. **Ask** the user for real photos, or for permission to use their Instagram or Google Business photos.
2. **Designed placeholders** that show intent: a block in a palette tint with the shot description as a caption, set in the style's label type (`Photo — the dining room at 8pm, candles lit, from the bar`). They look deliberate, they stress the layout honestly, and they tell the client what to shoot.
3. **Type and colour as the image:** let the style carry the page with large type, colour fields and pattern (Big Type, Swiss, Bauhaus, Maximalist).
4. **Drawn or generated assets** in the style's fixed vocabulary: SVG shapes (Bauhaus), simple line illustration with the palette (Playful Pop, Warm Organic), technical diagrams (Tech Precision). If image generation tools are available, generate with an explicit art-direction prompt matching the treatment, and label them as placeholders in the brief.
5. **Licensed photos** only as a last resort, from sources with clear licences (Unsplash, Pexels), re-graded to the site's treatment, and listed in BRIEF.md as "replace before launch".

Placeholder pattern:
```html
<figure class="ph" style="--ar: 4/5">
  <figcaption>Photo: hands shaping sourdough on the bench, morning window light</figcaption>
</figure>
```
```css
.ph { aspect-ratio: var(--ar); background: color-mix(in oklch, var(--color-accent) 12%, var(--color-surface)); display: grid; place-items: end start; padding: var(--space-s); }
.ph figcaption { font: 500 var(--step--1)/1.4 var(--font-body); color: var(--color-muted); max-width: 32ch; }
```

## 5. Illustration rules

If the style uses illustration: one illustrator's hand (one stroke weight, one corner treatment, one palette), drawn for the business's actual subjects, used in a few places with purpose. No isometric office scenes, no blob people with tiny heads, no abstract 3D shapes floating for no reason.

## 6. Video

Short, silent, looping footage can replace a hero photo (water, kitchen steam, a workshop). Rules: poster image always; 480p and 720p sources; `muted playsinline loop autoplay` only when `prefers-reduced-motion: no-preference`; a pause control for anything longer than 5 seconds that keeps moving; no text baked into video.

## 7. Technical

- Serve AVIF/WebP with a JPEG fallback; framework image components (`next/image`, Astro `<Image>`) do this.
- `loading="lazy"` and `decoding="async"` below the fold; the hero image `fetchpriority="high"` and not lazy.
- Meaningful `alt` for content images; `alt=""` for decorative ones; never the filename.
- Keep hero images under ~250 KB at 1440 wide; others under ~150 KB.
