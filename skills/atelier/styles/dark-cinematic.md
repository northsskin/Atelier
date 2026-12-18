# Dark Cinematic

> The lights go down before the film: footage fills the screen, and large pale words arrive slowly.

## 1. Best for / avoid for
**Best for:** film and video production companies, directors and cinematographers, photographers with night work, music venues and late-night bars, theatre, premium product launches, galleries' evening programmes, media companies.
**Avoid for:** local services, public information that must be readable by everyone in all conditions, healthcare, kids.

## 2. Typography
**Pairing A (default):** Instrument Serif (400 + italic) + Geist (300, 400, 500). Google Fonts.
**Pairing B:** Bodoni Moda (400, italic) + Manrope (300, 400). Google Fonts.
**Pairing C:** Antonio (300–600, condensed) + IBM Plex Sans (300, 400). Google Fonts.
**Paid alternative:** GT Sectra Display (Grilli Type) + GT America; Editorial New (Pangram Pangram) + Neue Montreal.
**Scale:** ratio 1.6. Hero `clamp(3rem, 0.8rem + 9vw, 10rem)`/0.9; h2 `clamp(2.25rem, 1.3rem + 4vw, 5.5rem)`/0.95; h3 1.5rem/1.2; body 1rem → 1.0625rem/1.65 at weight 300–400; credits 0.75rem caps.
**Weights:** display 400 (it's light-on-dark: thinner reads bigger); body 300–400.
**Case and tracking:** display sentence case, −0.02em; credits and labels caps +0.22em, small.
**Rules:** text over footage sits in the lower third, like subtitles or titles; credits set like a film's end titles (role in caps, name in serif).

## 3. Color
**Palette A, Projection Room (default):**
| Role | Hex |
|---|---|
| bg | `#0F0E0D` |
| surface | `#1A1816` |
| text | `#ECE6DA` |
| muted | `#A39B8E` |
| line | `#2E2B27` |
| accent | `#D9A441` |
| accent-ink | `#0F0E0D` |
**Palette B, Oxblood Night:** bg `#140E0E`, surface `#1F1616`, text `#EDE3DC`, muted `#A8988F`, line `#342626`, accent `#C2412D`, accent-ink `#FBF2EC`.
**Palette C, Blue Hour:** bg `#0D1117`, surface `#151B24`, text `#E3E7EC`, muted `#97A0AD`, line `#252D39`, accent `#C9B38A`, accent-ink `#0D1117`.
**Accent rules:** the accent is light, not colour: amber like a tungsten bulb, red like an exit sign. Used for the play control, the current item, one word. Never cyan, lime or magenta.

## 4. Layout grammar
Full-bleed media first. Wide letterbox crops (2.39:1) and full-height frames. Text sits in a narrow column over or beside the media. Project pages as a sequence of stills with credits between. Density low; each screen is a shot. Horizontal scroll strips for stills are allowed with snap.

## 5. Spacing
8px base. Media sections often have zero padding (edge to edge); text sections `--section-l`. Rhythm alternates frame / text / frame, like cuts.

## 6. Shape and surface
Radius 0. No borders except hairlines in `line` for credit tables. Grain overlay 5–6% across everything (static). Vignette allowed on hero footage. No shadows (depth comes from light).

## 7. Imagery and art direction
Real stills and footage from the work: contrasty, graded, deliberate composition. 2.39:1 and 16:9 crops; occasional 4:5 portrait. Video loops 6–12s, silent, with a poster frame. Never stock "cinematic" clips. Without footage: large typographic title cards on the dark ground, with credits.

## 8. Motion
Slow and deliberate. Titles fade and rise 24px over 1400ms `cubic-bezier(0.16, 1, 0.3, 1)`; stills reveal with a horizontal wipe (`clip-path`) over 1200ms `cubic-bezier(0.77, 0, 0.175, 1)`. Scroll-scrubbed sequences allowed (GSAP ScrollTrigger) for one showreel moment, loaded lazily. Custom cursor allowed only as a "Play" label on video. Reduced motion: posters instead of video; no scrub.

## 9. Signature moves
1. Letterboxed hero footage with the title in the lower third.
2. Credits set like end titles (role / name pairs).
3. Static film grain over the whole page.
4. Project index where hovering a title plays its loop behind the list.
5. A "Sound on" toggle that respects that video starts muted.

## 10. Component notes
**Nav:** minimal, fixed, text only in small caps; transparent; turns surface-colour on scroll. **Hero:** showreel loop with poster, title lower-left, a "Watch the reel (2:14)" control. **Buttons:** text with a thin underline or a 1px outline in `text`; accent fill only for Play. **Cards:** none; use stills with captions. **Forms:** dark fields with a 1px `line` border, labels in caps. **Footer:** credits-style contact block, representation and agent details.

## 11. Copy voice
Confident, spare, specific about the work. Let titles and credits do the talking.
**Sample business:** Northlight Pictures, a commercial and documentary production company in Glasgow.
**Sample headline:** We make films people *stay* for.
**Sample subhead:** Commercials and documentaries, shot on location from the Highlands to Lagos. Current work for BBC Scotland, Patagonia and the Royal Ballet.

## 12. What kills it
This style is the one most at risk of the arcade look: neon accents, cyan or magenta glows, glitch transitions, scanlines and "hacker" type turn it into a game menu. Keep the dark tinted and warm, the accent tungsten-like, motion slow, and type light. Also: pure black backgrounds, white text at full brightness, autoplay with sound, fake "cinematic" stock footage, fast cuts in UI.

## 13. Real-world references
Production company and director sites; film festival programmes; A24-style title design; arthouse cinema websites.

## 14. Mixing notes
Takes Editorial Luxe type and Studio Agency layout well. Lends its palette (C) to Architectural evening work. Clashes with Playful Pop, Local & Friendly, Warm Organic.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500&display=swap */
:root {
  color-scheme: dark;
  --font-display: "Instrument Serif", "Times New Roman", serif;
  --font-body: "Geist", system-ui, sans-serif;
  --weight-display: 400; --case-display: none; --tracking-display: -0.02em; --leading-display: 0.9;
  --step-0: clamp(1rem, 0.98rem + 0.1vw, 1.0625rem);
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem);
  --step-3: clamp(2.25rem, 1.3rem + 4vw, 5.5rem);
  --step-hero: clamp(3rem, 0.8rem + 9vw, 10rem);
  --color-bg: #0F0E0D; --color-surface: #1A1816; --color-text: #ECE6DA; --color-muted: #A39B8E;
  --color-line: #2E2B27; --color-accent: #D9A441; --color-accent-ink: #0F0E0D;
  --radius: 0px; --radius-control: 0px; --border-width: 1px; --shadow: none;
  --space-section: clamp(6rem, 4rem + 9vw, 14rem); --measure: 58ch;
  --ease: cubic-bezier(0.16, 1, 0.3, 1); --dur: 1400ms; --dur-fast: 250ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; set `color-scheme: dark` on `html`; add a `.grain` utility with a static noise background at 6% opacity.
