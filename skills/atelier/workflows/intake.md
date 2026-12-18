# Intake

Goal: get from "make me a website" to a written `BRIEF.md` and `DESIGN.md` in as few questions as possible, then build. Ask only for what you can't infer or sensibly default. A good intake takes one round of questions, sometimes zero.

## Step 0: Skip check

Read the user's message and the project first:

1. **Is there already a `DESIGN.md` or `BRIEF.md` in the project root?** (Ours, or a design file from another tool.) Read it. Treat its tokens and decisions as settled; ask only about gaps. Don't re-run intake over a design system someone already chose.
2. **Is there an existing site in the project?** Read its main layout, global CSS and one page. A restyle keeps the content and structure unless told otherwise.
3. **Is the brief already complete?** A brief is complete when you know all five:
   - what the business is and where it operates,
   - who the audience is,
   - what a visitor should do (call, book, buy, enquire, read),
   - a direction (a named style, a past site to match, or inspiration links),
   - the content status (real copy and photos, or placeholders).

If all five are known, **don't ask anything**. Restate the brief in 3–5 lines ("Here's what I'm building: …"), write the two files, and start. If one or two are missing but have an obvious default (content status → realistic placeholders; goal for a trade → calls), state the default in the restatement and carry on.

## Step 1: Ask (one round, up to four questions)

Use `AskUserQuestion` with only the questions you still need, in this order. Each needs 2–4 options; the user can always type their own answer ("Other"), so options are suggestions, not limits. If the tool isn't available, ask the same questions in one short message.

If you don't yet know **what the business is**, ask that first in plain words (one line, no tool): it shapes every option below.

**Q1 · Goal** (header: "Goal"): *"What's the one thing a visitor should do on this site?"*
Options to adapt to the business: "Call or book" · "Buy online" · "Enquire about a project" · "Read and subscribe".

**Q2 · Inspiration** (header: "Direction"): *"Do you have a look in mind?"*
- "I'll share links or screenshots" → Branch A
- "Match one of our past sites" → Branch C (name them in the description: Aurelle Media, Lynkwell Digital)
- "Show me styles from the library" → Branch B
- "Surprise me" → Branch B, but you recommend one direction strongly instead of three equal options

**Q3 · Must-haves and hard no's** (header: "Constraints", multiSelect): *"Anything it must have, or must avoid?"*
Offer the 3–4 most likely for this business, e.g. "Online booking", "Show prices", "No dark design", "Must feel premium". Their free-text answer often holds the most useful constraint.

**Q4 · Content** (header: "Content"): *"Is the copy and photography ready?"*
"Real copy and photos ready" · "Some real, fill the gaps" · "Write realistic placeholder copy" · "We'll need a photo plan".

**When nobody can answer** (a scheduled run, a subagent, a batch job): don't stall. Write the questions you would have asked into `BRIEF.md` under *Open questions*, pick the recommended answer for each, record it under *Assumptions*, and continue.

## Branch A: The user has inspiration

Follow `workflows/inspiration-analysis.md`. In short:
1. Screenshot every URL at 390/768/1440 with `scripts/screenshot.mjs <url> --extract` and look at the images; read screenshots the user attached.
2. For each reference, write down what makes it work in 8 dimensions (type, colour, layout, spacing, shape, imagery, motion, voice).
3. Name the closest 1–2 library styles and read those files.
4. Tell the user, briefly: **what you'll take** (principles: "big serif headlines with lots of air, one muted accent"), **what you won't copy** (their text, images, logo, exact palette + font + layout together), and how it becomes theirs.
5. If a reference leans on an AI tell (neon on black, purple gradients), say so kindly and translate what they like about it into something that holds up (`references/ai-tells.md` → "Translating vague briefs").

## Branch B: No inspiration (pick from the library)

1. Read `styles/_index.md`. Shortlist 5–6 styles from the industry table, then filter by audience (age, price point, local vs national) and the constraints from Q3.
2. Choose **three genuinely different directions**:
   - **Restrained:** the safe-but-excellent choice for the category, done better than competitors.
   - **Expressive:** one dial turned up hard (scale, colour, or motion).
   - **Unexpected:** a style not usually used in this industry that still serves its customers.
   No two may share a ground colour family or a display face.
3. Present each in this exact shape (keep it tight, the user is choosing, not reading):

```
**A · Restrained: Corporate Refined**
Feels like: the firm you'd trust with your house sale.
Type: Newsreader (serif headlines) + Public Sans
Colour: ivory #F7F5F0 (ground) · ink #17202B (text) · navy #1E3A5F (actions)
Signature move: a left label column like a printed report, with brass hairlines.
Why it fits: family-law clients are anxious; calm and exact reads as competent.
```

4. Offer a live preview: `node <skill>/scripts/style-preview.mjs corporate-refined editorial-mono warm-organic --business "Harlow & Pike, family law in Leeds"` renders the three side by side as one HTML page in `.atelier/previews/` (add `--shots` for PNGs at 1440 and 390, `--open` to open it). By default each swatch shows its style's own sample copy; pass `--headline "…" --subhead "…"` with a draft line for this business so the user judges the type on their own words. `style:B` shows a style's Palette B. Look at the PNGs yourself before presenting; it takes seconds and makes the choice much easier.
5. The user can **pick** one, **mix** two (follow the ownership rules in `_index.md` → Mixing: one style owns type, one owns colour, one owns layout), or **ask for more**. If they say "surprise me", present one direction with the same detail and a one-line reason, and start unless they object.

## Branch C: Match a past site

1. Read `references/house-standards.md` (the entry for that site), then take fresh screenshots of the live site with the command given in its entry and look at them (the atelier repo also keeps reference shots in `tests/house-sites/`).
2. Take its system (type, colour roles, spacing, shape, motion character, voice) and its "don't copy" notes seriously; the weakest parts of each site are listed there.
3. Adapt it to the new business: keep the family resemblance, change what must change (accent hue for the new brand, imagery subject, section plan). Two sites from the same house should look related, not identical.

## Step 2: Write BRIEF.md and DESIGN.md

Copy `templates/BRIEF.md` and `templates/DESIGN.md` into the **project root** and fill them in. These two files are the contract every later command reads.

- **BRIEF.md:** business, audience, goal, the chosen direction and why, must-haves, hard no's, anti-references, content status (mark every placeholder as draft), image plan, voice notes, stack choice, open questions and assumptions.
- **DESIGN.md:** the tokens, copied from the style's starter block and adjusted for this brand: fonts (with the loading URL and a paid alternative), type scale, colours with roles, spacing, radii, borders, shadows, motion (curves, durations, reduced-motion rule), breakpoints, and the 3–5 signature moves you'll actually use.

**Stack choice** (write it in BRIEF.md with the reason):
- Up to ~5 pages, no CMS, no accounts → plain HTML + modern CSS + a little vanilla JS.
- Content-heavy (blog, menu that changes, many case studies, a CMS) → Astro.
- Accounts, dashboards, payments, app-like behaviour → Next.js + Tailwind.
- An existing project → its existing stack. Don't migrate unasked.
Motion: CSS first; GSAP or Motion only when the chosen style calls for it (Studio Agency, Dark Cinematic, Big Type scroll moments).

Then tell the user in 2–3 lines what you wrote and what you're building first, and go to `workflows/build.md`. Don't wait for approval of the files unless the user asked to review them.
