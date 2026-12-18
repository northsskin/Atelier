# Copywriting

Copy is half the design. A beautiful page with generated copy still reads as AI. Read this for `copy`, for `build` (all placeholder copy), and for `deslop`.

## 1. Principles

- **Specific beats clever.** Names, numbers, places, prices, times. "Boiler repairs across Leeds, usually same day" beats "Heating solutions you can trust".
- **The swap test.** If a competitor could use the sentence unchanged, rewrite it.
- **Say what happens.** Describe what the customer gets and what they do next, in their words.
- **Short sentences, plain verbs.** Read it aloud; if you wouldn't say it to a customer at the counter, cut it.
- **One idea per sentence, one job per section.**
- **The voice comes from the brief** (BRIEF.md → voice). The style file gives a default voice for the style; the brand overrides it.

## 2. Banned words and phrases

Replace, don't just delete. Left column: what models reach for. Right: what to write instead.

| Avoid | Instead |
|---|---|
| elevate, enhance, empower | say the actual change: "book in two taps", "fewer missed calls" |
| seamless(ly), effortless(ly) | say what's removed: "no account needed", "we handle the permit" |
| unleash, unlock, supercharge, harness | the concrete outcome |
| revolutionize, game-changer, cutting-edge, state-of-the-art, innovative | what's new about it, in one fact |
| leverage, utilize | use |
| robust, world-class, best-in-class | the evidence: years, numbers, awards with names |
| solutions, offerings | the thing itself: "roof repairs", "tax returns" |
| tailored, bespoke (as filler) | what is adjusted to whom |
| journey, landscape, realm, tapestry, testament | cut |
| delve, dive in, deep dive | look at, read |
| "In today's fast-paced world…" | cut the sentence |
| "Take your X to the next level" | the level: "from 20 to 60 bookings a week" |
| "Your all-in-one solution for X" | list the three things it does |
| "Look no further", "We've got you covered" | cut |
| "Whether you're X or Y…" | pick the main customer and talk to them |
| "It's not just X, it's Y" | say Y |
| "Ready to get started?" | a specific next step: "Call Dana on 07700 900 123" |
| "Unlock your potential", "Transform your business" | cut |
| Rule-of-three adjective strings: "fast, reliable and affordable" | one claim, with proof |
| Exclamation marks in headlines | full stop |
| Emoji in headings and buttons | none |

## 3. Headlines

Good headline sources, in order of reliability:
1. **A fact the customer cares about.** "Emergency plumber in Bristol. At your door within 90 minutes."
2. **A point of view.** "Beautiful isn't the point. Results are." (Lynkwell)
3. **The customer's fear or wish, named plainly.** "Reply too slowly and they book with another clinic." (Aurelle)
4. **The object itself.** For restaurants, shops and studios, the name of the thing can be enough: "Wood-fired bread, Fridays and Saturdays."

Sentence case, full stop optional but consistent. Usually under 10 words. Emphasis (italic, accent) on the part that carries the meaning, not the first words.

Subheads: one or two sentences that answer "how?" or "for whom?". Never a string of adjectives.

## 4. Calls to action

Name the action and the object: "Book a table", "Get a quote in 2 minutes", "See the spring menu", "Call 0117 496 0000". Avoid "Learn more", "Get started", "Submit", "Click here". The secondary action should be genuinely different (see the menu vs book), or omitted.

## 5. Placeholder copy that helps

When the user hasn't supplied copy, write it as if you were the business's best copywriter with a day of research:
- Use a plausible business name, neighbourhood, owner name, prices, hours, phone format for the country. Mark them in BRIEF.md as "draft, confirm with client".
- Real length: if an about paragraph will be 80 words, write 80 words. Short placeholders hide layout problems.
- Real variety: menu items with different name lengths, a long service name that wraps, a price with cents.
- Never invent testimonials, review scores, client logos or statistics presented as fact. Use Aurelle's pattern: label examples ("Example"), reserve space ("Reviews from our first customers will go here"), or use proof the business controls (licence numbers, years trading, guarantees, response-time promises).

## 6. Microcopy

- Form labels are nouns ("Email"), help text is a sentence, errors say what to do ("Enter a UK mobile number, like 07700 900123").
- Empty states and success states have a voice: "Thanks, Priya. We'll call you before 5pm today."
- Buttons describe the result ("Send my request"), not the mechanism ("Submit").
- Navigation uses the words customers use ("Prices", not "Investment").

## 7. Tone by style (defaults)

| Style | Voice |
|---|---|
| Editorial Luxe, Architectural | sparse, confident, sensory nouns, few adjectives |
| Swiss, Tech Precision, Editorial Mono | exact, factual, numbers first, dry |
| Neo-Brutalist, Big Type, Sport | blunt, short, imperative, a bit of attitude |
| Warm Organic, Craft, Local & Friendly | warm, first names, plain and practical, a little humour |
| Wellness Soft, Quiet Minimal | calm, reassuring, second person, short lines |
| Corporate Refined, Heritage | measured, precise, complete sentences, no slang |
| Playful Pop, Maximalist, Zine | energetic, wordplay allowed, still specific |
| Dark Cinematic, Studio Agency | confident claims backed immediately by work |

## 8. Rewrite pass (`/atelier copy`)

1. Run `node <skill>/scripts/slop-check.mjs <path> --only copy` to list flagged phrases.
2. For each headline, apply the swap test; rewrite with a fact, a point of view or the customer's words.
3. Replace every generic CTA with a specific action.
4. Cut every sentence that would survive on a competitor's site.
5. Check reading level: most sites should read at around age 12–14. Long words only when they're the customer's words.
6. Read the page top to bottom aloud. Fix anything you stumble on.
