# Polish

Goal: the last 10% that separates "designed" from "assembled". Run it after critique scores are all 4+, or when the user says "polish", "finish", "tighten up" or "ship it". Polish changes details, not direction: if something needs a new layout or palette, that's a critique fix, not polish.

Before starting, read `BRIEF.md`, `DESIGN.md` and the style file, and take fresh screenshots (`scripts/screenshot.mjs <url> --slices`). Work through the passes in order; each is quick.

## 1. Type pass
- Headlines: no widows or orphans (`text-wrap: balance`, or a `&nbsp;` between the last two words); designed line breaks on the hero at desktop; check the hero at 390 for a single word stranded on a line.
- Paragraphs: `text-wrap: pretty`; measure 55–75ch (style may say otherwise); no justified text without hyphenation.
- Real punctuation: curly quotes and apostrophes (’ “ ”), en dashes for ranges (9–5), em dashes or spaced en dashes per the voice, ellipsis character, non-breaking spaces in "£12", "10 am", "No. 4".
- Numbers: tabular figures in tables, prices and timetables; old-style in running text if the style uses them.
- Large type tracked tighter, small caps and labels tracked looser; no faux bold or faux italic (load the real weights).
- Font loading: no flash of invisible text; fallback metrics close enough that the swap doesn't shift layout.

## 2. Spacing and alignment pass
- Optical alignment: hanging punctuation on pull quotes, icons optically centred with text, large headlines nudged so the letter edge (not the box) aligns with the column.
- Consistent internal spacing inside each component type; section rhythm still varies on purpose.
- Nothing touches the viewport edge at 390 unless it's meant to bleed.

## 3. States pass
For every interactive element: default, hover, focus-visible, active/pressed, disabled, and (for async) loading. Forms: empty, filled, error (with a helpful message next to the field), success. Links distinguishable from text without relying on colour alone. Current page marked in the nav (`aria-current="page"`).

## 4. Content edges
- Long and short content: a two-word headline and a twenty-word one both look intentional; a missing image doesn't collapse a card.
- Empty states and "sold out" or "closed today" states where the business has them.
- 404 page in the style; print stylesheet for menus, timetables or price lists people will print.

## 5. Motion pass
- Durations and curves match DESIGN.md; nothing animates on every scroll back and forth unless intended; nothing animates layout properties (width, top, margin) when transform/opacity would do.
- `prefers-reduced-motion: reduce` turns motion off or to simple opacity, and pauses video and marquees; every marquee or autoplay has a visible pause control.
- No janky first paint: reveal-hidden content only behind the JS-added class.

## 6. Performance pass
- Images: modern formats (AVIF/WebP), `srcset`/`sizes`, explicit dimensions, `loading="lazy"` below the fold, `fetchpriority="high"` on the hero image only.
- Fonts: only the weights used; subset if self-hosting; preload the above-the-fold display face only.
- No unused libraries (an animation library for one fade is a smell); CSS and JS minified in production.
- Re-run screenshots: CLS should read 0 or near it.

## 7. Meta and finish
- `<title>` (business — what — place), meta description written for humans, OG title/description/image (1200×630, designed in the style, not a screenshot), favicon (SVG + PNG fallbacks), `theme-color` from the ground colour, `lang` set.
- Structured data where it helps a local business (`LocalBusiness` with opening hours, address, phone).
- Copyright year, legal/registration lines the business needs (company number, licences), accessible cookie notice only if cookies are actually set.

## 8. Final check
1. `node <skill>/scripts/slop-check.mjs <src>`: no highs; score should not have dropped.
2. Fresh screenshots at 390/768/1440, **looked at**, after the last change.
3. One keyboard run-through of the main path (land → understand → act).
4. Tell the user what you changed in this pass (a short list) and anything that still needs their input (real photos, confirmed prices, testimonials).

## Focused passes

The single-purpose commands use the same structure, scoped down:
- **typeset:** pass 1 plus the type sections of the style and `references/typography.md`; may change the scale and pairing if DESIGN.md is updated first.
- **colorize:** `references/color.md`; adjust palette roles and contrast; update DESIGN.md first, then tokens.
- **animate:** `references/motion.md` and the style's motion section; add or tune the few motions that matter; pass 5.
- **copy:** `references/copywriting.md`; rewrite headlines, subheads, CTAs and microcopy; run `slop-check --only copy`.
- **responsive:** `references/responsive.md`; screenshots at 320, 390, 768, 1024, 1440 (`--widths 320,390,768,1024,1440`); fix every width.
