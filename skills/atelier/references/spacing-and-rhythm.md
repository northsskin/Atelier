# Spacing and rhythm

Space is the cheapest design material and the one generated pages use worst: the same 96px between every section, the same 24px inside every card. Rhythm means *varied* spacing that follows rules.

## 1. One scale, named by role

Use a single scale on a 4px or 8px base, fluid between 390px and 1440px:

```css
:root {
  --space-3xs: clamp(0.25rem, 0.23rem + 0.1vw, 0.3125rem);  /* 4 → 5 */
  --space-2xs: clamp(0.5rem, 0.46rem + 0.2vw, 0.625rem);    /* 8 → 10 */
  --space-xs:  clamp(0.75rem, 0.7rem + 0.25vw, 0.9375rem);  /* 12 → 15 */
  --space-s:   clamp(1rem, 0.93rem + 0.35vw, 1.25rem);      /* 16 → 20 */
  --space-m:   clamp(1.5rem, 1.39rem + 0.55vw, 1.875rem);   /* 24 → 30 */
  --space-l:   clamp(2rem, 1.86rem + 0.7vw, 2.5rem);        /* 32 → 40 */
  --space-xl:  clamp(3rem, 2.8rem + 1vw, 3.75rem);          /* 48 → 60 */
  --space-2xl: clamp(4rem, 3.4rem + 3vw, 6rem);             /* 64 → 96 */
  --space-3xl: clamp(6rem, 4.9rem + 5.5vw, 10rem);          /* 96 → 160 */
  /* section sizes: pick per section, never one for all */
  --section-s: var(--space-2xl);
  --section-m: var(--space-3xl);
  --section-l: clamp(8rem, 5rem + 14vw, 16rem);             /* 128 → 256 */
}
```

## 2. Rules of proximity

- Space inside a group is smaller than space between groups. Label-to-field < field-to-field < group-to-group.
- A heading sits closer to the text it introduces than to the text above it (e.g. 1× below, 2–3× above).
- Buttons get space from the paragraph above them (`--space-m` or more), not from each other alone.
- Line length and leading are part of spacing: a wider column needs more leading and more space around it.

## 3. Section rhythm

Vary section padding deliberately. Patterns that work:

- **Tight → airy → full-bleed → tight.** A dense service list, a statement with huge space, an edge-to-edge image, then a compact contact band.
- **Bands.** Alternate ground and surface colours so sections are separated by colour change, letting padding shrink.
- **Asymmetric padding.** More space above a section heading than below the section's content (e.g. `padding-block: var(--section-l) var(--section-s)`), which pulls each section toward the next.
- **Zero-padding sections.** Full-bleed images and marquees often need no vertical padding at all.

Write the rhythm into the page plan: `Hero (full height) · Proof band (s) · Services (m) · Statement (l) · Work (bleed, 0) · Contact (m)`.

## 4. Component spacing

- Cards: inner padding proportional to the card (`--space-m` small, `--space-l`–`--space-xl` large); the gap between cards smaller than the section's outer padding.
- Nav: height 56–80px; links 24–40px apart; never let the nav touch the hero headline (keep at least `--space-xl`).
- Forms: 6–8px label-to-field, 16–24px between fields, 32px+ before the submit button.
- Footer: denser than the page body; use the small end of the scale.

## 5. Checking rhythm

On the screenshots at 1440 and 390, squint. You should see clear groups with clear gaps, and at least two different section heights. If everything has the same gap, the page will read as generated even with great type.

**Tailwind v4:** map the scale in `@theme` (`--spacing-section-s` etc.) so you write `py-section-m`, `gap-m`; don't fall back to `py-24` everywhere.
