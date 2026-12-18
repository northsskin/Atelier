# Corporate Refined

> The firm you'd trust with your house sale or your company accounts: calm, exact, a little bit warm.

## 1. Best for / avoid for
**Best for:** law firms, accountants, financial planners, consultancies, insurance brokers, B2B services, private banks, recruitment for senior roles, charities that handle money.
**Avoid for:** youth brands, food and drink, events, anything that needs to feel spontaneous.

## 2. Typography
**Pairing A (default):** Newsreader (display 400–500, optical sizes) + Public Sans (400, 500, 600). Google Fonts.
**Pairing B:** Source Serif 4 (display 500) + Source Sans 3 (400, 600). Google Fonts.
**Pairing C:** Libre Baskerville (display 400) + IBM Plex Sans (400, 500). Google Fonts.
**Paid alternative:** Tiempos Headline + Söhne (Klim), or GT Sectra + GT America (Grilli Type).
**Scale:** ratio 1.333. Hero `clamp(2.5rem, 1.6rem + 3.8vw, 4.75rem)`/1.05; h2 `clamp(1.875rem, 1.4rem + 1.9vw, 3rem)`/1.12; h3 1.375rem/1.3; body 1.0625rem/1.65; small 0.875rem; figures in tables 0.9375rem tabular.
**Weights:** display 400 (serif headlines read as confident when they're *not* bold); body 400, labels 600.
**Case and tracking:** display sentence case, −0.01em; labels small caps or caps +0.06em at 0.75rem.
**Rules:** `font-variant-numeric: tabular-nums lining-nums` for any number that sits in a column; italics of the serif for the one phrase that matters in a headline.

## 3. Color
**Palette A, Ivory & Navy (default):**
| Role | Hex |
|---|---|
| bg | `#F7F5F0` |
| surface | `#EDE9E0` |
| text | `#17202B` |
| muted | `#4E5866` |
| line | `#D8D3C8` |
| accent | `#1E3A5F` |
| accent-ink | `#FFFFFF` |
Plus brass `#B08D57` for hairline rules and small marks only (it is decorative; never text).
**Palette B, Stone & Forest:** bg `#F4F3EF`, surface `#E8E6DF`, text `#1A1F1C`, muted `#525A55`, line `#D3D1C8`, accent `#24483A`, accent-ink `#FFFFFF`.
**Palette C, Navy ground (for one section or a dark variant):** bg `#14202F`, surface `#1C2A3C`, text `#EEF0EC`, muted `#A8B0BA`, line `#2C3B4E`, accent `#C9A56B`, accent-ink `#14202F`.
**Accent rules:** navy for actions and one band per page; brass for rules, numerals in a timeline, the small mark in a logo. No gradients. No bright blue "trust" colour.

## 4. Layout grammar
A classic 12-column grid, max 1240px, text at 60–68ch. Left-aligned headlines with a wide left column for labels ("Practice areas", "Who we act for") and content to the right, like a well-set report. Tables and definition lists used for real information. Density medium; whitespace is generous but not precious.

## 5. Spacing
8px base. Sections `--section-m`; hairline rules between sections instead of colour changes, with one navy band. Rhythm: claim + proof strip (years, cases, regulated by) → services as a list with short descriptions → people (real photos) → a case or result with numbers → a clear contact section with phone and office address.

## 6. Shape and surface
Radius 2px for controls, 0 for panels. Borders 1px `--color-line`; brass hairlines for emphasis. Shadows almost never; one soft shadow on a sticky contact bar at most. No glass, no glow.

## 7. Imagery and art direction
Real portraits of real staff, in natural light, consistent framing (shoulders up, same background tone), not arms-crossed stock. Office or city details used sparingly. Charts drawn in the palette with direct labels. Without photography: a typographic page with strong numbers and quotes beats generic handshake stock every time.

## 8. Motion
Barely there: fades of 300–400ms on scroll for large blocks only, `cubic-bezier(0.25, 0.1, 0.25, 1)`. Number counters are not used (they read as gimmick in this category). Links underline on hover with a 200ms slide. Reduced motion: none at all.

## 9. Signature moves
1. A left label column, like a printed report.
2. Serif headline with one italic phrase.
3. Brass hairline rules and a small brass numeral system.
4. A real-numbers strip with sources ("Regulated by the SRA, No. 612345").
5. Staff portraits in a consistent, quiet grid with roles and direct lines.

## 10. Component notes
**Nav:** wordmark in the serif, five links max, phone number visible, "Book a consultation" as a navy button. **Hero:** left-aligned serif headline, a one-sentence subhead, two CTAs (book / call), and a proof line below. **Buttons:** 2px radius, navy fill, 48px tall; secondary text link with underline. **Cards:** avoided; use rows with rules. **Forms:** labels above fields, 1px borders, a clear note on response time and confidentiality. **Footer:** registration numbers, offices, complaint procedure links: the boring details that make it real.

## 11. Copy voice
Plain English, short sentences, specific outcomes, no jargon or "solutions". Speaks to the client's situation.
**Sample business:** Harlow & Pike, a two-partner family-law practice in Leeds.
**Sample headline:** Separation is hard. *The paperwork shouldn't be.*
**Sample subhead:** Fixed-fee divorce, finances and child arrangements, handled by the same solicitor from first call to final order.

## 12. What kills it
Stock handshakes and skyline photos; "solutions" and "excellence"; bright blue gradients; icon grids of scales and briefcases; a dark mode with glowing accents (finance sites drifting into neon "fintech" green on black is the fastest way to look untrustworthy here). Keep it ivory, navy, exact.

## 13. Real-world references
Annual reports from well-designed private banks; independent law firms' print stationery; quality newspapers' business sections.

## 14. Mixing notes
Takes Swiss grid discipline; lends restraint to Heritage and Tech Precision. Clashes with Playful Pop, Zine, Maximalist, Chrome Futurism.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400&family=Public+Sans:wght@400;500;600&display=swap */
:root {
  --font-display: "Newsreader", "Georgia", serif;
  --font-body: "Public Sans", system-ui, sans-serif;
  --weight-display: 400; --case-display: none; --tracking-display: -0.01em; --leading-display: 1.05;
  --step-0: clamp(1rem, 0.98rem + 0.1vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.07rem + 0.25vw, 1.25rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem);
  --step-3: clamp(1.875rem, 1.4rem + 1.9vw, 3rem);
  --step-hero: clamp(2.5rem, 1.6rem + 3.8vw, 4.75rem);
  --color-bg: #F7F5F0; --color-surface: #EDE9E0; --color-text: #17202B; --color-muted: #4E5866;
  --color-line: #D8D3C8; --color-accent: #1E3A5F; --color-accent-ink: #FFFFFF; --color-brass: #B08D57;
  --radius: 0px; --radius-control: 2px; --border-width: 1px; --shadow: 0 8px 24px -12px rgba(23, 32, 43, 0.25);
  --space-section: clamp(4rem, 3rem + 4vw, 7.5rem); --measure: 66ch;
  --ease: cubic-bezier(0.25, 0.1, 0.25, 1); --dur: 350ms; --dur-fast: 180ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--color-brass` to `@theme` for `border-brass`.
