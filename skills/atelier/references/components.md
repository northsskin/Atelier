# Components

How the common parts of a website look when someone designed them. The style file decides the specifics; this file gives the patterns, the failure modes and the states every component needs.

## Contents
Nav · Hero · Buttons · Cards · Feature/service presentation · Testimonials and proof · Pricing · FAQ · Forms · Footer · 404 · States checklist

---

## Nav
**Generic:** logo left, five links centred, "Get started" pill right, white bar with a shadow.
**Designed options:**
- Links that are the visitor's tasks, not the site map ("Menu · Book · Find us").
- For local businesses, the phone number *is* the nav CTA, set in the display face.
- A text-only nav in the style's label treatment (tracked caps, numbered "01 Work").
- Transparent over the hero, turning solid on scroll with a hairline (Aurelle), not a heavy shadow.
- On phones, keep the primary action visible next to the menu button; the menu itself can be a full-screen sheet in the style (big type list), not a dropdown.
**Must have:** skip link before it, `aria-current="page"`, visible focus, 44px tap targets on phones, menu button with `aria-expanded` and `aria-controls`.

## Hero
**Generic:** centred pill badge, headline, subhead, two buttons, a floating product mock or blob.
**Designed options** (choose by style and business):
- **Split** with a photograph that bleeds to the edge.
- **Full-bleed image or video** with text anchored bottom-left on an overlay.
- **Type-only** at poster scale (Big Type, Swiss).
- **Proof-first:** the product working (Aurelle's dashboard card), a live booking widget, today's menu, the phone number and service area.
- **Index-first** (portfolios): a list of projects with hover previews is the hero.
**Rules:** one primary action; the headline is the largest thing on the page; the business's name and what it does must be clear within the first screen at 390px; the hero should not be taller than needed (don't force 100vh on a phone if the content fits in 70%).

## Buttons
- One primary style (filled accent or ink), one secondary (outline or text link with arrow), maybe a tertiary text link. That's all.
- Height 44–52px; horizontal padding 1.25–1.75× height; label in the body face at 500–600, or tracked caps in styles that call for it.
- Shape from the style (square, 4px, pill), consistent everywhere.
- States: hover (colour shift or fill swap, not scale), active (1px nudge or darker), focus-visible (ring with offset), disabled (lower contrast plus `aria-disabled` and a reason nearby), loading (keep width, show progress).

## Cards
Use cards only when content is a set of comparable, clickable things. Otherwise put content on the page.
- Whole card clickable via one link with `::after { content:""; position:absolute; inset:0 }`, not nested links.
- Image first, fixed aspect ratio; title; one line of meta; no paragraph walls.
- Hover belongs to the style: image zoom 1.03 inside a fixed frame, outline colour change, title underline.
- Vary sizes in a set (one featured) rather than a uniform grid.

## Features / services
**Generic:** three or six cards, icon on top, title, two-line description.
**Designed options:**
- **Index list:** numbered rows with title, one-line description, price or duration, arrow (dense, scannable, very un-AI).
- **Alternating rows** with real photos or UI crops.
- **One big, two small** asymmetric grid.
- **Tabs or a sticky side list** for long service menus (trades, clinics).
- **A table** for services with prices and durations (salons, clinics): honest and useful.

## Testimonials and proof
**Generic:** three cards with stars, a quote, "Sarah J." and a stock headshot.
**Designed options:**
- One large pull quote in the display face, with the full name, role and town, and a photo only if real.
- Review excerpts with the source named (Google, Tripadvisor) and a link.
- Proof the business controls: years trading, licence/registration numbers, guarantees, response time, named suppliers, press with the outlet's name.
- No proof yet? Say so plainly or leave the section out; never invent it (`ai-tells.md` → fake proof).

## Pricing
- Prices are content: set them large in the display face with tabular figures; say what's included in plain words.
- Two or three tiers at most; mark one as recommended with words, not a glowing border.
- For services with variable prices, show "from" prices and a worked example ("A typical bathroom refit: $8,000–12,000").
- Put the fine print (minimum terms, VAT, call-out fee) right under the prices, not in a footnote.

## FAQ
Only if the questions are real (from the client, reviews, or sales calls). Use `<details>/<summary>` with a styled marker; the first one may start open. Keep answers short and specific. Consider placing individual FAQs next to the section they relate to instead of one block at the end.

## Forms
- Visible labels above fields; help text below; no placeholder-as-label.
- Fields 44–52px tall, 16px+ font (prevents iOS zoom), clear borders at 3:1.
- Only the fields you need. Group long forms into steps (Lynkwell's three-step enquiry).
- Inline validation on blur, with text errors, `aria-invalid` and `aria-describedby`.
- Success message in the brand voice, with what happens next and when.
- Spam: honeypot field and server-side checks before any CAPTCHA.
- Right input types and autocomplete (`type="tel" autocomplete="tel"`, `inputmode="numeric"`).

## Footer
**Generic:** four columns of links, social icons, "© 2026 Company. All rights reserved."
**Designed:** the useful facts (address with map link, hours, phone, email), one line of personality (who runs it, since when, a sign-off in the voice), legal links small. Can be the moment for the style's big gesture: an oversized wordmark, a colour band, a closing statement.

## 404
In the voice, with a way home and the two most useful links. "This page has moved, or never existed. The menu is here, and the phone number is 0117 496 0000."

## States checklist
Every interactive component: default, hover, focus-visible, active/pressed, disabled, loading, error, success, empty. Every list: empty, one item, many items, very long item names. Check them before `polish` is done.
