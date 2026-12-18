# Zine / Collage

> Photocopied, cut out, taped down at 2am before the show: loud, human, deliberately imperfect.

## 1. Best for / avoid for
**Best for:** bands and labels, music and arts festivals, skate and surf shops, activist groups and campaigns, independent publishers and bookshops, community radio, tattoo studios, youth programmes, art school shows.
**Avoid for:** finance, medicine, B2B, anything where trust comes from order.

## 2. Typography
**Pairing A (default):** Rubik Mono One (shouty display) + Gloock (serif cut-outs) + Work Sans (400, 500 body). Google Fonts.
**Pairing B:** Anton (condensed display) + Libre Caslon Text (italic cut-outs) + Inter (body). Google Fonts.
**Pairing C:** Climate Crisis (one word only) + Special Elite (typewriter captions) + Archivo (body). Google Fonts.
**Paid alternative:** GT Maru Mono, Ortica, or hand-cut lettering scanned from real paper (the best option).
**Scale:** chaotic on purpose at the top, calm in the body. Hero words `clamp(3rem, 1rem + 9vw, 10rem)` mixed with smaller cut-out words at 30–50% of that; h2 `clamp(2rem, 1.3rem + 3vw, 4rem)`; body 1rem/1.6 in a calm sans.
**Weights:** display as drawn; body 400.
**Case and tracking:** mixed within a headline (that's the point); body normal.
**Rules:** a headline can combine 2–3 faces like ransom-note cut-outs, but only in the hero and one other moment; every paragraph is set plainly so people can read it.

## 3. Color
**Palette A, Photocopy & Red Marker (default):**
| Role | Hex |
|---|---|
| bg | `#F1EFEA` |
| surface | `#FFFFFF` |
| text | `#141414` |
| muted | `#4D4B47` |
| line | `#141414` |
| accent | `#E8432E` |
| accent-ink | `#141414` |
Plus tape yellow `#F5D547` for strips and highlights (with black text).
**Palette B, Blueprint Fax:** bg `#EAEDF2`, surface `#FFFFFF`, text `#101828`, muted `#4A5263`, line `#101828`, accent `#2B59FF`, accent-ink `#FFFFFF` (tape: pink `#FF9EC4`).
**Palette C, Night Flyer:** bg `#151515`, surface `#222222`, text `#F2F0EA`, muted `#ADA9A0`, line `#F2F0EA`, accent `#FF5B3A`, accent-ink `#151515` (tape: off-white `#E9E4D8`).
**Accent rules:** mostly black and paper; the red marker circles, underlines and scribbles; tape strips in yellow. Photos in black-and-white or harsh photocopy contrast. If a night palette is used, the accent stays a *marker* red-orange, never fluorescent green or cyan with glow (that's a rave flyer cliché that reads as AI).

## 4. Layout grammar
Collage on a grid: elements rotated −4° to +4°, overlapping, taped down, but anchored to a 12-column grid underneath so it reflows. Text blocks stay straight. Torn-paper edges (SVG masks) on some images. Max 1360px. Density high in the hero and gallery, normal in information sections.

## 5. Spacing
8px base but deliberately uneven at the top; information sections (dates, tickets, address) use normal spacing (`--section-m`). Rhythm: collage hero with the date → what's on (listing) → gallery wall → a manifesto or statement → tickets / visit / contact.

## 6. Shape and surface
Radius 0. Borders 2px black or none. No soft shadows; a hard 3px offset on taped items at most. Textures: photocopy grain, halftone, scanned paper, tape strips (PNG or SVG with slight transparency).

## 7. Imagery and art direction
Black-and-white photocopied photos (high contrast, crunchy), cut-outs of people with white borders, scanned ephemera (tickets, stamps, handwriting). Shoot real people and places; scan real paper. Never use AI-generated collage elements; they're obvious.

## 8. Motion
Jittery and hand-made: elements "stick" on load with a 2-frame `steps()` wobble; hover rotates a card 1–2° more; a looping flicker on one sticker at most. Marquee of dates with pause control. Reduced motion: everything static, no flicker.

## 9. Signature moves
1. A ransom-note headline mixing 2–3 faces.
2. Tape strips holding images at slight angles.
3. Red marker circles and underlines (SVG paths drawn on view).
4. Photocopy-texture black-and-white photos.
5. A plain, readable info block that contrasts with the chaos.

## 10. Component notes
**Nav:** a strip of tape with links on it, or a simple black bar. **Hero:** collage composition with the event date and place readable in the first screen. **Buttons:** black rectangles with white text, or text circled in marker; at least 44px tall. **Cards:** taped polaroids for gallery, straight boxes for listings. **Forms:** mailing list as a "sign up, we won't spam" box with a typewriter label. **Footer:** a scanned stamp, address, socials, accessibility info for the venue.

## 11. Copy voice
Direct, irreverent, first-person plural; short lines; real dates and prices.
**Sample business:** Static Club, a monthly all-ages punk and DIY night in a community hall in Glasgow.
**Sample headline:** Loud music. Cheap tickets. Everyone in.
**Sample subhead:** First Friday of every month at Govanhill Baths. Four bands, £6 on the door, step-free access, home by eleven.

## 12. What kills it
Chaos everywhere including the body copy; unreadable info (dates, prices, access); fake AI collage; glossy photos; gradient backgrounds; neon-on-black "rave" palette with glow. Collage needs real paper and real people.

## 13. Real-world references
1970s–90s punk and riot grrrl zines; DIY gig flyers; artists' scrapbooks; independent magazine covers using cut-and-paste.

## 14. Mixing notes
Takes Retro Print colour and Big Type scale. Lends energy to Neo-Brutalist and Studio Agency. Clashes with Corporate Refined, Quiet Minimal, Wellness Soft, Heritage.

## 15. Starter tokens
```css
/* fonts: https://fonts.googleapis.com/css2?family=Rubik+Mono+One&family=Gloock&family=Work+Sans:wght@400;500&display=swap */
:root {
  --font-display: "Rubik Mono One", "Arial Black", sans-serif;
  --font-body: "Work Sans", system-ui, sans-serif;
  --font-cutout: "Gloock", "Georgia", serif;
  --weight-display: 400; --case-display: uppercase; --tracking-display: -0.02em; --leading-display: 0.9;
  --step-0: 1rem;
  --step-1: clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem);
  --step-2: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);
  --step-3: clamp(2rem, 1.3rem + 3vw, 4rem);
  --step-hero: clamp(3rem, 1rem + 9vw, 10rem);
  --color-bg: #F1EFEA; --color-surface: #FFFFFF; --color-text: #141414; --color-muted: #4D4B47;
  --color-line: #141414; --color-accent: #E8432E; --color-accent-ink: #141414; --color-tape: #F5D547;
  --radius: 0px; --radius-control: 0px; --border-width: 2px; --shadow: 3px 3px 0 #141414;
  --space-section: clamp(3.5rem, 2.5rem + 4vw, 7rem); --measure: 60ch;
  --ease: steps(2, end); --dur: 160ms; --dur-fast: 80ms;
}
```
Tailwind v4: import `templates/tailwind-theme.css`; add `--color-tape`, `--font-cutout`, and rotate utilities (`-rotate-2`, `rotate-3`) on collage items only.
