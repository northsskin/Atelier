# AI tells

The patterns that make a site read as generated. Each entry says what it is, why it gives the game away, and what to do instead. A ban without an alternative just produces the next default, so the "instead" is the part that matters.

Severity matches `scripts/slop-check.mjs`: **high** fails a build, **medium** needs a reason to keep, **low** is a polish note. Rule IDs in `[brackets]` are the scanner's; two of them, `[no-tension]` and `[mixed-images]`, can only be judged from screenshots, so the scanner leaves them to you.

## Contents
- [Why these read as AI](#why-these-read-as-ai)
- [Typography](#typography)
- [Color](#color) (includes the top-priority **neon on green / arcade** tell)
- [Layout](#layout)
- [Components and details](#components-and-details)
- [Motion](#motion)
- [Copy](#copy)
- [Imagery](#imagery)
- [Code-level tells](#code-level-tells)
- [What humans do that AI doesn't](#what-humans-do-that-ai-doesnt)
- [Translating vague briefs](#translating-vague-briefs)

---

## Why these read as AI

A generated page is the average of a million pages. Every decision falls to the most common answer: the most common font, the most common layout order, the most common adjective. A human designer makes a few choices that are *unusual for this category but right for this client*, and then keeps every other choice consistent with them. So the test for any element is not "is this good?" but "would this be here if nobody had thought about this specific business?" If yes, it's a default, and defaults stacked together are what people recognise as AI.

---

## Typography

### One sans at three weights doing everything `[single-font]` medium
**What:** Inter, Roboto, Open Sans, Poppins, Montserrat or the system stack for headings, body, buttons and labels, with hierarchy made only from weight 400/600/700.
**Why it reads as AI:** it's the zero-decision choice. Headlines have no voice, so the page has none.
**Instead:** pick the display face for the brand's personality first (see `typography.md` → pairing by personality), then a body face that stays out of its way. Use the style file's pairing. If the brief truly calls for one family, choose one with character (a grotesk with distinctive shapes, a variable serif with an optical-size axis) and get hierarchy from size, case and tracking, not just weight.

### Timid type scale `[timid-scale]` medium
**What:** hero headline 48px, section headings 30–36px, everything else 16–20px. A ratio of about 1.2 all the way up.
**Why:** it's what you get when nobody decided how loud the page should be.
**Instead:** commit. Either go big (hero 80–140px on desktop, `clamp()` down to 40–56px on phones, section headings 48–72px) or go deliberately small and refined (hero 28–40px with lots of air, set in a beautiful text face, as in Quiet Minimal or Gallery Index). The middle is where generic lives.

### Gradient text `[gradient-text]` high
**What:** `background-clip: text` with a gradient on headlines or key words.
**Why:** it's the signature move of AI landing pages and template kits from 2021 on; it also hurts legibility and contrast checks can't measure it.
**Instead:** emphasise with the type itself: switch to the italic cut, a heavier weight, the accent colour as a flat fill, an underline drawn in the accent, or a single accent-coloured character (Lynkwell's full stop).

### Title Case Headlines That Run Long `[title-case]` low
**What:** every heading and button in Title Case, often 8–12 words long.
**Why:** it reads like a generated outline, not a voice.
**Instead:** sentence case for headings and buttons by default. Short headlines. Title Case only when a style calls for it (Heritage, some Corporate) and then only for short labels.

### Untended text `[no-text-wrap]` low
**What:** default line length (text running 120+ characters wide), default leading on large type (1.5 on a 90px headline), all-caps with no added tracking, widows on the last line, straight quotes.
**Why:** these are the details nobody touches unless they're looking.
**Instead:** body measure 55–75 characters (`max-width: 65ch`); display leading 0.9–1.1; all-caps tracking +0.06 to +0.16em at small sizes; `text-wrap: balance` on headings and `pretty` on paragraphs; curly quotes, real apostrophes, en dashes for ranges, `&nbsp;` between a number and its unit and inside short names. Use optical sizes where the font has them.

---

## Color

### ⚠ Neon on green / arcade `[neon-on-dark]` `[glow]` `[arcade-font]` `[crt-effects]` high
This is the top-priority tell, and the look our own sites are defined by avoiding.

**What:** neon green, lime, acid yellow-green, cyan or magenta on black or very dark green; glowing `text-shadow` and `box-shadow`; pixel or "gamer" display fonts (Press Start 2P, VT323, Orbitron, Audiowide, Silkscreen, Share Tech Mono, Major Mono Display, Russo One, Oxanium, Chakra Petch); scanlines, CRT curvature, glitch and RGB-split text, matrix rain, blinking block cursors, "terminal" prompts (`> _`) on sites that aren't developer tools.
**Why it reads as AI:** when a model is asked for "bold", "modern", "techy" or "futuristic", it reaches for the most-tagged image of *futuristic* in its training data, which is cyberpunk game UI. It looks like every other generated page, it fights legibility (neon on black vibrates), and it tells a plumber's or dentist's customers that they've landed on a crypto scam.
**Instead:** get energy from the things that actually carry it:
- **Scale and weight.** Very large, heavy, tightly tracked display type (Lynkwell: Archivo 800 caps at 100px).
- **Contrast.** Near-black ink on a warm light ground, or warm off-white type on a deep *tinted* dark (ink-blue, oxblood, forest), not black.
- **One disciplined saturated accent** used sparingly: cobalt, signal red, safety orange, ultramarine. If it must be green, use a deep or natural green (bottle, racing, sage, moss), never lime or neon.
- **Precision.** A visible grid, hairline rules, numbered sections, tabular figures, technical diagrams drawn in thin strokes.
- **Physical objects instead of glowing ones.** Matte 3D, real photography, machined metal, paper.
- **Motion with weight,** not flicker.

Exceptions need a real reason and the user's explicit request: an actual developer tool, a retro game studio, a synthwave band, a cyber-security firm *that asks for it*. Even then, use the palette as an accent on a designed system, never as the whole page, and never with glow on body text. Every style file's "What kills it" section names how that style drifts toward this look.

### Purple-to-blue gradients and glowing orbs `[purple-gradient]` `[gradient-blob]` high
**What:** indigo→violet, purple→pink or blue→purple linear gradients on heroes and buttons; blurred colour blobs or "aurora" orbs behind the headline; `#667eea → #764ba2`.
**Why:** the default "tech startup" look of the last five years; it carries no information about the brand.
**Instead:** flat colour fields from the palette, a real photograph, a texture native to the style (grain, paper, halftone), or a single bold shape. If a gradient is right (Wellness Soft, Chrome Futurism), make it tonal within one hue family and subtle enough that it reads as light, not as decoration.

### Pure black on pure white, untinted greys `[pure-bw]` `[default-grays]` medium
**What:** `#000` text on `#FFF`; Tailwind's stock `gray-*`/`slate-*` ramps for every neutral.
**Why:** untouched defaults; the page has no temperature.
**Instead:** tint the whole neutral ramp toward the brand hue (warm bone, cool fog, green-grey). Text around `#141414`–`#1F1F1F` or a tinted near-black; backgrounds off-white. Build the ramp in OKLCH with a small fixed chroma so it stays even (`color.md`).

### A rainbow of accents `[many-accents]` medium
**What:** blue buttons, green badges, orange highlights, purple icons, each section its own colour.
**Why:** colour chosen per element instead of per system.
**Instead:** one dominant colour (often a neutral), one sharp accent with a stated job, tinted neutrals for everything else. Semantic colours (error, success) exist only where state needs them. If the style is Maximalist Color or Playful Pop, the palette is still fixed in advance and assigned by role.

### Dark mode as the default "modern" `[dark-default]` medium
**What:** a near-black page with light text chosen because dark feels premium or techy, not because of the brand.
**Why:** it's the shortcut to "sleek", and it's what most generated SaaS pages do.
**Instead:** decide light or dark from the brand and the content. Dark is right for Dark Cinematic (film, night venues), some Tech Precision and Studio Agency work; even then use a tinted dark (`#0E1116` ink-blue, `#15110E` warm brown-black), not `#000`, and warm off-white text, not `#FFF`.

---

## Layout

### The SaaS template sequence `[template-sequence]` medium
**What:** centred hero (headline, subhead, two buttons) → grey logo strip → three feature cards with icons → testimonial grid → three pricing cards → FAQ accordion → full-width CTA banner → four-column footer.
**Why:** it's the most common landing page on the internet, so it's what a model reproduces when it isn't steered.
**Instead:** plan the page from the visitor's questions for *this* business (`workflows/build.md` → page plan): what is it, is it for me, can I trust it, what does it cost, how do I start. Then pick a composition per section from the style's layout grammar. A restaurant leads with the room and the menu; a plumber leads with the phone number and the area served; a photographer leads with one photograph. Keep the sections the business needs and drop the rest; there is no required FAQ.

### Everything centred, everything equal `[all-centered]` medium
**What:** every section centre-aligned; content in equal-width cards; every section the same height.
**Why:** symmetry is the safe default.
**Instead:** default to a strong left edge (flush-left text reads faster and looks designed). Centre only for short statements. Use unequal columns (7/5, 8/4, 2fr/1fr), one element that spans or bleeds, and let some sections be short and dense and others tall and empty.

### Boxes in boxes `[nested-cards]` medium
**What:** cards inside cards; every element in a rounded bordered box; sections that are themselves cards on a grey page.
**Why:** it's how component libraries demo themselves.
**Instead:** let most content sit directly on the page, divided by space, hairlines or a change of background. Reserve a raised surface for things that genuinely float (a booking widget, a price card that needs to stand out, a UI demo).

### No grid tension `[no-tension]` low
**What:** nothing overlaps, nothing bleeds off the edge, nothing breaks the column.
**Why:** tension takes a decision; avoiding it is the default.
**Instead:** at least once per page, break the grid on purpose: a photo bleeding to the viewport edge, a proof card overlapping two sections (Aurelle's dashboard), a giant numeral behind text, a headline that crosses the column line, a pull quote hung into the margin.

### Same padding on every section `[uniform-padding]` medium
**What:** `py-24` (or 96px) on every section.
**Why:** one spacing value copied down the page.
**Instead:** rhythm with contrast: a full-bleed section with zero padding, a tight band of 48px, an airy statement with 200px, then back. Define two or three section sizes in tokens (`--space-section-s/m/l`) and vary them (`spacing-and-rhythm.md`).

---

## Components and details

### The default card `[default-card]` `[uniform-radius]` medium
**What:** `rounded-2xl` + soft drop shadow + 1px light border, on every element; one default radius (8–16px) on 80% or more of everything rounded.
**Why:** it's the shadcn/Tailwind UI demo look.
**Instead:** decide shape once per style: square with hairlines (Swiss, Tech Precision), hard offset shadow (Neo-Brutalist), large soft radius with no border (Wellness), no container at all (Editorial). Then apply it consistently and sparingly.

### Icon above every feature `[icon-grid]` `[emoji-icons]` medium
**What:** emoji (🚀 ✨ 💡 ⚡) or generic Lucide/Heroicons line icons as the main visual language; a circled icon above every feature title.
**Why:** icons are the cheapest available "visual"; stock line icons are recognisable on sight.
**Instead:** show the thing itself: a photograph, a cropped screenshot, a real number set large, a diagram drawn for this business, a numbered label. If icons are needed for wayfinding (contact methods, file types), draw or choose a set that matches the style's stroke and corners, and keep them small and inline with text, not stacked above headings.

### Glass as decoration `[glass]` low
**What:** `backdrop-blur` frosted panels everywhere, especially over gradient blobs.
**Why:** a trend applied without a layer underneath that needs blurring.
**Instead:** use blur only where content scrolls under something (a sticky nav over photography), and give it a near-opaque tint so text contrast holds.

### Logo strips and fake proof `[fake-proof]` high
**What:** "Trusted by" with grey placeholder logos; "10,000+ happy customers", "99.9% uptime", "4.9★ from 2,000 reviews"; testimonials from "Sarah J., Marketing Director" with a stock headshot.
**Why:** invented evidence is the most obvious tell, and on a real site it's a liability.
**Instead:** use real proof the user supplies; if there's none yet, follow Aurelle: show the *shape* of the proof labelled "Example", or reserve the space honestly ("Our first clients' results will go here"), or use proof the business controls (years trading, licence numbers, response time they commit to, a guarantee, named suppliers, press they actually got). Ask the user for real testimonials in the brief.

### The pill badge `[hero-pill]` medium
**What:** a small rounded badge above the hero headline: "✨ New: AI-powered…", "🎉 Now in beta".
**Why:** every generated hero has one.
**Instead:** if there's real news, put it in a dated line in the nav or a slim announcement bar. Otherwise a plain eyebrow label in the style's label treatment (small caps, numbered, ruled) or nothing.

### Hover scale on everything `[hover-scale]` low
**What:** `hover:scale-105` and shadow growth on every card and button.
**Why:** default "interactive" feel.
**Instead:** hover states that belong to the style: an outline colour change (Lynkwell), underline drawn in, image crop shift, background fill, arrow nudging 4px. Scale only for things that are physically "picked up" (a product image), at 1.02 at most.

---

## Motion

### Everything fades up at the same time `[uniform-reveal]` low
**What:** every block fades up 20px with the same duration and delay as it scrolls into view.
**Why:** one animation utility applied to the whole page.
**Instead:** animate fewer things, with intent: the hero entrance, one signature scroll moment, state changes. Vary by role (headlines by line, images by mask or scale-settle, lists by short stagger). Many sections should simply be there.

### Bounce and elastic `[bounce-ease]` medium
**What:** `animate-bounce`, `cubic-bezier(0.68, -0.55, 0.265, 1.55)`, spring overshoot on UI.
**Why:** playful by default rather than by brand.
**Instead:** ease-out curves for entrances (`cubic-bezier(0.16, 1, 0.3, 1)`, `(0.22, 0.61, 0.36, 1)`), ease-in-out for things that move between two states. Overshoot only in Playful Pop and only on small elements.

### No reduced-motion path `[no-reduced-motion]` high
**What:** animation with no `prefers-reduced-motion` handling, or reveals that leave content invisible if JS fails.
**Instead:** wrap motion in `@media (prefers-reduced-motion: no-preference)` or provide a reduce block; gate reveal-hiding behind a JS-added class (`motion.md`).

---

## Copy

### Generated vocabulary `[ai-phrases]` high
**What:** elevate, seamless(ly), unleash, empower, revolutionize, cutting-edge, game-changer, delve, leverage, robust, harness, unlock, supercharge, streamline, effortless(ly), next-level, world-class, state-of-the-art, innovative solutions, tailored solutions, "in today's fast-paced world", "take your X to the next level", "your all-in-one solution", "look no further", "whether you're X or Y", "we've got you covered", "it's not just X, it's Y", "transform your", "journey", "landscape", "realm", "tapestry", "testament to".
**Why:** these are the words models over-produce; readers have learned to skim past them.
**Instead:** say the concrete thing. Not "Elevate your smile with cutting-edge care" but "Same-week appointments. Invisalign from $3,400." The full list and rewrite patterns are in `copywriting.md`.

### Interchangeable headlines `[generic-headline]` medium
**What:** "Building the future of X", "Your partner in Y", "Quality you can trust", three-adjective subheads ("Fast, reliable, and affordable").
**Why:** a headline that fits any competitor tells the visitor nothing.
**Instead:** the swap test: if a competitor could put your headline on their site unchanged, rewrite it. Use a fact, a number, a place, a point of view, or what the customer is afraid of.

### Lorem ipsum and vague placeholders `[lorem]` high
**What:** lorem ipsum, "Feature one", "Your text here", or placeholder copy so short and vague it hides layout problems.
**Instead:** write realistic, specific copy at real length for the actual business (names, prices, opening hours, neighbourhoods), mark it as draft in the brief, and let it stress the layout.

---

## Imagery

### Generic visuals `[stock-visuals]` medium
**What:** 3D blobs, isometric illustrations, abstract AI art, purple-lit "tech" renders, stock people pointing at laptops, handshake photos.
**Instead:** real photography of the business wherever it exists. Otherwise choose one image treatment from the style (duotone, grain, hard crop, black and white, framed, cut-out, flat illustration with a fixed palette) and apply it to everything.

### No art direction `[mixed-images]` low
**What:** images with different crops, aspect ratios, colour grades and lighting side by side.
**Instead:** a fixed set of aspect ratios per page (e.g. 4:5 portraits, 3:2 landscapes, 1:1 details), one grade, consistent crop logic. Always set `width`/`height` or `aspect-ratio` on `<img>`. When there are no photos, use designed placeholders: tinted blocks with a caption describing the intended shot ("Photo: the kitchen pass at 7pm, warm light"), never grey boxes with an icon (`imagery-and-art-direction.md`).

---

## Code-level tells

The scanner looks for these because they correlate with generated pages:
- `outline: none` / `outline-none` with no replacement focus style `[no-focus]` high
- `<img>` without `alt` `[missing-alt]` high
- `transition: all` on many elements `[transition-all]` low
- `z-index: 9999` and similar `[z-index-wars]` low
- Inline `style` attributes holding colours and sizes that should be tokens `[inline-styles]` low
- Many `!important` overrides `[important]` low

---

## What humans do that AI doesn't

Add several of these to every build; they're cheap and they're what people notice.

- A custom `::selection` colour from the palette.
- A styled `:focus-visible` ring that matches the style (offset, colour, maybe the radius of the element).
- A real 404 page in the site's voice, with a way home.
- A footer with personality: the address with a map link, opening hours, a line about the people, the year it was founded, a small joke if the voice allows.
- Typographic care: curly quotes, apostrophes, en dashes in ranges (9–5), em dashes used sparingly, `&nbsp;` in "10&nbsp;am", "Dr.&nbsp;Patel", "$2,400&nbsp;/&nbsp;month"; tabular figures in prices and tables; small caps or tracked caps for labels.
- Varied section composition (no two neighbours alike).
- **One bold idea per page** that someone will remember and describe to a friend: Aurelle's working booking simulation; Lynkwell's full stop in cobalt and its pinned 3D process scene; a bakery's menu set like a chalkboard; an architect's index that previews each project on hover.
- Real details from the business: the owner's name, the street, the founding year, the actual menu, the phone number set large.
- Favicon and social image designed in the style, not the framework default.
- Print styles for pages people print (menus, price lists).
- Hover and pressed states on every control, disabled states that explain themselves.

---

## Translating vague briefs

| The user says | Don't reach for | Reach for |
|---|---|---|
| "bold" | neon, glow, dark mode, gradients | huge heavy type, strong contrast, one saturated accent, tight grid (Big Type, Swiss, Sport/Kinetic, Neo-Brutalist) |
| "modern" | purple gradient, glassmorphism, Inter | a clear grid, a confident grotesk or a contemporary serif, generous space, restraint (Swiss, Quiet Minimal, Architectural) |
| "techy" / "futuristic" | terminal green, scanlines, Orbitron | precision: mono accents, grid lines, technical drawings, metallic neutrals, one cool accent (Tech Precision, Chrome Futurism done in silver, Editorial Mono on paper) |
| "clean" | white page with grey cards | tinted ground, strict alignment, fewer elements, hairlines instead of boxes |
| "premium" / "luxury" | black and gold, script fonts | high-contrast serif, wide margins, slow motion, superb photography (Editorial Luxe, Architectural) |
| "fun" | emoji, bounce, rainbow | a fixed bold palette, characterful type, illustration with rules, one playful interaction (Playful Pop, Maximalist Color, Zine) |
| "professional" | stock handshake, navy gradient | Corporate Refined: serif + sans, crisp data, real people, plain answers |
