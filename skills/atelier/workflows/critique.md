# Critique

Goal: an honest, evidence-based score of a page against the brief, with a concrete fix for anything below 4. Use it after building, before polish, and whenever the user asks "what do you think?" or "does this look AI?". It works on any site, ours or not.

## 1. Gather evidence first (never score from code alone)

1. Read `BRIEF.md` and `DESIGN.md` if they exist (no brief: infer the business, audience and goal from the page and say what you inferred).
2. `node <skill>/scripts/screenshot.mjs <url-or-folder> --slices` and **look at the images** at 390, 768 and 1440: fold first (it's what most visitors judge), then the full page.
3. `node <skill>/scripts/slop-check.mjs <source-folder>` (or the built output). Note the score and every high/medium hit.
4. Note the screenshot script's facts: overflow, CLS, tap targets, invisible elements, console errors.

## 2. Score ten criteria, 1–5

Score each with one line of evidence ("hero headline is 38px at 1440 against 17px body: a 2.2× jump"). 5 = a design studio would ship it; 4 = good, minor notes; 3 = competent but generic or flawed; 2 = clearly weak; 1 = broken or wrong for the brief.

| # | Criterion | What a 5 looks like | Common reasons for ≤3 |
|---|---|---|---|
| 1 | **Distinctiveness** | You could tell what business this is with the logo covered; one memorable moment; no template sequence. | Swap test fails; hero-pill + centred headline + two buttons; icon grid; generic gradient. |
| 2 | **Fit to brief and audience** | Every section serves the goal; the visitor's first questions are answered in order; tone matches the audience. | Pretty but the phone number is buried; luxury cues for a budget trade; missing prices/hours/area. |
| 3 | **Typography** | Committed pairing with a clear job split; confident scale (hero ≥4× body for expressive styles); tuned leading and tracking; good line length; no widows in headlines. | Timid scale; one family doing everything without intent; default tracking on big type; 100-character lines. |
| 4 | **Colour** | A fixed palette with roles; tinted neutrals; accent used with discipline; contrast passes. | Rainbow of accents; untinted greys; neon/glow; purple-blue gradient; low-contrast muted text. |
| 5 | **Layout and composition** | A visible grid with deliberate breaks; asymmetry where it helps; clear hierarchy per section. | Everything centred and equal; boxes in boxes; same layout repeated. |
| 6 | **Spacing and rhythm** | Space groups and separates; sections breathe at different tempos; consistent internal spacing. | Identical padding everywhere; cramped mobile; random gaps. |
| 7 | **Imagery and art direction** | One treatment, consistent ratios and grade, real subjects or honest designed placeholders. | Stock, mixed crops, grey boxes, AI art, decorative blobs. |
| 8 | **Copy** | Specific (names, numbers, places); headlines pass the swap test; CTAs say what happens. | AI vocabulary; three-adjective subheads; fake proof; lorem; vague CTAs ("Get started"). |
| 9 | **Motion and interaction** | Few, purposeful movements in the style's character; good hover/focus/active states; reduced-motion respected. | Everything fades up; bounce; scroll-jacking; no states; motion that hides content. |
| 10 | **Craft and robustness** | Works at 390/768/1440; WCAG AA; keyboard and visible focus; no CLS; fast; real meta. | Overflow on mobile; tiny tap targets; missing alt/labels; layout shift; console errors. |

**Any score under 4 gets a fix.** A fix is specific and actionable: what to change, where, to what value. "Increase hero to `clamp(3rem, 1rem + 7vw, 7.5rem)`, leading 0.92, tracking −0.03em" — not "make the type bolder".

## 3. Output format

```
## Critique: <page or URL>
Brief: <one line> · Style: <name> · Slop-check: <score>/100 (<n> high, <n> medium)

| Criterion | Score | Evidence |
|---|---|---|
| Distinctiveness | 3 | Hero is the centred stack from the template; the signature move (left label column) doesn't appear until section 4. |
| ... | | |

**Overall:** <average to one decimal> — <one sentence verdict>

### Fixes (highest impact first)
1. **Distinctiveness → 4+:** move the label column into the hero; left-align the headline at 7/12 width; drop the pill badge.
2. ...

### Keep
- <the 2–3 things that are working and must survive the fixes>
```

Order fixes by impact on how the page *reads*, not by ease. Name what's working too: it protects good decisions from being "fixed" away.

After applying fixes, re-screenshot and re-score only the criteria you touched.

## 4. Definition of done

A page is done when all of these are true:
- [ ] No criterion below 4.
- [ ] `slop-check` reports **no high** findings; every medium is fixed or has a written reason.
- [ ] Screenshots at 390, 768 and 1440 were taken *after the last change* and actually looked at.
- [ ] WCAG AA: text contrast 4.5:1 (3:1 for large text), UI component contrast 3:1, labels on fields, alt on images, landmarks and heading order.
- [ ] Every interactive element works by keyboard with a visible focus style.
- [ ] `prefers-reduced-motion` respected; nothing is invisible without JS.
- [ ] No layout shift (CLS < 0.05 in the screenshot facts; images have dimensions; fonts have fallbacks).
- [ ] Real `<title>`, meta description, OG tags and image, favicon, `lang`.
- [ ] Draft content listed in BRIEF.md so the user knows what to replace.

## Audit mode (`/atelier audit`)

Technical checks without the taste scoring: run slop-check and the screenshot facts, then go through `references/accessibility.md`, `references/performance.md` and `references/responsive.md` checklists. Report problems grouped by severity (blocks launch / should fix / nice to have) with file and line where possible. Don't restyle anything in audit mode.
