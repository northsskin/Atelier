# House standards

The quality bar, learned from two shipped sites: **Aurelle Media** (AI marketing for med spas) and **Lynkwell Digital** (a web design studio). They look nothing alike, and that is the point: the standard is a way of working, not a house look. Both were studied from their source code and from full-page screenshots at 390, 768 and 1440px (December 2026).

Read this file before `init`, `build`, `critique` and `deslop`. When the user asks to "match one of our past sites", the per-site entries below are the base system.

## Contents
1. What both sites do (the bar)
2. Aurelle Media: entry and tokens
3. Lynkwell Digital: entry and tokens
4. Where each site is weakest (don't copy these parts)
5. The neon line: what our sites never do
6. Checklist

---

## 1. What both sites do

These are the habits that make both sites read as designed by people. Treat each as a default you need a reason to break.

**A warm, tinted, light ground, never pure white or black.** Aurelle sits on `#F4F5F2` (grey with a breath of green) with green-black ink `#141A17`. Lynkwell sits on bone `#F2EFE8` with charcoal `#1A1A1A`. Every neutral is pulled toward the brand's hue. Pure `#FFF` appears only as a raised "paper" surface on top of the tinted ground, which is what makes cards feel lifted without heavy shadows.

**One accent with one job.** Aurelle uses deep sage `#1E4A34` for its mark, chips and checkmarks, and black for buttons. Lynkwell's cobalt `#2B4BFF` is reserved for the primary button, links, numbers and the full stop at the end of headlines; its token file says "no other colours are used anywhere". Neither site has a second accent, and neither puts the accent on large surfaces.

**Display type with a stated personality, committed to at scale.** Aurelle sets Source Serif 4 at weight 300, sentence case, tight tracking (−0.025em), with the key phrase of each headline in the italic cut. Lynkwell sets Archivo at 800, all caps, leading 0.95, tracking tightening as size grows (−0.03em to −0.04em). Hero sizes: `clamp(44px, 6.2vw, 92px)` and `clamp(2.75rem, 7.5vw, 6.25rem)`. Body text in both is 17px with 1.6–1.7 leading in a plain sans (Hanken Grotesk, Inter). Big display, quiet body: the contrast does the work.

**A repeated typographic device.** Aurelle: the italic phrase ("Ads that fill your *consultation calendar.*"). Lynkwell: the accent-coloured full stop ("Results are**.**") and numbered labels (01, 02, 03; "01 / 04"). One small device, used everywhere, is what makes a page feel authored.

**Honest proof.** Aurelle had no clients yet, so its sample dashboard and monthly report carry dashed "Example. Not a client result." tags, the copy says "We're a new agency, so we won't show you results we don't have", and a dashed placeholder reads "Our first clinics' results will go here, published with their permission." Lynkwell's "stats" are commitments it controls (`< 1.5s` target LCP, `100%` keyboard navigable, `Day 1` SEO and analytics live), not invented customer counts. Neither site has a logo wall or a testimonial it can't back. This honesty is a design feature: it reads as confident.

**Show the product working, not icons describing it.** Aurelle's hero has a live-looking dashboard card that overlaps the photo and the next section; its "how it works" rows put a lead notification, a text bubble and a booking card on top of the photographs; a whole section is an interactive simulation ("Simulation. No messages are sent."). Lynkwell shows its own site on a phone, and a pinned process scene with a 3D object that changes per stage. Neither uses a row of generic icons to explain the offer.

**Specific, plain copy.** Headlines are claims a competitor could not paste onto their site unchanged: "Reply too slowly and *they book with another clinic.*" / "Beautiful isn't the point. Results are." Numbers are specific (60 seconds, 375px, six to ten weeks, `$1,500` setup). Sentences are short and concrete ("Someone fills in your form between meetings, then fills in two more."). No "elevate", no "seamless", no three-adjective subheads. All copy lives in one content file (`site.ts`, `content.ts`) so it can be edited without touching layout.

**Section rhythm with real contrast.** Aurelle alternates: full-bleed photo hero → inset rounded photo panel (dark) → airy alternating image/text rows → an asymmetric services grid (one tall photo card spanning two rows) → photo panel with interactive demo → photo panel with report card → light pricing with one inverted tier → plain FAQ → photo panel with form → one-line footer. Lynkwell alternates bone and a darker "surface" band, switches between split layouts, a full-width hairline grid, a centred statement, and a 380vh pinned scene. No two neighbouring sections share a composition.

**Structure you can see.** Lynkwell draws its grid with 1px hairlines (`gap-px` over a rule-coloured background) and square corners; cards gain a cobalt outline on hover instead of lifting. Aurelle uses inset 1px hairlines (`inset 0 0 0 1px` at 12% ink) and soft, long, low-opacity shadows (`0 30px 70px -28px`) only on things that float over photos.

**Accessibility as part of the design.** Both have a skip link, a styled `:focus-visible` ring (2px, offset 3px, in ink or accent), a custom `::selection` colour in the palette, visually-hidden labels, and comments that record contrast decisions (Lynkwell: "Stone on bone is only 1.84:1, which fails WCAG AA for text, so muted copy uses #5B5A58: 6.02:1"). Form fields have visible labels, 46px+ height, and an error state with both colour and a ring.

**Motion that never hides content.** One easing per site (Aurelle `cubic-bezier(0.16, 1, 0.3, 1)`, Lynkwell `cubic-bezier(0.22, 0.61, 0.36, 1)`). The hero animates on load with a short stagger (60–600ms); sections below fade up 18–28px once, as they enter. Reveals are gated so that with no JavaScript, or with reduced motion, everything is simply visible (Lynkwell adds a `js` class server-side and a `<noscript>` override). Heavy motion (GSAP, Lenis, three.js) is loaded lazily, on desktop only, with static stills as the fallback.

**Performance treated as craft.** Fonts self-hosted through the framework; Aurelle subset its serif to the display optical size and two weights (about 65 KB instead of 250 KB). Video has a still poster and 480/720 variants. Measured CLS on both live sites: 0.

**Considered details.** Custom selection colour, a branded scrollbar colour (Aurelle), `scroll-padding-top` so anchors clear the fixed nav, `text-wrap: balance` on headings and `pretty` on paragraphs, tabular numbers in data, proper curly quotes and apostrophes, a marquee with a pause button (Lynkwell), "Tap any underlined word for a quick explanation" glossary terms (Lynkwell), a honeypot field instead of a CAPTCHA (Aurelle).

---

## 2. Aurelle Media

**Live:** https://aurelle-media.vercel.app (the aurellemedia.com domain did not resolve in December 2026). Re-shoot it with `node <skill>/scripts/screenshot.mjs https://aurelle-media.vercel.app --slices --extract`.

**One line:** calm, expensive and trustworthy, like a high-end aesthetics brand rather than a loud marketing agency. Closest library styles: **Wellness Soft** (palette, photography, pacing) with **Editorial Luxe** typography.

**Type.** Display: Source Serif 4, weight 300 (wordmark at 330), optical size fixed at the display cut, italic for the emphasised phrase. Body/UI: Hanken Grotesk 400/500/600. Scale: hero `clamp(44px, 6.2vw, 92px)/1.02`, section `clamp(36px, 4.2vw, 62px)/1.06`, row heading `clamp(30px, 3vw, 46px)/1.1`, lead `clamp(17px, 1.4vw, 19px)`, body 17px/1.6, small labels 12.5–14.5px at 500–600. Data numbers in the light serif with lining figures.

**Colour (roles).** ground `#F4F5F2` · paper `#FFFFFF` · ink `#141A17` · ink-2 `#4A544F` · ink-3 `#66706B` · line `rgba(20,26,23,.12)` · sage (tint) `#E4EEE7` · sage-ink (accent) `#1E4A34` · selection `#D3E2D8` · dark panel fallback `#26302B` · photo overlay `rgba(12,18,15,.42)`. Rules: no bright yellow, no glow gradients.

**Layout.** Content max 1240px, panels max 1320px, gutter `clamp(16px, 4vw, 48px)`, section padding `clamp(80px, 11vw, 150px)`. Centred section titles with the italic phrase; alternating 1:1 image/text rows (square photos, gap up to 96px); services as a 1.25fr/1fr grid with a tall photo feature card; three pricing tiers with the middle one inverted to ink; FAQ as plain `<details>` rows between hairlines.

**Shape and depth.** Radius 26px (20px on phones), panels 30px, floating cards 16px, controls 10px. Shadow `0 30px 70px -28px rgba(20,26,23,.38), 0 2px 8px rgba(20,26,23,.06)` only on cards that float over photos; elsewhere an inset hairline.

**Imagery.** Calm nature and still-life photography: mist over water, ripples, eucalyptus, stacked stones, light through linen curtains, serum droplets. One grade across all of it: cool, slightly desaturated, green-grey shadows. Photos sit inside large rounded panels with a dark overlay (42–50%) and white serif type, or as square crops with a UI card floating on top. Two short looping videos (water, forest) crossfade in over their still frames.

**Motion.** Ease `cubic-bezier(0.16, 1, 0.3, 1)`; hero items fade up 28px over 1000ms with delays 60/150/300/430/600ms; the hero photo settles from scale 1.05; dashboard rows tick in 280ms apart; sections reveal by fading up 22px over 800ms with 110ms stagger. All behind `prefers-reduced-motion: no-preference`.

**Voice.** Second person, plain, warm, short sentences. "Nothing runs until you approve it." Headlines in sentence case with a full stop.

```css
:root {
  --font-display: "Source Serif 4", Georgia, serif;   /* weight 300, italic for emphasis */
  --font-body: "Hanken Grotesk", system-ui, sans-serif;
  --color-bg: #F4F5F2; --color-surface: #FFFFFF; --color-text: #141A17;
  --color-muted: #4A544F; --color-line: rgba(20, 26, 23, .12);
  --color-accent: #1E4A34; --color-accent-tint: #E4EEE7; --color-accent-ink: #FFFFFF;
  --radius: 26px; --radius-control: 10px;
  --shadow-float: 0 30px 70px -28px rgba(20, 26, 23, .38), 0 2px 8px rgba(20, 26, 23, .06);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --step-hero: clamp(2.75rem, 6.2vw, 5.75rem);
  --space-section: clamp(5rem, 11vw, 9.375rem);
}
```

---

## 3. Lynkwell Digital

**Live:** https://www.lynkwelldigital.com. Re-shoot it with `node <skill>/scripts/screenshot.mjs https://www.lynkwelldigital.com --slices --extract`.

**One line:** confident and exact; a studio that "sweats the numbers". Closest library styles: **Swiss / International** grid and restraint with **Big Type** headlines, plus restrained 3D.

**Type.** Display: Archivo 600–800, uppercase, line-height 0.95, tracking −0.03em (−0.04em at the largest size). Body: Inter 400–600, 17px/1.7. Eyebrows: 12px, 600, uppercase, tracking 0.16em, muted, preceded by a 32px hairline. Buttons: 14px, 600, uppercase, tracking 0.08em. Scale: display-1 `clamp(2.75rem, 7.5vw, 6.25rem)`, display-2 `clamp(2.25rem, 5.5vw, 4.25rem)`, display-3 `clamp(1.5rem, 2.6vw, 2.125rem)`, lede `clamp(1.0625rem, 1.5vw, 1.25rem)`.

**Colour (roles).** bone (bg) `#F2EFE8` · surface (bands, cards) `#E4DFD4` · charcoal (text) `#1A1A1A` · muted text `#5B5A58` · stone (borders only) `#B8B2A7` · rule `#DDD7CB` · cobalt (accent) `#2B4BFF`. Bone on cobalt is 5.15:1; cobalt on charcoal fails, so the button on dark surfaces turns bone.

**Layout.** Max 78rem, gutters 1.5rem → 2.5rem, 12-column hero split 7/5, section padding 7rem / 10rem. Hairline grids with square corners; numbered service cells; split headings (heading left, body right) in About and Contact; a 380vh section whose inner frame is `position: sticky` (not a GSAP pin) so there's no layout jump when scripts load.

**Shape and depth.** Radius 0–2px. No shadows. Borders 1px in rule or stone. Hover on cards is an outline colour change, not a lift.

**Imagery.** No photography. Custom Blender objects (chain links, wire frames, a funnel, a shield) in the site's own palette: matte bone, stone and charcoal with a single cobalt element. They are small, quiet and decorative, never the headline. Still PNG previews stand in on phones, under reduced motion, and on weak hardware.

**Motion.** GSAP and Lenis loaded on idle, never above the fold; scroll reveals fade up 18px over 700ms; the process scene swaps stages with 450ms opacity/translate; marquee has a pause control and disappears when nothing moves. A global reduced-motion rule flattens everything.

**Voice.** Blunt, short, a little contrarian. "Most sites are a brochure nobody asked for." Promises stated as specifics: "Designed at 375px first."

```css
:root {
  --font-display: "Archivo", system-ui, sans-serif;   /* 800, uppercase, 0.95 leading */
  --font-body: "Inter", system-ui, sans-serif;
  --color-bg: #F2EFE8; --color-surface: #E4DFD4; --color-text: #1A1A1A;
  --color-muted: #5B5A58; --color-line: #DDD7CB; --color-border: #B8B2A7;
  --color-accent: #2B4BFF; --color-accent-ink: #F2EFE8;
  --radius: 0px; --radius-control: 0px;
  --ease: cubic-bezier(0.22, 0.61, 0.36, 1);
  --step-hero: clamp(2.75rem, 7.5vw, 6.25rem);
  --space-section: 7rem;
}
```

---

## 4. Where each site is weakest (don't copy these parts)

Being honest about the weak spots is what keeps "match our past site" from copying mistakes.

- **Aurelle's hero composition** is the most template-like part of either site: a pill tag, a centred headline, a centred subhead and two side-by-side buttons. The photograph and the overlapping dashboard card rescue it. When matching Aurelle, keep the photo, the light serif and the overlapping proof card, but try a left-aligned or split composition before reaching for the centred stack again.
- **Lynkwell's six-cell services grid** (number, icon, title, paragraph) is close to the generic "feature cards with icons" pattern. The hairline grid, numbering and custom 3D objects keep it on the right side. Don't reproduce it with stock line icons: without the custom objects it becomes the template.
- **Lynkwell's marquee strip** of capability phrases is a trend that ages fast. Use it only when there's a real reason (a ticker of real clients, live dates).
- **Small tap targets on phones:** the screenshot script flagged 14 on Lynkwell and 2 on Aurelle at 390px (inline glossary terms and footer links). Give inline links and terms at least 24px of hit area.
- **Repeated photo panels:** Aurelle uses the dark rounded photo panel four times. It works because each photo is different and each panel has a different job, but a fifth would tip into repetition.

## 5. The neon line

Neither site uses neon, glow, dark-mode-by-default, gradient text, purple-to-blue gradients, pixel fonts, scanlines or "terminal" styling, and that is the main reason they are the standard. When a brief says "bold", "modern", "techy" or "futuristic", the house answer is what Lynkwell did: very large, heavy, tightly-set type; a strict grid; one saturated accent on a warm light ground; and precise, physical-feeling objects instead of glowing ones. Full rules in `ai-tells.md` → Color → "Neon on green".

## 6. Checklist (run before calling any build done)

- [ ] Ground and neutrals tinted toward the brand hue; no pure `#000` on `#FFF`.
- [ ] One accent, with a written job; under ~10% of the visible surface.
- [ ] Display face chosen for this brand, set large and committed (or deliberately small and refined), with a body face that stays quiet.
- [ ] One repeated typographic device (italic phrase, accent punctuation, numbering, small caps label…).
- [ ] Every number and claim is real, or visibly labelled as an example.
- [ ] The product or service is shown working somewhere on the page, not described with icons.
- [ ] Neighbouring sections use different compositions and densities.
- [ ] Skip link, styled focus ring, custom selection colour, visible labels.
- [ ] Reveals never hide content without JS or under reduced motion; one easing curve.
- [ ] Fonts subset and self-hosted where the stack allows; images sized; CLS ≈ 0.
- [ ] Copy lives in one place and reads like a person who knows the business wrote it.
