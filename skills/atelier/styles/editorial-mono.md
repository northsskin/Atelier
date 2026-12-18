# Editorial Mono

> A beautifully printed technical manual: monospace on warm paper, box rules, footnotes, one red pen. Literate, not "hacker".

## 1. Best for / avoid for
**Best for:** writers and newsletters, research labs and think tanks, indie software and open-source projects, small publishers, architects' and designers' journals, documentation sites, podcasts with show notes, conferences for practitioners.
**Avoid for:** luxury, kids, food, anything sensual. And never as a "terminal", "matrix" or "hacker" theme.

## 2. Typography
**Pairing A (default):** IBM Plex Mono (400, 500, 600, italic) for everything. Google Fonts.
**Pairing B:** JetBrains Mono (display 700) + IBM Plex Serif (body 400). Mono headings, serif reading. Google Fonts.
**Pairing C:** Martian Mono (display, wide) + Martian Mono (body 300–400). Google Fonts.
**Paid alternative:** GT America Mono (Grilli Type), Berkeley Mono (US Graphics), Söhne Mono.
**Scale:** restrained (mono is wide): ratio 1.25. Hero `clamp(2rem, 1.3rem + 3vw, 3.75rem)`/1.1; h2 `clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem)`/1.2; h3 1.125rem/1.35; body 0.9375rem → 1rem/1.7; footnotes 0.8125rem.
**Weights:** headings 600; body 400; italic for emphasis and titles.
**Case and tracking:** sentence case; caps labels +0.04em; never negative tracking on mono.
**Rules:** measure 62–72 *characters* (mono counts honestly); hanging punctuation where possible; numbered footnotes and sidenotes; real typographic quotes even in mono.

## 3. Color
**Palette A, Paper & Vermilion (default):**
| Role | Hex |
|---|---|
| bg | `#F4F1EA` |
| surface | `#EAE5DA` |
| text | `#1A1814` |
| muted | `#57524A` |
| line | `#CFC8BA` |
| accent | `#C23A1C` |
| accent-ink | `#FFFFFF` |
**Palette B, Blue Pencil:** bg `#F3F2EE`, surface `#E8E6E0`, text `#191A1C`, muted `#55575B`, line `#D2D0C8`, accent `#2846B8`, accent-ink `#FFFFFF`.
**Palette C, Warm Night (dark, optional):** bg `#1B1915`, surface `#24211C`, text `#ECE5D6`, muted `#A69E8E`, line `#3A352D`, accent `#E8A33D`, accent-ink `#1B1915`.
**Accent rules:** the accent is a pen colour: links, footnote markers, the active nav item, a margin note. The dark palette is warm brown-black with amber; **never green or cyan on black, never a blinking cursor, never scanlines**. If a dark mode is wanted, it's a reading lamp, not a terminal.

## 4. Layout grammar
A document: one main column with a margin column for sidenotes, footnotes and metadata (date, reading time, tags). Box-drawing rules (`┌ ─ ┐` drawn in CSS borders, not characters) around asides. 12-column grid, max 1180px: main column 7, margin 3. Lists and tables do a lot of work. Density medium-high.

## 5. Spacing
Base unit = 1 line of body text (about 1.7rem); spacing in multiples of that so the page has a baseline feel. Sections separated by a rule and a numbered heading ("§ 3"). Rhythm: title + standfirst + metadata → contents (a real table of contents) → the writing → notes → about / subscribe.

## 6. Shape and surface
Radius 0. Borders 1px `--color-line`, sometimes dashed; boxes around asides and code. No shadows. Optional faint paper texture.

## 7. Imagery and art direction
Figures with numbered captions ("Fig. 3: …"), diagrams and charts drawn in the ink colours, scanned notebook pages, black-and-white photographs with a caption. Images sit in the text column at its width or break into the margin. No stock.

## 8. Motion
Practically none: links underline on hover, footnote popovers appear instantly, a reading-progress hairline at the top. Reduced motion: identical.

## 9. Signature moves
1. Sidenotes in the margin column.
2. Section marks (§) and numbered headings.
3. Bordered asides and code boxes with a caption label.
4. A real table of contents.
5. Footnote markers and links in the accent "pen" colour.

## 10. Component notes
**Nav:** a single line: name, sections, subscribe. **Hero:** title + standfirst + metadata; no image required. **Buttons:** bordered rectangles with mono labels ("[ Subscribe ]" visually, with real button semantics). **Cards:** list rows with date and title. **Forms:** a one-field email form with a note about frequency. **Footer:** colophon (fonts used, how it's built, licence), RSS link.

## 11. Copy voice
Precise, curious, conversational in the way good essays are. Short paragraphs, footnotes for asides.
**Sample business:** Field Notes on Repair, a fortnightly newsletter about fixing things, by a materials engineer.
**Sample headline:** Notes on fixing things that weren't meant to be fixed.
**Sample subhead:** A fortnightly letter on repair, materials and maintenance, from a materials engineer in Rotterdam. 6,000 readers, no ads.

## 12. What kills it
Green text on black; blinking cursors; ASCII art banners; "> hello world" heroes; fake terminal windows (these are the neon/hacker tell and the reason this style is easy to get wrong). Also: mono at negative tracking; overlong lines; no hierarchy because "it's all mono".

## 13. Real-world references
Technical manuals and field guides; typewritten reports; academic papers with sidenotes; well-made personal sites of writers and researchers.

## 14. Mixing notes
Lends labels and footnotes to Tech Precision and Swiss. Takes Corporate Refined restraint for a think tank. Clashes with Playful Pop, Maximalist, Chrome Futurism, Wellness Soft.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&display=swap */
:root {
  --font-display: "IBM Plex Mono", ui-monospace, monospace;
  --font-body: "IBM Plex Mono", ui-monospace, monospace;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --weight-display: 600; --case-display: none; --tracking-display: 0em; --leading-display: 1.1;
  --step-0: clamp(0.9375rem, 0.92rem + 0.1vw, 1rem);
  --step-1: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-2: clamp(1.125rem, 1.07rem + 0.25vw, 1.25rem);
  --step-3: clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem);
  --step-hero: clamp(2rem, 1.3rem + 3vw, 3.75rem);
  --color-bg: #F4F1EA; --color-surface: #EAE5DA; --color-text: #1A1814; --color-muted: #57524A;
  --color-line: #CFC8BA; --color-accent: #C23A1C; --color-accent-ink: #FFFFFF;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(3rem, 2.5rem + 2.5vw, 5.5rem); --measure: 68ch;
  --ease: linear; --dur: 120ms; --dur-fast: 80ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; build the margin column with `grid-cols-[minmax(0,7fr)_minmax(0,3fr)]`.
