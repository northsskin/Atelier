# Local & Friendly

> The van with the phone number on the side, made handsome: warm, practical, and built so people call.

## 1. Best for / avoid for
**Best for:** plumbers, electricians, roofers, builders, cleaners, gardeners, locksmiths, removals, salons and barbers, cafés, vets, dentists, opticians, driving schools, tutors, any business whose customers are within 20 miles.
**Avoid for:** luxury brands, avant-garde studios, national brands that need mystique.

## 2. Typography
**Pairing A (default):** Young Serif (display 400) + DM Sans (400, 500, 700). Google Fonts.
**Pairing B:** Bitter (display 700) + Open Sans (400, 600). Google Fonts. (Sturdy, very readable.)
**Pairing C:** Recursive (display, Casual axis ~0.5, 700) + Recursive (body, Linear, 400). Google Fonts.
**Paid alternative:** Cooper BT for a friendly retro serif; Gibson or Lota Grotesque for body.
**Scale:** ratio 1.333, readable sizes. Hero `clamp(2.25rem, 1.4rem + 3.8vw, 4.25rem)`/1.05; h2 `clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem)`/1.12; h3 1.25rem/1.3; body 1.0625rem → 1.125rem/1.6 (customers include older readers); phone numbers `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)` bold.
**Weights:** display 400 (Young Serif is already chunky); body 400, labels and prices 700.
**Case and tracking:** sentence case throughout; no tracked caps except tiny badges.
**Rules:** the phone number is typography, not an afterthought: big, tappable (`tel:` link), in the header and the hero; prices and areas covered in plain sight.

## 3. Color
**Palette A, Workwear (default):**
| Role | Hex |
|---|---|
| bg | `#F7F4EE` |
| surface | `#FFFFFF` |
| text | `#1D2733` |
| muted | `#4F5966` |
| line | `#DCD6CB` |
| accent | `#F26B1D` |
| accent-ink | `#1D2733` |
Safety orange with dark ink text (white on this orange fails contrast; dark text passes and looks like hi-vis).
**Palette B, Clean Blue (dentists, cleaners, opticians):** bg `#F3F7F8`, surface `#FFFFFF`, text `#13262F`, muted `#4A5D66`, line `#D3E0E4`, accent `#0F6E8C`, accent-ink `#FFFFFF`.
**Palette C, Corner Café:** bg `#F5F1E8`, surface `#FFFFFF`, text `#1F2A22`, muted `#555E55`, line `#DDD5C6`, accent `#B5452B`, accent-ink `#FFFFFF`.
**Accent rules:** one strong accent for the call/book buttons and the phone number; navy or dark ink for text; white cards on a warm ground for services. If the business has a van livery or sign, take colours from it.

## 4. Layout grammar
Practical and scannable: the first screen answers what, where, how much and how to contact. Two-column hero (text + photo of the actual person/van/shop), services as clear rows or cards with prices "from", reviews with names and towns, a map or area list. 12-column grid, max 1180px. Density medium; nothing hidden behind clicks.

## 5. Spacing
8px base. Sections `--section-s` to `--section-m` (people scroll quickly on phones). Rhythm: hero with phone + trust line (years, insured, reviews) → services with prices → how it works (3 steps) → reviews → areas covered → about the owner (photo) → contact (phone, WhatsApp, form, hours).

## 6. Shape and surface
Radius 10–12px for cards and buttons (friendly but not bubbly). Borders 1px `--color-line`. Shadows soft (`0 2px 0 rgba(29,39,51,.06), 0 8px 24px -12px rgba(29,39,51,.18)`). A sticky mobile call bar at the bottom.

## 7. Imagery and art direction
The real owner, team, van, shop and finished jobs; before/after pairs for trades and cleaners; bright daylight, straight-on, honest. Phone photos are fine if they're sharp and well-lit. Never stock "plumber with thumbs up". Without photos: big phone number, review stars with real quotes, a simple map illustration of the area.

## 8. Motion
Minimal and useful: buttons darken on hover; the sticky call bar slides up after the hero; accordions for FAQs open in 200ms. No scroll reveals that delay reading a phone number. Reduced motion: none.

## 9. Signature moves
1. Phone number as a big, tappable headline element.
2. Sticky "Call / WhatsApp" bar on mobile.
3. Prices shown up front ("Boiler service from £85").
4. Areas covered as a list of real town names.
5. The owner's photo and first name ("Ask for Dan").

## 10. Component notes
**Nav:** logo, 3–4 links, phone number as a button on the right. **Hero:** headline (service + place), subhead (proof), two buttons (call / get a quote), photo of the real person. **Buttons:** 12px radius, 52px tall on mobile, accent fill. **Cards:** white service cards with price and one line. **Forms:** short quote form (name, phone, postcode, job) with expected reply time. **Footer:** hours, address, areas, registration (Gas Safe, etc.), insurance, socials.

## 11. Copy voice
Plain, warm, specific. Say the town. Say the price. Say who'll turn up.
**Sample business:** Hale Plumbing & Heating, a two-person firm in Stockport.
**Sample headline:** Stockport plumber. Same-week boiler repairs.
**Sample subhead:** Gas Safe registered, fixed prices before we start, and you'll get Dan or Priya, not a call centre. Boiler service from £85.

## 12. What kills it
Vague headlines ("Quality service you can trust"); stock photos; hiding the phone number; a slick dark "premium" theme that feels expensive and far away; neon accents or glow, which make a local trade look like a gaming channel; carousels for reviews.

## 13. Real-world references
Good van livery and shop signage; independent local businesses with strong word-of-mouth; well-designed council and community noticeboards.

## 14. Mixing notes
Takes colour from Craft (cafés) or Wellness Soft (dentists, vets); takes structure from Swiss for a more modern trade. Clashes with Gallery Index, Architectural, Dark Cinematic, Chrome Futurism.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Young+Serif&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap */
:root {
  --font-display: "Young Serif", "Georgia", serif;
  --font-body: "DM Sans", system-ui, sans-serif;
  --weight-display: 400; --case-display: none; --tracking-display: -0.01em; --leading-display: 1.05;
  --step-0: clamp(1.0625rem, 1.04rem + 0.1vw, 1.125rem);
  --step-1: clamp(1.125rem, 1.07rem + 0.25vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);
  --step-3: clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem);
  --step-hero: clamp(2.25rem, 1.4rem + 3.8vw, 4.25rem);
  --color-bg: #F7F4EE; --color-surface: #FFFFFF; --color-text: #1D2733; --color-muted: #4F5966;
  --color-line: #DCD6CB; --color-accent: #F26B1D; --color-accent-ink: #1D2733;
  --radius: 12px; --radius-control: 10px; --border-width: 1px;
  --shadow: 0 2px 0 rgba(29, 39, 51, 0.06), 0 8px 24px -12px rgba(29, 39, 51, 0.18);
  --space-section: clamp(3rem, 2.2rem + 3.5vw, 6rem); --measure: 62ch;
  --ease: cubic-bezier(0.2, 0, 0, 1); --dur: 200ms; --dur-fast: 120ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; a `fixed inset-x-0 bottom-0 md:hidden` call bar with `pb-[env(safe-area-inset-bottom)]`.
