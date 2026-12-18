# Style library index

Use this file to pick and present directions. Read the full style file only once a style is chosen (or shortlisted for a preview).

## The 24 styles

| # | Style (file) | Pitch | Best for | Avoid for |
|---|---|---|---|---|
| 1 | **Editorial Luxe** (`editorial-luxe`) | A fashion magazine spread: high-contrast serif, wide margins, slow and certain. | fashion, jewelry, boutique hotels, fine dining, wedding, high-end real estate | budget trades, apps, anything urgent |
| 2 | **Swiss / International** (`swiss-international`) | Strict grid, grotesk, flush left, one red; information you trust. | consultancies, architects, museums, B2B, design-literate startups | cosy hospitality, kids |
| 3 | **Neo-Brutalist** (`neo-brutalist`) | Visible structure, thick borders, hard shadows, flat loud colour. | indie products, creative tools, events, youth brands, bold agencies | law, healthcare, luxury |
| 4 | **Quiet Minimal / Japandi** (`quiet-minimal`) | Rice paper, small refined type, lots of air, nothing hurried. | ceramics, tea, interiors, boutique stays, therapists, slow fashion | discount retail, events, anything loud |
| 5 | **Warm Organic** (`warm-organic`) | Sun-washed earth tones, soft serif, hand-drawn marks, paper grain. | natural food, plant shops, DTC wellness, farms, family brands | finance, enterprise tech |
| 6 | **Dark Cinematic** (`dark-cinematic`) | Lights down: full-bleed footage, large pale type, slow reveals. | film and production, photographers, nightlife, galleries at night, premium launches | local services, accessibility-critical public info |
| 7 | **Retro Print / Risograph** (`retro-print`) | Two spot inks on paper: grain, misregistration, chunky type. | cafés, record shops, breweries, festivals, bookshops, small studios | luxury, corporate, clinical |
| 8 | **Chrome Futurism (Y2K)** (`chrome-futurism`) | Pearl, silver and soft iridescence; wide type; playful but polished. | beauty, fashion drops, music, consumer tech, design events | traditional professions, heritage |
| 9 | **Bauhaus Geometric** (`bauhaus-geometric`) | Primary colours and circles, squares, triangles as structure. | education, architecture schools, kids' learning, design shops, cultural programmes | luxury, healthcare |
| 10 | **Corporate Refined** (`corporate-refined`) | Trustworthy but not boring: serif + sans, navy and ivory, crisp data. | law, finance, accounting, consulting, insurance, B2B services | youth brands, food |
| 11 | **Playful Pop** (`playful-pop`) | Bright blocks, rounded type, characters, bounce kept on a leash. | kids, family, consumer apps, snacks, toys, community programmes | law, luxury, funerals |
| 12 | **Craft / Artisan** (`craft-artisan`) | Labels, stamps and slab serifs on kraft: made by hand, in small batches. | bakeries, butchers, coffee roasters, makers, barbers, distilleries | tech, clinics |
| 13 | **Tech Precision** (`tech-precision`) | Engineering drawings: grid lines, mono labels, diagrams, one cool accent. | dev tools, engineering firms, hardware, data products, labs | restaurants, wellness, weddings |
| 14 | **Architectural** (`architectural`) | Huge imagery, thin type, extreme space, a project index. | architects, interior designers, developers, landscape studios, furniture | businesses without strong photography |
| 15 | **Gallery / Portfolio Index** (`gallery-index`) | Text-first list of work with hover previews; the work is the design. | photographers, illustrators, directors, small studios, artists | e-commerce, services needing explanation |
| 16 | **Zine / Collage** (`zine-collage`) | Cut paper, tape, photocopies, mixed type, rotated on purpose. | music, culture, events, skate, activism, independent publishing | finance, medicine, B2B |
| 17 | **Sport / Kinetic** (`sport-kinetic`) | Condensed italic caps, diagonal cuts, numbers, speed. | gyms, sports clubs, races, athletic brands, coaching, esports teams (without neon) | calm services, luxury |
| 18 | **Wellness Soft** (`wellness-soft`) | Soft tonal light, airy serif, round shapes, calm pacing. | spas, clinics, med spas, therapists, coaches, fertility, skincare | trades, B2B data, events |
| 19 | **Heritage / Old World** (`heritage`) | Caslon, small caps, ornaments, deep green and burgundy, letterpress. | wineries, hotels, clubs, colleges, law chambers, tailors, distilleries | startups, kids |
| 20 | **Editorial Mono** (`editorial-mono`) | A printed technical manual: monospace, box rules, footnotes, one accent, on paper. | writers, research labs, indie software, newsletters, architects' notes | luxury, kids (and never a "hacker" look) |
| 21 | **Big Type / Poster** (`big-type-poster`) | Type is the image: giant words filling the width, little else. | agencies, events, campaigns, personal brands, launches, non-profits with a message | content-heavy or catalogue sites |
| 22 | **Local & Friendly** (`local-friendly`) | Warm, practical, phone number first; built to get the call. | trades, cleaners, salons, cafés, vets, dentists, driving schools | luxury, avant-garde studios |
| 23 | **Maximalist Color** (`maximalist-color`) | Clashing on purpose: pattern, dense colour, joy. | ice cream, toy shops, festivals, queer nightlife, playful fashion, kids' events | finance, healthcare, grief services |
| 24 | **Studio Agency** (`studio-agency`) | Big claims, bigger case studies, cursor and scroll moments. | agencies, production companies, media companies, design studios | local services, info-dense sites |

Our past sites: **Aurelle Media** ≈ Wellness Soft palette and photography + an Editorial Luxe-style light serif (Source Serif 4 at 300 with italics, Hanken Grotesk body). **Lynkwell Digital** ≈ Swiss / International + Big Type, with restrained 3D. Details in `references/house-standards.md`.

## Picking three directions (intake Branch B)

1. Shortlist 5–6 styles from the industry table below, then filter by audience (age, price point, local or national) and the user's must-haves and hard no's.
2. Pick three that are genuinely different:
   - **Restrained:** the safe-but-excellent choice for the category, done better than competitors.
   - **Expressive:** turns one dial up hard (type scale, colour, motion).
   - **Unexpected:** a style not normally used in this industry that still serves its customers (a plumber in Swiss, a law firm in Editorial Mono, a bakery in Bauhaus).
3. If two of the three would share a ground colour or a display face, swap one.
4. Present each as: **name**, one-sentence feeling, **type pairing**, **3-colour palette** (hex + role), **one signature move**, and why it fits this business. Offer `node <skill>/scripts/style-preview.mjs a b c --business "…"` to render them side by side.

| Industry | Restrained | Expressive | Unexpected |
|---|---|---|---|
| Trades, home services | Local & Friendly | Sport / Kinetic, Neo-Brutalist | Swiss, Bauhaus, Retro Print |
| Restaurant, café, bar | Craft / Artisan, Warm Organic | Retro Print, Maximalist | Editorial Luxe (casual places), Swiss (menus as grids) |
| Fine dining, hotel, wine | Editorial Luxe, Heritage | Dark Cinematic | Quiet Minimal, Architectural |
| Retail, DTC | Warm Organic, Quiet Minimal | Playful Pop, Maximalist, Chrome Futurism | Editorial Mono, Bauhaus |
| Law, finance, consulting | Corporate Refined | Big Type, Swiss | Editorial Mono, Heritage |
| Health, clinic, wellness | Wellness Soft | Warm Organic | Quiet Minimal, Swiss |
| Photographer, artist | Gallery Index | Dark Cinematic, Editorial Luxe | Zine, Big Type |
| Agency, studio, media | Studio Agency | Big Type, Neo-Brutalist | Editorial Mono, Swiss |
| Architecture, interiors, real estate | Architectural | Editorial Luxe | Bauhaus, Quiet Minimal |
| Startup, SaaS, dev tools | Tech Precision | Big Type, Neo-Brutalist | Editorial Mono, Chrome Futurism |
| Gym, sport, fitness | Sport / Kinetic | Big Type, Neo-Brutalist | Swiss, Retro Print |
| Events, music, culture | Zine, Retro Print | Maximalist, Big Type | Dark Cinematic, Bauhaus |
| Kids, education, family | Playful Pop | Maximalist | Bauhaus, Local & Friendly |
| Non-profit, institution, museum | Swiss, Heritage | Big Type | Bauhaus, Editorial Mono |
| Beauty, fashion | Editorial Luxe | Chrome Futurism | Quiet Minimal, Zine |

## Mixing two styles

A mix works when each style owns different layers. Decide ownership explicitly and write it into DESIGN.md:

| Layer | Owner options |
|---|---|
| **Type** (display + body faces, scale, case) | one style only |
| **Color** (palette, proportion) | one style only |
| **Layout** (grid, composition, density) | one style only |
| **Surface** (radius, borders, shadows, texture) | usually follows the layout owner |
| **Motion** | usually follows the type owner |
| **Voice** | the brand, then the type owner |

Example: "Editorial Luxe type with Quiet Minimal colour and layout" = Cormorant + Manrope at Editorial scale, rice-paper palette, Japandi spacing and small image crops.

**Mixes that work:** Swiss layout + Big Type type (Lynkwell) · Editorial Luxe type + Wellness Soft colour (Aurelle) · Retro Print colour + Swiss layout · Heritage type + Quiet Minimal layout · Tech Precision layout + Editorial Mono type · Local & Friendly layout + Craft colour · Architectural layout + Gallery Index navigation · Bauhaus colour + Playful Pop type.

**Mixes that clash** (avoid or need a strong reason): Neo-Brutalist + Editorial Luxe (raw vs refined, one always looks like a mistake) · Maximalist + Quiet Minimal (cancels out) · Dark Cinematic + Playful Pop · Heritage + Chrome Futurism · Zine + Corporate Refined · any two styles that both want to own colour (Maximalist, Bauhaus, Playful Pop, Retro Print) · anything + neon.

## Requests that name a style loosely

"Minimal" → Quiet Minimal or Swiss (ask which: warm and slow, or exact and dense). "Brutalist" → Neo-Brutalist. "Luxury" → Editorial Luxe. "Retro" → Retro Print, Heritage or Chrome Futurism (ask which decade). "Techy/futuristic/modern/bold" → see `references/ai-tells.md` → Translating vague briefs; never neon.
