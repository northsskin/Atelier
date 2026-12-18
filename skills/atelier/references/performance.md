# Performance

Speed is part of the design: a slow page feels cheap however it looks. Read this for `audit` and before shipping anything with video, 3D or heavy motion.

## 1. Budgets (per page, mobile, 4G)

| Metric | Target |
|---|---|
| LCP | < 2.0s (Lynkwell targets 1.5s) |
| CLS | < 0.05 (both house sites measure 0) |
| INP | < 200ms |
| Initial JS | < 100 KB gzipped for brochure sites; 0 KB is fine |
| Fonts | ≤ 4 files, ≤ 150 KB total |
| Hero image | ≤ 250 KB at 1440 wide |

## 2. Stack choice (from BRIEF.md)

- **≤ 5 pages, no CMS:** plain HTML + modern CSS + a little vanilla JS. Fastest by default; hosts anywhere; easy to hand over.
- **Content-heavy, multi-page, blog, portfolio:** Astro (static output, islands only where needed, built-in image and font handling).
- **Accounts, dashboards, dynamic data, heavy interactivity:** Next.js + Tailwind (server components by default; `next/font`, `next/image`).
- **Motion libraries** (GSAP, Motion, Lenis, three.js) only when the style's motion spec calls for them; import lazily, never above the fold.

## 3. Fonts

Self-host and subset (`typography.md` §7). Preload the one or two files used above the fold. Use metric-matched fallbacks to avoid layout shift on swap. Don't load weights you don't use; variable fonts help only if you use several weights.

## 4. Images

Correct sizes (`srcset`/`sizes` or the framework component), AVIF/WebP, explicit dimensions or `aspect-ratio`, lazy below the fold, `fetchpriority="high"` on the LCP image. No CSS background images for content (they can't be lazy-loaded or prioritised well).

## 5. CSS and JS

- One stylesheet, tokens at the top; no unused framework CSS (Tailwind purges by default).
- No layout-thrashing scroll handlers; use `IntersectionObserver` and CSS scroll-driven animation.
- Third-party scripts (chat widgets, analytics) loaded after interaction or idle; prefer privacy-friendly lightweight analytics.
- Heavy features (3D, maps, video embeds) behind a facade: a static image that loads the real thing on click or when idle, on capable devices only (Lynkwell's 3D never loads on phones).

## 6. Video

Poster image; muted, `playsinline`; 480p and 720p sources with a `media` choice or `<source>` order; `preload="none"` or `metadata` below the fold; no autoplay under reduced motion or `saveData`.

## 7. SEO and sharing basics (part of `audit`)

- `<title>` 50–60 characters, specific: "Hartley Plumbing · Emergency plumber in Bristol".
- `<meta name="description">` 140–160 characters, written like an ad, not keyword soup.
- Open Graph and Twitter tags: `og:title`, `og:description`, `og:image` (1200×630, designed in the style), `og:url`, `og:type`, `twitter:card=summary_large_image`.
- Canonical URL; `robots` correct per environment.
- Structured data where it fits: `LocalBusiness` (with address, hours, phone), `Restaurant` (menu, servesCuisine), `Organization`, `Product`, `FAQPage` only for real FAQs.
- Favicon set (`icon.svg`, 32px PNG, `apple-touch-icon` 180px) designed in the style; `theme-color` matching the ground.
- A real `404` page; `sitemap.xml` and `robots.txt` for multi-page sites.

## 8. Checking

- `node <skill>/scripts/screenshot.mjs <url>` reports CLS, broken images and failed requests.
- Lighthouse (Chrome DevTools or `npx lighthouse <url> --preset=desktop` / mobile) for LCP, CLS, TBT, accessibility, SEO.
- Look at the network panel once: count requests and total weight; anything surprising gets a reason or goes.
