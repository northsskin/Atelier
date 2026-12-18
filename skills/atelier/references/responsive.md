# Responsive

Design for 390px first; it's where most visitors are. Then make sure 768, 1024 and 1440 each look composed, not stretched. Read this for `responsive` and before calling any build done.

## 1. Widths to check

| Width | Represents | Watch for |
|---|---|---|
| 390 | modern phone | headline size, tap targets, hero height, horizontal overflow, nav |
| 768 | small tablet, large phone landscape | awkward two-column squeeze, orphaned grid items |
| 1024 | tablet landscape, small laptop | nav wrapping, cramped splits |
| 1440 | desktop | line lengths, empty space, max-width behaviour |
| 1920+ | wide desktop | content stuck top-left, stretched images |

`node <skill>/scripts/screenshot.mjs <target> --widths 390,768,1024,1440 --slices`

## 2. Fluid first, breakpoints second

- Type and space use `clamp()` (tokens), so most scaling needs no breakpoints.
- Layout changes at content breakpoints (when the design breaks), not device names. Typical: one switch around 720–900px (stack splits), one around 1100–1200px (full grid).
- Container queries for components that live in different-width slots (cards, pricing tiers): `container-type: inline-size` on the parent, `@container (min-width: 32rem)` on the child.
- `min()`/`max()` for widths: `width: min(100%, 68rem)`.

## 3. Phones

- Hero: the headline is still the boldest thing; 40–56px for loud styles, 32–40px for quiet ones. Lead text 17–18px. Primary action visible without scrolling.
- Don't force `100vh` heroes; use `min-height: 80svh` at most, and `svh` rather than `vh` (mobile browser bars).
- Tap targets 44×44px (24px absolute minimum for inline links, with spacing).
- No horizontal scroll unless it's an intentional scroller with snap and a visible hint.
- Hide nothing important: if a desktop section has a table, give phones a stacked version, not `display: none`.
- Sticky call/book bar at the bottom for local businesses, with safe-area padding (`env(safe-area-inset-bottom)`).
- Inputs 16px+ to avoid iOS zoom.

## 4. Images across widths

- Re-crop, don't just shrink: `object-position` per image, or `<picture>` with art-directed sources for heroes.
- `sizes` attributes that match the layout (`sizes="(min-width: 900px) 50vw, 100vw"`).
- Full-bleed images on phones usually go edge to edge (no gutters) for impact.

## 5. Common breakages

- Long words and URLs overflowing: `overflow-wrap: anywhere` on user content.
- One orphan card alone on its row at 768: use `auto-fit` with sensible minimums, or let the orphan span.
- Nav items wrapping to two lines at 1024.
- Fixed headers covering anchor targets: `scroll-padding-top` on `html`.
- Text over images losing contrast when the crop changes.
- Hover-only interactions: give a tap equivalent; put hover-only flourishes inside `@media (hover: hover)`.

## 6. Done means

Screenshots at 390, 768 and 1440 (plus 1024 for nav-heavy sites) reviewed by eye; `overflowX` 0 at every width in the screenshot report; no text under 12px; tap targets flagged by the script checked.
