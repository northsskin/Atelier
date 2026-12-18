# Layout and grid

Layout is where generated pages are easiest to spot: everything centred, everything in equal cards, every section the same shape. Read this for `build`, `remix`, and when a critique scores layout below 4.

## Contents
1. Planning the page
2. The grid
3. Section compositions (a library to pick from)
4. Tension: breaking the grid on purpose
5. Density
6. Alignment habits
7. Code

---

## 1. Planning the page

Plan from the visitor's questions, in the order *this* visitor asks them:

| Business type | Questions, in order |
|---|---|
| Local service / trade | Do you cover my area? Can you come soon? What does it cost? Can I trust you? How do I call? |
| Restaurant / café | What's it like? What's on the menu? When are you open? Where? Can I book? |
| Professional service | Do you handle my problem? Who are you? How does it work? What does it cost? How do I start? |
| Creative studio / portfolio | Show me the work. What kind of work? Who's behind it? How do I get in touch? |
| Product / startup | What is it? Who is it for? How does it work? Proof? Price? Sign up. |
| Luxury / hospitality | Make me feel it. Show me the place or object. Details. Reserve or enquire. |
| Retail | What do you sell? Show me the best things. Price. Where/how to buy. |

Each answer becomes a section. Then give each section a composition (§3) so neighbours differ. Write the plan as a list before writing code: `1. Hero — split, photo right, phone number large. 2. Areas served — full-width map strip, dense…`.

## 2. The grid

- **Columns:** 12 on desktop (divides into 2, 3, 4, 6), 6 or 8 on tablet, 4 on phone. Styles may override (Swiss often 6 or 9, Editorial Mono a single text column plus margin).
- **Max width:** content 1120–1320px; reading text 60–70ch; full-bleed allowed for imagery and bands. Wide screens (1600+) should not just stretch: cap the content and let the ground breathe, or scale type up with `clamp()`.
- **Gutters:** column gap 16–32px; outer margin `clamp(16px, 4vw, 64px)`.
- **Baseline:** align spacing to a 4px or 8px unit so vertical rhythm holds (`spacing-and-rhythm.md`).

A named-line grid makes "full-bleed but aligned" sections easy:

```css
.page {
  --gutter: clamp(1rem, 4vw, 4rem);
  --content: min(76rem, 100% - 2 * var(--gutter));
  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--gutter), 1fr)
    [content-start] var(--content) [content-end]
    minmax(var(--gutter), 1fr) [full-end];
}
.page > * { grid-column: content; }
.page > .bleed { grid-column: full; }
```

## 3. Section compositions

Pick per section; never use the same one twice in a row.

| Composition | Use for | Notes |
|---|---|---|
| **Split 7/5 or 8/4** | hero, about, contact | text one side, image or form the other; swap sides down the page |
| **Full-bleed image + overlaid text** | hero, statement | overlay for contrast; text anchored bottom-left reads more designed than centred |
| **Statement** | positioning line, manifesto | one large sentence, lots of space, no image; often the page's bold idea |
| **Index / list** | services, projects, menu, team | rows with a number, title, meta and a hover preview; denser than cards and more scannable |
| **Asymmetric grid (bento done carefully)** | services, features, gallery | one large cell plus smaller ones; vary aspect ratios; no icons-on-top |
| **Alternating rows** | process, how it works | image and text swap sides; keep to 3–4 rows |
| **Horizontal scroller** | gallery, menu categories, products | with visible overflow hint and keyboard/scroll-snap support |
| **Data band** | proof, numbers, hours | a narrow strip of real figures set large with tabular figures |
| **Pinned / sticky scene** | process, signature moment | `position: sticky` frame with stages; one per page at most |
| **Masonry / collage** | portfolios, zines | intentional overlaps and rotations in Zine; aligned tops in Gallery |
| **Form-first** | contact, booking | the form is the composition; field groups, not one long column |
| **Two-column text** | long reads, terms, menus | for Editorial, Heritage and Corporate |

## 4. Tension

At least once per page, break the grid on purpose. Options:
- An image that bleeds off one edge while the text stays in the grid.
- A proof card or detail overlapping the boundary between two sections (negative margin, `z-index`).
- A headline that spans more columns than the body below it, or crosses the gutter line.
- A giant numeral, letter or word behind content (Big Type, Sport).
- An offset: a column that starts lower than its neighbour (`margin-top: 20vh` on one column).
- A pull quote hung in the margin.

Make the break deliberate: align it to *something* (a column line, the baseline of a heading) so it reads as composed, not broken.

## 5. Density

Decide density per style and per section. Dense: Swiss, Tech Precision, Gallery Index, Local & Friendly service lists, Maximalist. Airy: Quiet Minimal, Architectural, Editorial Luxe, Wellness. Most good pages alternate a dense section with an airy one. A page that is uniformly medium density is a page nobody designed.

## 6. Alignment habits

- **Flush left by default.** Centre short statements and single CTAs only.
- **One strong left edge** that headings, body and buttons share.
- **Hang** bullets and quote marks outside the text edge so the text column stays clean.
- **Align across sections:** the left edge of the hero text should line up with section headings below it.
- **Optical alignment:** large type and round letters need a small negative indent (`margin-left: -0.05em` on a 120px headline) to look aligned with body text.
- **Images:** align to column lines or bleed fully; avoid images that stop at arbitrary widths.

## 7. Code

**Split hero, plain CSS**
```css
.hero { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--space-m); align-items: end; min-height: min(92svh, 960px); }
.hero__copy { grid-column: 1 / span 7; padding-block: var(--space-xl); }
.hero__media { grid-column: 8 / -1; align-self: stretch; margin-right: calc(-1 * var(--gutter)); } /* bleeds right */
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; min-height: auto; }
  .hero__copy, .hero__media { grid-column: 1; margin-right: 0; }
}
```

**Index list (services, projects)**
```html
<ol class="index">
  <li><a href="/work/river-house"><span class="n">01</span><span class="t">River House</span><span class="m">Residential · 2025</span></a></li>
</ol>
```
```css
.index a { display: grid; grid-template-columns: 4ch 1fr auto; gap: var(--space-s); padding-block: 1.1rem; border-top: 1px solid var(--color-line); text-decoration: none; }
.index .t { font: var(--step-3)/1 var(--font-display); }
.index a:hover .t { color: var(--color-accent); }
```

**Tailwind v4 bento with one dominant cell**
```html
<div class="grid gap-px bg-line md:grid-cols-6">
  <article class="bg-bg p-8 md:col-span-4 md:row-span-2">…</article>
  <article class="bg-bg p-8 md:col-span-2">…</article>
  <article class="bg-bg p-8 md:col-span-2">…</article>
</div>
```
