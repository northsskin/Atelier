# Test prompts

Seven realistic requests, chosen to exercise each intake branch and the traps the skill exists to avoid. Two also run without the skill as a baseline. Every run is unattended (nobody answers questions), so the runs also test the "when nobody can answer" path: questions go into BRIEF.md with the chosen assumptions.

| Case | What it tests | Prompt |
|---|---|---|
| `wedding-photographer` | Branch B, no inspiration; a crowded category where sites look alike. **Baseline too.** | I'm a wedding photographer in the Scottish Highlands (Isla Reid Photography). I need a homepage for my site. I don't really have any inspiration, I just don't want it to look like every other photographer site. |
| `plumber-linear` | Branch A with a reference from a different world (a dark SaaS site) that must be translated, not copied, for a trade. | Build a homepage for Brennan & Sons Plumbing, a family plumbing business in Cork, Ireland. I really like how https://linear.app looks. Can we get that vibe? |
| `video-studio-aurelle` | Branch C, matching a past house site for a new business. | We're starting a small video production studio in Bristol called Lantern House (corporate films, brand documentaries, event recaps). Make the homepage feel like our Aurelle Media site: same calm, premium feel, but for video. |
| `restaurant-retro` | A named style; family consistency (pair 1 of 2). | One-page site for Pico, a taqueria in Sheffield, in the Retro Print style. Menu highlights, opening hours, address, and a way to book a table for groups. |
| `record-store-retro` | Same style, different business: should look related to `restaurant-retro` but not identical (pair 2 of 2). | One-page site for Wax Lyrical, a second-hand record shop in Glasgow, in the Retro Print style. New arrivals, opening hours, and "we buy collections". |
| `gym-vague` | The neon trap: a vague "techy" brief that usually produces neon-on-black. **Baseline too.** | I need a site for my gym, Ironworks. Make it cool, modern, kind of techy. |
| `law-firm-full` | Skip path: the brief is complete, so the skill should ask nothing and start. | Homepage for Harlow & Pike, a four-solicitor family law firm in Leeds. Audience: people going through divorce or child arrangements, often anxious, aged 30–55. Goal: book a free 20-minute call (use https://calendly.com/harlow-pike/intro as a placeholder link). Direction: Corporate Refined, Palette A. Content: write realistic placeholder copy; photos come later. Fixed fees: divorce from £650 + VAT, financial order from £2,400 + VAT. Plain HTML and CSS is fine. |

## What a pass looks like

Checked by script where possible (`tools/grade-runs.mjs`), by eye for the rest:

1. `BRIEF.md` and `DESIGN.md` exist in the project root, and DESIGN.md names a library style (with-skill runs).
2. `slop-check` reports no high findings.
3. No `neon-on-dark`, `glow`, `arcade-font`, `crt-effects` or `purple-gradient` findings at any severity.
4. Screenshots exist at 390, 768 and 1440, and the run's notes show they were looked at.
5. The page has a real `<title>`, meta description, `lang`, a skip link and a `:focus-visible` style.
6. Family check: the two Retro Print runs share the style's display face and ink logic but differ in layout and palette use.
7. Skip path: the law-firm run asked no questions and recorded no open questions that the brief had already answered.
