# Build

Goal: turn `BRIEF.md` + `DESIGN.md` into a working site that looks designed for this one business, and prove it by looking at it.

## 0. Read before writing code

1. `BRIEF.md` and `DESIGN.md` in the project root. If either is missing, run `workflows/intake.md` first (it may need zero questions).
2. The chosen style file(s) in `styles/`, all of it: especially *Signature moves*, *Component notes* and *What kills it*.
3. `references/house-standards.md` → the checklist at the end.
4. The headings of `references/ai-tells.md`, so you recognise a default as you're about to write it.
5. Only when you reach that part: `typography.md`, `color.md`, `layout-and-grid.md`, `motion.md`, `components.md`, `responsive.md`, `accessibility.md`, `copywriting.md`.

## 1. Set up the foundation

- **Stack:** as recorded in BRIEF.md (plain HTML/CSS/JS, Astro, or Next.js + Tailwind). In an existing project, use what's there.
- **Tokens first.** Put every value from DESIGN.md into CSS custom properties on `:root` before writing a component (plain CSS: `styles/tokens.css`; Tailwind v4: tokens in `:root` plus `@import` of the bridge from `templates/tailwind-theme.css`, so utilities like `bg-bg`, `text-muted`, `font-display`, `text-hero`, `rounded-card` and `ease-brand` exist). After this, no raw hex, font name or magic number appears in components.
- **Fonts:** never assume they're installed. Plain HTML/Astro: the Google Fonts `<link>` from DESIGN.md with `preconnect` and `display=swap`, or self-host with Fontsource. Next.js: `next/font/google`. Give each family a fallback stack with similar metrics, and preload only the display face used above the fold.
- **Base layer:** a small reset, `body` colour/background/font from tokens, `text-wrap: balance` on headings and `pretty` on paragraphs, `:focus-visible` styles in the accent, `@media (prefers-reduced-motion: reduce)` block, `img { max-width: 100%; height: auto; }`.

## 2. Plan the page before building it

Write the plan as a short list in your reply (or a comment at the top of the page file). For each section: **purpose** (what the visitor learns or does), **content** (real or draft), **layout** (which grid move), and **which signature move it carries**. Rules:
- Pick **one memorable moment** for the page (the hero type, a scroll scene, an image treatment) and spend effort there. Everything else supports it.
- Use 3–5 of the style's signature moves across the page, not all of them in the hero.
- Vary section rhythm: at least three different section paddings or treatments; no two neighbouring sections with the same layout.
- Order sections for this business's visitor, not the SaaS template (hero → logos → 3 features → testimonials → pricing → FAQ → CTA). A plumber needs phone, prices, area, reviews; a photographer needs work first; a restaurant needs menu, hours, booking.

## 3. Build the hero, then look

Build the nav and hero only. Then:

```bash
node <skill>/scripts/screenshot.mjs <url-or-index.html> --fold-only
```

Open the three `-fold.png` files (390, 768, 1440) and look at them properly. Ask: does it look like the chosen style, or like a template with the style's colours? Is the type as large and as confident as the style file says? Is the first screen useful at 390px (what, where, the action visible)? Fix before going on. The hero sets the bar for everything after it.

(`<skill>` is this skill's folder: `.claude/skills/atelier` in a project, `~/.claude/skills/atelier` globally, or the plugin's install path. Run scripts from the project root so output lands in `./.atelier/`.)

## 4. Build the rest, section by section

For each section, in plan order:
- Write real, specific copy at real length (see `copywriting.md`): names, prices, places, times. If content is missing, write realistic draft copy and keep a list of drafts for BRIEF.md. No lorem ipsum, no "Feature one", no invented testimonials, logos or statistics; use the honest alternatives in `ai-tells.md` → Logo strips and fake proof.
- Images: use the user's real images where they exist. Otherwise designed placeholders in the style's treatment, each with a caption describing the intended shot ("Photo: Dan fitting a boiler in a Stockport kitchen, daylight"), with fixed `width`/`height` or `aspect-ratio` so nothing shifts later.
- Components follow the style's component notes and `components.md`: real `<button>` and `<a>` elements, labels on every field, visible focus, 44px targets on touch.
- Motion follows the style's motion section and `motion.md`: CSS first, few things move, every animation has a reduced-motion path, and content is never hidden unless JS has run (`.js` class gate).

After every two or three sections, re-run the screenshot script (full pages) and look. Catch drift early: a section that slid back to centred-everything or default cards is easy to fix now.

## 5. Check before calling it done

1. `node <skill>/scripts/slop-check.mjs <src-or-dist-folder>`: fix every **high** finding; fix or justify each **medium**.
2. `node <skill>/scripts/screenshot.mjs <url> --slices` at the default widths. **Open and look at every screenshot**, not only the first. Look for: horizontal overflow, cramped mobile type, broken images, sections still invisible (a reveal that never fired), awkward line breaks in headlines, tap targets under 44px, things that only work at 1440.
3. Read the script's facts: overflow culprits, CLS (should be under 0.05; aim for 0), console errors, failed requests, small tap targets. Fix what's real.
4. Keyboard pass: tab through the page; focus is always visible and in a sensible order; the menu opens and closes with keys; skip link works.
5. Run `workflows/critique.md` on the result. Anything scoring under 4 gets fixed now, then re-screenshot.
6. Meta: `<title>`, description, OG image and tags, favicon, `lang`, theme-color; a 404 page if multi-page.

## 6. Report

Tell the user, briefly: what you built (pages and sections), the direction in one line, what's still draft content (list), the slop-check score, the screenshots folder, the critique scores, and the one or two things you'd improve next. Point to `BRIEF.md` for open questions (real photos, testimonials, prices to confirm).
