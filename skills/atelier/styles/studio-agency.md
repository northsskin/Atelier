# Studio Agency

> A studio that shows off by showing work: one bold ground colour, big claims, bigger case studies, and a cursor with personality.

## 1. Best for / avoid for
**Best for:** creative and digital agencies, production companies, media and content companies, design and brand studios, motion studios, music video and commercial directors' collectives, marketing consultancies with a creative bent.
**Avoid for:** local services, information-dense sites, anything where the visitor wants a phone number in 3 seconds.

## 2. Typography
**Pairing A (default):** Syne (display 600–800) + Inter Tight (400, 500). Google Fonts.
**Pairing B:** Familjen Grotesk (display 600–700) + Inter Tight (400). Google Fonts.
**Pairing C:** Gloock (serif display for a more editorial agency) + Hanken Grotesk (400, 500). Google Fonts.
**Paid alternative:** PP Editorial New + PP Neue Montreal (Pangram Pangram), ABC Favorit (Dinamo), Migra.
**Scale:** ratio 1.6, big but not poster-only. Hero `clamp(2.75rem, 1rem + 7.5vw, 8rem)`/0.92; h2 `clamp(2rem, 1.3rem + 3vw, 4rem)`/1.0; h3 1.375rem/1.2; body 1.0625rem/1.55; case study numbers 0.75rem mono or caps.
**Weights:** display 700; body 400.
**Case and tracking:** display sentence case, −0.03em; labels caps +0.08em.
**Rules:** the hero claim must be specific to this studio (what they make, for whom); case study titles name the client and the outcome.

## 3. Color
**Palette A, Klein Ground (default):**
| Role | Hex |
|---|---|
| bg | `#2335F2` |
| surface | `#1B29C9` |
| text | `#FFFFFF` |
| muted | `#C9CEFF` |
| line | `#4A59F5` |
| accent | `#FFE14D` |
| accent-ink | `#0B0B0C` |
The whole site sits on one saturated ground colour; case study pages switch to white or black so the work reads true. (Our Lynkwell site uses a similar cobalt as an *accent* on bone; here it is the ground. Choose a ground from the studio's own identity when there is one.)
**Palette B, Paper Studio:** bg `#F1EFEA`, surface `#FFFFFF`, text `#0B0B0C`, muted `#55534F`, line `#D7D4CD`, accent `#2335F2`, accent-ink `#FFFFFF`.
**Palette C, Black Studio:** bg `#0B0B0C`, surface `#161617`, text `#F1EFEA`, muted `#A3A09A`, line `#2A2A2B`, accent `#FFE14D`, accent-ink `#0B0B0C`.
**Accent rules:** one bold ground or one bold accent, not both on the same screen. The work supplies the rest of the colour. A flat saturated ground is a deliberate choice; never fade it into a purple-blue gradient, never add glow.

## 4. Layout grammar
Showcase: a big claim, then case studies large (full-width video or image, client, title, outcome), a short services list, a client list as text (real clients only), and a contact moment. 12-column grid, max none (use the width), with generous margins. Case study pages are long scrolls of work with short text. Density low on home, medium on case studies.

## 5. Spacing
8px base. Sections `--section-l` on the home page. Rhythm: claim → reel or featured work → selected work (3–6 large) → what we do (list) → clients (text list) → studio (people, place) → "Start a project" giant CTA.

## 6. Shape and surface
Radius 0 or 16px for media (pick one). No borders except hairlines in lists. No shadows. Custom cursor (a circle that grows and shows "View" over work) on desktop only, with the native cursor kept for text and form fields.

## 7. Imagery and art direction
The studio's real work: video loops (muted, with poster frames and pause control), stills at true ratios, behind-the-scenes photos of the team at work. Team photos real and unposed. If there is no work yet, this is the wrong style (use Big Type or Swiss).

## 8. Motion
Expressive but purposeful: work thumbnails scale 1.02 and play on hover; page transitions as a colour wipe in the ground colour (300–500ms `cubic-bezier(0.7, 0, 0.2, 1)`); headline lines rise once on load. Custom cursor with lerp. GSAP or Motion is justified here. Reduced motion: no cursor effect, no wipes, videos paused by default with a play button.

## 9. Signature moves
1. A full-site saturated ground colour.
2. Large case studies with client + outcome titles.
3. A custom "View" cursor over work (desktop, with fallbacks).
4. A text client list instead of a logo wall.
5. A giant "Start a project" CTA as the closing section.

## 10. Component notes
**Nav:** name left, "Work, Studio, Contact" right, a small "Available from March" status if true. **Hero:** the claim, large, plus a reel or featured project beneath. **Buttons:** text with an arrow and underline, or a pill in the accent. **Cards:** case study tiles: media + client + title + year. **Forms:** project enquiry with budget ranges and timelines as chips. **Footer:** giant email address, office address, socials, newsletter.

## 11. Copy voice
Confident, specific, a bit of wit; outcomes over adjectives. No "we craft digital experiences".
**Sample business:** Half Light, a six-person motion and brand studio in Glasgow.
**Sample headline:** Brand films and motion systems for companies that make things.
**Sample subhead:** We've made launch films and motion identities for Ember Coffee, the Glasgow Film Festival and 30-odd manufacturers who didn't think they needed one.

## 12. What kills it
Generic claims ("We craft digital experiences"); fake logo walls; a dark background with neon gradients and glowing orbs (the default AI agency look); scroll-jacking that fights the user; a custom cursor on form fields; autoplaying video with sound.

## 13. Real-world references
Independent design and motion studios' own sites; print agency credentials books; production company reels.

## 14. Mixing notes
Takes Big Type scale and Gallery Index navigation; Dark Cinematic for a film production company. Clashes with Local & Friendly, Corporate Refined, Heritage.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Syne:wght@600..800&family=Inter+Tight:wght@400;500&display=swap */
:root {
  --font-display: "Syne", "Arial Black", sans-serif;
  --font-body: "Inter Tight", system-ui, sans-serif;
  --weight-display: 700; --case-display: none; --tracking-display: -0.03em; --leading-display: 0.92;
  --step-0: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2rem, 1.3rem + 3vw, 4rem);
  --step-hero: clamp(2.75rem, 1rem + 7.5vw, 8rem);
  --color-bg: #2335F2; --color-surface: #1B29C9; --color-text: #FFFFFF; --color-muted: #C9CEFF;
  --color-line: #4A59F5; --color-accent: #FFE14D; --color-accent-ink: #0B0B0C;
  --radius: 16px; --radius-control: 999px; --border-width: 1px; --shadow: none;
  --space-section: clamp(5rem, 3rem + 8vw, 12rem); --measure: 58ch;
  --ease: cubic-bezier(0.7, 0, 0.2, 1); --dur: 500ms; --dur-fast: 180ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; set `data-theme="paper"` on case study pages to switch to Palette B tokens.
