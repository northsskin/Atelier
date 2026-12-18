# DESIGN.md: <Business name>

<!--
  Written by atelier during intake. Every command reads this before changing anything.
  Change a decision here first, then in code. Keep it short: decisions and tokens, not essays.
  If the project already had a DESIGN.md from another tool, keep its format and add what's missing.
-->

**Style:** <Style name> (`styles/<slug>.md`) <· mixed with <Style> for <type|colour|layout>>
**Feeling in one line:** <e.g. "a family-law practice that feels calm, exact and a little warm">
**Theme:** <light | dark | light with one dark band> · **Stack:** <plain HTML/CSS | Astro | Next.js + Tailwind>

## Signature moves (the 3–5 we're using)
1. <e.g. Left label column like a printed report>
2. <…>
3. <…>
**The one memorable moment:** <where effort goes: the hero type, a scroll scene, an image treatment>

## Typography
- **Display:** <Font> <weights> · case <none|uppercase|lowercase> · tracking <-0.02em> · leading <0.95>
- **Body:** <Font> <weights> · 17px/1.6 · measure <62ch>
- **Mono / hand / accent:** <Font, where it's used> (or none)
- **Loading:** `<Google Fonts css2 URL or next/font import or Fontsource packages>`
- **Fallbacks:** <system stack with similar metrics>
- **Paid alternative (if the client licenses one):** <Font, foundry>
- **Rules:** <e.g. one italic phrase per headline; tabular figures in prices>

## Colour
| Role | Hex | Use |
|---|---|---|
| bg | | page ground |
| surface | | panels, cards, bands |
| text | | body and headings |
| muted | | secondary text (≥4.5:1 on bg and surface) |
| line | | rules and borders |
| accent | | primary actions, one detail per screen |
| accent-ink | | text on accent (≥4.5:1) |
| focus | | focus ring (usually accent or text) |
<extra colours with a fixed job, e.g. brass for hairlines only>

**Accent rules:** <what the accent may and may not be used for>

## Shape, space and motion
- Radius: panels <0px> · controls <2px> · border <1px> · shadow <none | value>
- Section rhythm: <e.g. tight service list → airy statement → full-bleed photo → compact contact>
- Motion: ease `<cubic-bezier(…)>` · <dur>ms / <dur-fast>ms · what moves: <hero lines, image settle> · reduced motion: <opacity only | none>
- Breakpoints: 390 (design floor), 768, 1024, 1440 · max content width <76rem>

## Tokens
Plain CSS: paste into `:root`. Tailwind v4: paste inside `@theme { … }` and import `templates/tailwind-theme.css` after it.

```css
/* fonts: <Google css2 URL> */
:root {
  /* type: from the style's starter tokens, tuned for this brand */
  --font-display: ; --font-body: ;
  --weight-display: ; --case-display: ; --tracking-display: ; --leading-display: ;
  --step--1: clamp(0.8125rem, 0.8rem + 0.1vw, 0.875rem);
  --step-0: ; --step-1: ; --step-2: ; --step-3: ; --step-hero: ;

  /* colour */
  --color-bg: ; --color-surface: ; --color-text: ; --color-muted: ;
  --color-line: ; --color-accent: ; --color-accent-ink: ;
  --color-focus: var(--color-accent);

  /* shape */
  --radius: ; --radius-control: ; --border-width: ; --shadow: ;

  /* space (shared scale; section sizes vary per section) */
  --space-3xs: clamp(0.25rem, 0.23rem + 0.1vw, 0.3125rem);
  --space-2xs: clamp(0.5rem, 0.46rem + 0.2vw, 0.625rem);
  --space-xs:  clamp(0.75rem, 0.7rem + 0.25vw, 0.9375rem);
  --space-s:   clamp(1rem, 0.93rem + 0.35vw, 1.25rem);
  --space-m:   clamp(1.5rem, 1.39rem + 0.55vw, 1.875rem);
  --space-l:   clamp(2rem, 1.86rem + 0.7vw, 2.5rem);
  --space-xl:  clamp(3rem, 2.8rem + 1vw, 3.75rem);
  --space-2xl: clamp(4rem, 3.4rem + 3vw, 6rem);
  --space-3xl: clamp(6rem, 4.9rem + 5.5vw, 10rem);
  --space-section: ;                       /* the style's default */
  --section-s: var(--space-2xl);
  --section-m: var(--space-section);
  --section-l: clamp(8rem, 5rem + 14vw, 16rem);
  --gutter: clamp(1rem, 4vw, 4rem);
  --content: min(76rem, 100% - 2 * var(--gutter));
  --measure: ;

  /* motion */
  --ease: ; --dur: ; --dur-fast: ;
}

@media (prefers-reduced-motion: reduce) {
  :root { --dur: 0ms; --dur-fast: 0ms; }
}
```

## Changelog
- <date>: created from <style> during intake.
