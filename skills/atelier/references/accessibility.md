# Accessibility

WCAG 2.2 AA is the floor for every site this skill builds. Most of it is also just good design: clear contrast, visible focus, real labels. Read this for `audit` and before calling any build done.

## 1. Structure
- One `<h1>` per page; headings in order (no skipping from h2 to h4 for styling: style the right level instead).
- Landmarks: `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`; sections with a heading get `aria-labelledby`.
- A skip link as the first focusable element: `<a class="skip" href="#main">Skip to content</a>`, visible on focus.
- `lang` on `<html>`; `<title>` unique per page.
- Lists are `<ul>`/`<ol>`, tables are `<table>` with `<th scope>`, buttons are `<button>`, links are `<a href>`. No clickable `<div>`s.

## 2. Contrast
- Text 4.5:1 (large text 3:1); UI components and focus indicators 3:1 against what's next to them.
- Check text on photos at the worst part of the image, at every width.
- Muted text is where most failures hide: verify `--color-muted` on both `--color-bg` and `--color-surface`.
- Don't rely on colour alone for meaning (errors need text, links in body copy need underlines).

## 3. Keyboard and focus
- Everything interactive reachable and usable by keyboard, in a logical order.
- A visible `:focus-visible` style on every control, designed in the style: e.g. `outline: 2px solid var(--color-focus); outline-offset: 3px;`. Never `outline: none` without a replacement.
- Menus and dialogs: focus moves in on open, is trapped while open, returns to the trigger on close, `Esc` closes.
- No keyboard traps in carousels, embeds or custom widgets.
- Sticky headers must not cover the focused element (`scroll-padding-top`).

## 4. Forms
- Visible `<label for>` on every field; group related controls with `<fieldset>`/`<legend>`.
- Errors in text, linked with `aria-describedby`, field marked `aria-invalid="true"`; an error summary for long forms.
- `autocomplete` tokens on personal fields; correct `type` and `inputmode`.
- Don't disable the submit button to signal errors; let people submit and explain.

## 5. Images and media
- Content images: `alt` that says what the image shows *for this page's purpose*. Decorative: `alt=""` (and `aria-hidden` on decorative SVGs).
- Icon-only buttons: `aria-label`, or visually hidden text.
- Video: captions if there's speech; no autoplay with sound; pause controls for motion over 5 seconds.

## 6. Motion and time
- Respect `prefers-reduced-motion` (`motion.md` §6).
- Nothing flashes more than three times a second.
- Carousels don't auto-advance, or have pause and are paused on hover/focus.

## 7. Touch and pointer
- Targets 24×24px minimum (WCAG 2.2), 44×44px preferred.
- No hover-only information; tooltips also appear on focus and tap.
- Drag interactions have a non-drag alternative.

## 8. Content
- Link text makes sense out of context ("See the spring menu", not "Click here").
- Plain language; expand abbreviations on first use.
- Zoom to 200% and text spacing overrides don't break layout (use relative units, avoid fixed heights on text containers).

## 9. Checking
1. Keyboard pass: Tab through the whole page; every stop visible and sensible.
2. Screenshots with `--reduced-motion`.
3. Contrast: check token pairs in DESIGN.md (list them with ratios).
4. If available: `npx @axe-core/cli <url>` or Lighthouse accessibility audit. Fix every violation; review every "needs review".
5. `node <skill>/scripts/slop-check.mjs` flags missing alt, removed outlines and missing reduced-motion handling.

## 10. Code snippets
```css
.skip { position: absolute; left: 1rem; top: -4rem; z-index: 100; padding: .75rem 1rem; background: var(--color-text); color: var(--color-bg); }
.skip:focus { top: 1rem; }
:focus-visible { outline: 2px solid var(--color-focus, currentColor); outline-offset: 3px; }
.visually-hidden { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }
```
Tailwind: `sr-only`, `focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus`, `motion-safe:` / `motion-reduce:` variants.
