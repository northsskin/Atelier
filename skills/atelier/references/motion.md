# Motion

Motion should explain or reward, never decorate by default. Read this for `animate`, and before adding any scroll effect.

## 1. What deserves motion

In order of value:
1. **State changes** the user caused: menus opening, form steps, toggles, validation. Fast (120–240ms).
2. **The hero entrance**: a short, staged arrival on load (headline, then lead, then actions, then image). Once.
3. **One signature moment** per page: a pinned process scene, a headline that assembles, an image that unmasks. This is often the page's "bold idea".
4. **Feedback on hover/press**: colour, underline, a 2–4px nudge.
5. **Section reveals**: subtle, only for a few key blocks. Many sections should simply be visible.

## 2. Durations and easings

| Use | Duration | Easing |
|---|---|---|
| Hover, press, focus | 120–200ms | `cubic-bezier(0.2, 0, 0, 1)` or `ease-out` |
| Menus, popovers, accordions | 200–320ms | `cubic-bezier(0.22, 0.61, 0.36, 1)` |
| Hero entrance items | 700–1100ms, staggered 60–140ms | `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) |
| Section reveal | 600–900ms | expo-out or `(0.22, 0.61, 0.36, 1)` |
| Image mask / scale settle | 1000–1600ms | `cubic-bezier(0.65, 0, 0.35, 1)` (in-out) |
| Page/route transition | 300–500ms | in-out |

One site, one or two curves. Write them as tokens (`--ease`, `--ease-in-out`, `--dur-fast`, `--dur`, `--dur-slow`). Each style file sets its own values: Quiet Minimal is slow and soft, Sport is fast and sharp, Neo-Brutalist may use `steps()` or near-instant changes.

Avoid: bounce and elastic (except small elements in Playful Pop), linear for UI, durations over 600ms for anything the user is waiting on.

## 3. Properties

Animate `transform` and `opacity` (and `clip-path`, `filter` sparingly). Never animate `width`, `height`, `top`, `left`, `margin` for movement. Use the individual `translate`/`scale`/`rotate` properties so transitions compose. `will-change` only during the animation.

## 4. Reveals that never hide content

The classic failure: content set to `opacity: 0` in CSS, revealed by JS. If JS fails or loads late, the page is blank. Gate the hidden state:

```html
<html class="no-js"> <script>document.documentElement.classList.replace('no-js','js')</script>
```
```css
@media (prefers-reduced-motion: no-preference) {
  .js [data-reveal] { opacity: 0; translate: 0 20px; transition: opacity .8s var(--ease), translate .9s var(--ease); }
  .js [data-reveal].is-in { opacity: 1; translate: 0 0; }
}
```
```js
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
```
Never put `data-reveal` on the hero (it should animate on load with CSS, not wait for an observer) or on above-the-fold content that affects LCP.

## 5. Scroll-driven motion

- Prefer CSS scroll-driven animations where supported (`animation-timeline: view()`), with a static fallback.
- For pinned scenes, use `position: sticky` inside a tall section rather than JS pinning: no layout jump when scripts load, and the content still reads without JS (Lynkwell's process section).
- Use GSAP ScrollTrigger or Motion only when a style's spec calls for choreographed or scrubbed sequences (Studio Agency, Sport/Kinetic, Dark Cinematic). Load them lazily and never above the fold.
- Smooth-scroll libraries (Lenis) only in styles that call for them, never on content-heavy or form-heavy sites, and disabled under reduced motion.
- Never hijack scroll speed or direction for reading content.

## 6. Reduced motion

Always provide it. Under `prefers-reduced-motion: reduce`: no parallax, no autoplay video (show the poster), no scrubbed scenes (show the stages as a plain list), reveals become instant, transitions on state changes may stay but shortened. Test it: `node <skill>/scripts/screenshot.mjs <url> --reduced-motion`.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

## 7. Hero entrance pattern (CSS only)

```css
@media (prefers-reduced-motion: no-preference) {
  .hero [data-in] { animation: rise var(--dur-slow, 1s) var(--ease) both; animation-delay: calc(var(--i, 0) * 90ms + 80ms); }
  .hero__media { animation: settle 1.4s var(--ease) both; }
}
@keyframes rise { from { opacity: 0; translate: 0 24px; } }
@keyframes settle { from { opacity: 0; scale: 1.04; } }
```
Set `--i` per item (`style="--i:1"`). Headlines can animate per line by wrapping each line in a span with `overflow: hidden` and translating the inner span from 100%.

## 8. Motion that reads as AI

Everything fading up on scroll at the same timing; hover `scale(1.05)` on every card; floating blobs drifting; typewriter headlines; counting-up stats (especially fake ones); parallax on every image; cursor followers on sites that aren't creative studios. See `ai-tells.md` → Motion.
