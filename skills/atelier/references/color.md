# Color

A palette is a set of roles, not a set of swatches. Read this for `colorize`, for `build`, and whenever you adapt a style's palette to a brand colour.

## Contents
1. Roles
2. Building a palette from a brand colour
3. Proportion: how much accent
4. Tinted neutrals
5. Dark palettes done right
6. Contrast
7. Gradients, texture and overlays
8. The neon trap
9. Code

---

## 1. Roles

Every palette in this skill uses the same role names, so tokens, components and styles stay interchangeable:

| Token | Role |
|---|---|
| `--color-bg` | the page ground |
| `--color-surface` | raised or banded areas (cards, alternating sections) |
| `--color-text` | primary text and dark UI |
| `--color-muted` | secondary text (must still pass 4.5:1 on bg and surface) |
| `--color-line` | hairlines, dividers, input borders |
| `--color-accent` | the one colour with a job (primary action, links, highlights) |
| `--color-accent-ink` | text/icons placed *on* the accent (passes 4.5:1 against it) |
| `--color-inverse-bg` / `--color-inverse-text` | an inverted band or featured card (optional) |
| `--color-focus` | focus ring (often the accent or text) |
| `--color-error`, `--color-success` | state only, never decoration |

A style may add one or two named extras (a second spot colour in Retro Print, the primaries in Bauhaus), but they must have stated roles.

## 2. Building a palette from a brand colour

When a client has a brand colour:
1. Decide whether it is the **accent** (small, sharp, frequent) or the **ground** (large, calm). Most brand colours are accents; a deep or muted brand colour can be a ground or inverse band.
2. Convert it to OKLCH. Keep its hue (h) for the neutral tint.
3. Build neutrals at that hue with low chroma (0.005–0.02): bg L≈0.97, surface L≈0.93, line L≈0.86, muted L≈0.45, text L≈0.18.
4. Check the accent against bg and surface for 3:1 (non-text UI) and against white or text for 4.5:1 if it carries text. Adjust L, not hue, until it passes.
5. Derive `accent-ink`: whichever of bg or text passes 4.5:1 on the accent.

```css
:root {
  --brand-h: 155;                                   /* from the brand colour */
  --color-bg:      oklch(0.97 0.006 var(--brand-h));
  --color-surface: oklch(0.935 0.01 var(--brand-h));
  --color-line:    oklch(0.86 0.012 var(--brand-h));
  --color-muted:   oklch(0.45 0.015 var(--brand-h));
  --color-text:    oklch(0.19 0.012 var(--brand-h));
  --color-accent:  oklch(0.38 0.08 var(--brand-h));  /* deep sage, Aurelle-like */
  --color-accent-ink: oklch(0.98 0.005 var(--brand-h));
}
```
Always also write hex fallbacks into DESIGN.md so other tools can read them.

When there is no brand colour, take the style's palette and let the industry nudge it: food and hospitality warm, health cool or green, finance deep and cool, trades a strong practical primary (safety orange, signal blue, workwear navy), kids saturated, luxury desaturated.

## 3. Proportion: how much accent

The 60/30/10 split is a reasonable starting point: about 60% ground, 30% text and secondary surfaces, under 10% accent. Restrained styles go further (Swiss and Editorial often under 3% accent). Rules:
- The accent marks *where to act or look*. If everything is accented, nothing is.
- One accent per screen-height is plenty in restrained styles.
- Don't use the accent for large backgrounds unless the style says so (Neo-Brutalist, Playful Pop, Maximalist, Bauhaus do; most don't).
- Colour photography counts toward the palette. A page with rich photos needs a quieter UI palette.

## 4. Tinted neutrals

Untinted greys are the clearest sign of an undesigned page. Warm grounds (bone, cream, sand: hue 60–90) suit hospitality, craft, editorial; cool grounds (fog, paper-blue: hue 220–250) suit tech, health, finance; green-greys (hue 120–160) suit wellness and nature. Text should be a tinted near-black, not `#000`.

If using Tailwind, don't use the stock `gray`/`slate`/`zinc` ramps for the system: define your own neutrals in `@theme` and use those names.

## 5. Dark palettes done right

When a style or brand calls for dark:
- Ground: a tinted dark with some chroma (`#0F1115` ink, `#14110F` warm, `#0E1512` forest, `#141019` aubergine), never `#000`.
- Text: warm off-white (`#ECE8E1`, `#E9E6DF`), never `#FFF`, which glares.
- Raise surfaces by getting *lighter*, not by adding shadows.
- Desaturate the accent slightly and raise its lightness; saturated colours vibrate on dark.
- Photography and video carry dark pages; dark with nothing but text and cards is where AI pages live.
- Muted text on dark still needs 4.5:1: around L 0.70 on a L 0.15 ground.

## 6. Contrast

- Body text and its background: 4.5:1 minimum (WCAG AA); aim for 7:1 on long reads.
- Large text (24px+, or 18.66px+ bold): 3:1.
- UI boundaries, icons, focus rings, input borders that identify the control: 3:1 against neighbours.
- Text on photos: add an overlay (flat `rgba` or a gradient from the text side) until the worst part of the image passes. Check the screenshot, not the theory.
- Placeholder text in inputs is still text: 4.5:1 if it conveys anything, or replace it with a visible label.
- Record contrast decisions in DESIGN.md or as CSS comments (Lynkwell does: "Stone on bone is only 1.84:1, so muted copy uses #5B5A58: 6.02:1").

## 7. Gradients, texture and overlays

Gradients are allowed when they mean something: light falling across a surface, a fade that keeps text legible on a photo, a tonal sky in Wellness Soft, a chrome sheen in Chrome Futurism. Rules: stay within one or two neighbouring hues; low contrast between stops; large and soft, not banded; never on text.

Texture belongs to specific styles: grain (Retro Print, Dark Cinematic, Warm Organic), paper (Craft, Heritage, Zine), halftone (Retro Print, Zine). Keep grain subtle (2–6% opacity), static, and as a single overlay, not per element. An SVG `feTurbulence` noise or a 200px tiling PNG both work.

## 8. The neon trap

If you find yourself choosing `#00FF88`, `#39FF14`, `#0FF`, `#F0F`, lime, or any colour with very high chroma at mid lightness on a dark ground, stop. That's the arcade look (`ai-tells.md` → Neon on green). For energy, use one saturated but *grounded* accent on a light or deep-tinted ground: cobalt `#2B4BFF`, signal red `#E23B2E`, safety orange `#FF5A1F`, ultramarine `#3A3AF4`, chrome yellow `#F6C445` (on dark ink, not black), racing green `#0B4D2C`. Greens that work: bottle, moss, sage, racing, olive.

## 9. Code

**Plain CSS, with a dark variant only if the brief asks for one**
```css
:root {
  color-scheme: light;
  --color-bg: #F3EFE7; --color-surface: #E8E1D5; --color-text: #1C1A17;
  --color-muted: #5E5850; --color-line: #D9D1C3;
  --color-accent: #C2452D; --color-accent-ink: #FFF8F0;
  --color-focus: var(--color-text);
}
::selection { background: color-mix(in oklch, var(--color-accent) 25%, var(--color-bg)); color: var(--color-text); }
a { color: var(--color-text); text-decoration-color: color-mix(in oklch, var(--color-accent) 60%, transparent); }
.btn-primary { background: var(--color-accent); color: var(--color-accent-ink); }
```

**Tailwind v4**: define tokens once; `templates/tailwind-theme.css` maps them to utilities.
```html
<a class="bg-accent text-accent-ink hover:bg-text hover:text-bg">Book a table</a>
<p class="text-muted">Open Tuesday to Sunday, 5–11&nbsp;pm.</p>
```
