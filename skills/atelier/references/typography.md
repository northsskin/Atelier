# Typography

Type is most of a website. Get it right and plain layouts look designed; get it wrong and nothing else saves the page. Read this for `typeset`, for `build`, and whenever a style file's pairing needs adapting.

## Contents
1. Choosing faces
2. Pairing by personality
3. Free sources and paid alternatives
4. The scale
5. Setting text (measure, leading, tracking, case)
6. Details that signal care
7. Loading fonts
8. Code

---

## 1. Choosing faces

Start from the brand, not from what's popular. Ask: if this business were a printed object, what would it be? A restaurant menu, a legal letterhead, a gig poster, a skincare label, a technical manual, a wine label, a children's book. The display face should belong on that object.

Then pick the body face for the reading job: long paragraphs want a text face with open counters and moderate contrast; short UI and labels can take a grotesk or mono.

Rules of thumb:
- **Two families is the norm, three the maximum** (display, text, optional mono or script for one job).
- **Contrast between them, not similarity.** Serif display + grotesk body, heavy grotesk display + light text serif, condensed display + wide body. Two similar sans-serifs look like a mistake.
- **A family with range beats two families.** A variable serif with optical sizes (Fraunces, Newsreader, Source Serif 4) can be the display at 300 and the text at 400.
- **Never default.** Inter, Roboto, Open Sans, Poppins and Montserrat are fine *body* faces when a style calls for neutrality, but they should never be the whole system without a reason written in DESIGN.md.

## 2. Pairing by personality

| Personality | Display | Text | Notes |
|---|---|---|---|
| Refined, editorial, luxury | Cormorant Garamond, Playfair Display, Bodoni Moda, Fraunces (opsz high), Instrument Serif | Inter Tight, Hanken Grotesk, Manrope, Newsreader | High-contrast serifs need size: below 28px they sparkle and break. |
| Calm, warm, wellness | Source Serif 4 (300), Newsreader, Gilda Display, Lora | Hanken Grotesk, Figtree, Karla | Light weights, italic for emphasis (Aurelle). |
| Confident, modern, exact | Archivo (800), Inter Tight (800), Schibsted Grotesk, Neue Montreal (paid) | Inter, Hanken Grotesk | Caps with tight tracking at large sizes (Lynkwell). |
| Swiss, systematic | Hanken Grotesk, Inter Tight, Instrument Sans, Neue Haas (paid) | same family | Hierarchy from size and position; flush left. |
| Technical, precise | Space Grotesk, Geist, JetBrains Mono, IBM Plex Sans + Plex Mono | IBM Plex Sans, Geist | Mono for labels and data only, not paragraphs. |
| Friendly, local, practical | Bricolage Grotesque, DM Sans, Nunito Sans, Recoleta (paid) | DM Sans, Nunito Sans, Atkinson Hyperlegible | Rounded terminals read warm; keep weights sturdy. |
| Playful, consumer | Bricolage Grotesque, Fredoka, Shrikhand, Gloock | DM Sans, Figtree | One loud face, one quiet. |
| Old world, heritage | IM Fell English, Cormorant SC, Libre Caslon Display, EB Garamond | EB Garamond, Libre Caslon Text | Small caps, ornaments, old-style figures. |
| Craft, artisan | Rye, Bevan, Alfa Slab One, Ultra; script accent: Pinyon Script, Caveat | Libre Franklin, Crimson Pro | Script for one word, never a sentence. |
| Kinetic, sport | Anton, Oswald, Barlow Condensed (italic), Big Shoulders Display | Barlow, Archivo | Condensed italic caps; numbers matter. |
| Retro print, zine | Bagel Fat One, Rubik Mono One, Chivo (900), Gloock, Bowlby One | Space Mono, Courier Prime, Work Sans | Mixed sizes are part of the look. |
| Poster, big type | Anton, Archivo Black, Bebas Neue, Inter Tight 900, Unbounded | Inter, Archivo | Type is the image; fill the width. |

The style files give tested pairings; this table is for adapting when a brand needs a variation.

## 3. Free sources and paid alternatives

Free first: Google Fonts, Fontshare (Indian Type Foundry: Satoshi, General Sans, Cabinet Grotesk, Clash Display, Switzer, Gambetta, Zodiak, Erode), Velvetyne, Collletttivo, The League of Moveable Type, Uncut.wtf (check each licence), open-source families (Inter, IBM Plex, Source, JetBrains Mono, Geist).

Paid alternatives worth naming to a client when budget allows: Klim (Söhne, Tiempos, Domaine), Grilli Type (GT America, GT Sectra, GT Super), Commercial Type (Graphik, Canela, Lyon), Pangram Pangram (Neue Montreal, Editorial New, PP Mori: free for personal use, paid commercial), Dinamo (Favorit, Diatype), Colophon (Apercu), Displaay, OH no Type Co.

Never assume a font is installed. Always load it, and always give a fallback stack with similar metrics.

## 4. The scale

Pick the ratio from the style's attitude, then build steps with `clamp()` so each step is fluid between a phone (390px) and a wide desktop (1440px).

| Attitude | Ratio | Hero at 1440 | Used by |
|---|---|---|---|
| Quiet, refined | 1.2–1.25 | 32–48px | Quiet Minimal, Gallery Index |
| Balanced | 1.333 | 56–80px | Corporate Refined, Local & Friendly, Wellness |
| Editorial | 1.5 | 80–112px | Editorial Luxe, Architectural, Heritage |
| Loud | 1.618+ or hand-set | 112–220px | Big Type, Sport, Neo-Brutalist, Studio Agency |

Formula for a fluid step: `clamp(min, intercept + slope·vw, max)` where min is the 390px size and max the 1440px size. A quick way: slope = (max − min) / (1440 − 390) × 100 vw; intercept = min − slope × 3.9 (in px, then convert to rem).

Name steps by role, not by size, so a style change doesn't rename everything:

```css
:root {
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem);   /* captions, labels */
  --step-0:  clamp(1rem, 0.96rem + 0.2vw, 1.125rem);     /* body 16 → 18 */
  --step-1:  clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);   /* lead */
  --step-2:  clamp(1.6rem, 1.35rem + 1vw, 2.25rem);      /* h3 */
  --step-3:  clamp(2.1rem, 1.6rem + 2vw, 3.5rem);        /* h2 */
  --step-4:  clamp(2.75rem, 1.8rem + 4vw, 5.5rem);       /* h1 */
  --step-hero: clamp(3rem, 1.5rem + 6.5vw, 7.5rem);      /* display */
}
```

Body text: 16px minimum on phones, 17–19px on desktop for reading-heavy pages. Never set body below 16px to "look refined": refinement comes from leading and measure, not from shrinking.

## 5. Setting text

**Measure.** Body copy 55–75 characters per line (`max-width: 62ch` on paragraphs, not on the container). Leads and intros can go narrower (40–50ch). Headlines are set by eye: break lines on meaning, use `text-wrap: balance`, and hand-break with `<br>` only for display lines (Lynkwell sets each headline line as its own span).

**Leading.** Body 1.5–1.7 (the longer the line, the more leading). Leads 1.4–1.5. Headings 1.0–1.2. Display 0.88–1.05; heavy caps can go to 0.9. Set leading per step, not globally.

**Tracking.** Large display: tighten (−0.01 to −0.04em, more as size grows). Body: 0. All caps and small caps: open up (+0.04 to +0.16em, more as size shrinks). Mono labels: +0.02 to +0.08em.

**Case.** Sentence case is the default for headings and buttons. All caps for short labels, eyebrows, nav in some styles, and display type in styles that call for it (Lynkwell, Sport, Big Type). Never all caps for paragraphs.

**Weight.** Use the weight contrast the style specifies. Thin weights (100–300) only at display sizes. Avoid faux bold: load the weights you use and set `font-synthesis: none`.

**Emphasis.** Italic cut, weight change, or accent colour; never more than one at a time. Underlines are for links.

## 6. Details that signal care

- Curly quotes and apostrophes (’ “ ”), not straight; en dash for ranges (9–5, 2019–2026); em dash sparingly.
- `&nbsp;` to keep units and names together: `10&nbsp;am`, `$40&nbsp;/&nbsp;hour`, `Dr.&nbsp;Ana Ruiz`, and before the last word of a short headline to avoid a one-word widow.
- `font-variant-numeric: tabular-nums` in prices, tables, timers; `oldstyle-nums` in running text for serif styles; `lining-nums` in data.
- Hanging punctuation on pull quotes (`hanging-punctuation: first` in Safari; or a negative text-indent on the opening quote).
- Optical sizes: `font-optical-sizing: auto`, or set `font-variation-settings: "opsz" 72` on display when the font has the axis.
- Small caps for abbreviations in serif styles: `font-variant-caps: all-small-caps` (only if the font has real small caps).
- Links: underline offset 0.15–0.25em, thickness 1px or `from-font`, colour slightly lighter than the text, darkening on hover.
- `text-rendering: optimizeLegibility` on headings only (it can slow long pages).

## 7. Loading fonts

- Self-host where the stack allows (`next/font`, Astro's font tooling or Fontsource, or downloaded WOFF2). It removes a third-party request and a privacy question.
- Subset to the characters and weights you use; a display face often needs only one weight.
- `font-display: swap` for body; for a large display face, `swap` plus a metric-matched fallback (`size-adjust`, `ascent-override`) to avoid the headline jumping. `next/font` does this automatically.
- Preload only the one or two files used above the fold.
- If using Google Fonts by link in a quick prototype, use `<link rel="preconnect">` and the `css2` API with only the needed weights and `display=swap`.

## 8. Code

**Plain CSS**
```css
:root {
  --font-display: "Fraunces", "Iowan Old Style", Georgia, serif;
  --font-body: "Hanken Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif;
}
body { font: 400 var(--step-0)/1.6 var(--font-body); font-synthesis: none; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 300; line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance; }
h1 { font-size: var(--step-hero); line-height: 0.98; letter-spacing: -0.03em; }
p { max-width: 62ch; text-wrap: pretty; }
.eyebrow { font: 600 var(--step--1)/1 var(--font-body); text-transform: uppercase; letter-spacing: 0.14em; }
.price { font-variant-numeric: tabular-nums lining-nums; }
```

**Tailwind v4** (tokens from `templates/tailwind-theme.css` give `font-display`, `text-hero`, etc.)
```html
<h1 class="font-display text-hero font-light leading-[0.98] tracking-[-0.03em] text-balance">
  Same-week appointments, <em>without the waiting room.</em>
</h1>
<p class="max-w-[62ch] text-pretty text-lg/relaxed text-muted">…</p>
```
