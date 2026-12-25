# Motion System (`DESIGN-MOTION.md`)

Shared motion for **Sri Lakshmi PGs**.

## Tokens (`src/lib/motion.ts` & `src/app/globals.css`)

| Token | Value | Purpose |
| --- | --- | --- |
| `EASE.settle` / `--ease-settle` | `cubic-bezier(0.2, 0.75, 0.25, 1)` | Primary entrances and masked text reveals |
| `EASE.soft` / `--ease-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hovers, drawers, wipes, route transitions |
| `EASE.balanced` | `cubic-bezier(0.4, 0, 0.2, 1)` | Cross-fades and symmetric state changes |
| `DURATION.fast` / `--dur-fast` | `0.2s` (`200ms`) | Press, color, and hover feedback |
| `DURATION.route` | `0.24s` (`240ms`) | Client-side route fade + rise (under 300ms) |
| `DURATION.base` / `--dur-base` | `0.48s` (`480ms`) | Standard section and card reveals |
| `DURATION.slow` / `--dur-slow` | `0.68s` (`680ms`) | Image clip-path wipes |
| `STAGGER` | `tight: 50ms`, `base: 75ms`, `relaxed: 110ms` | Sequential group choreography |
| `SPRING.magnetic` | `{ stiffness: 260, damping: 22, mass: 0.6 }` | Optional Framer Motion springs |
| `VIEWPORT` | `{ once: true, threshold: 0.12, rootMargin: "0px 0px -24px 0px" }` | Once-only scroll triggers |

Reactive helpers in `src/lib/motion.ts`:
- `useMotionReduced()` — listens to `(prefers-reduced-motion: reduce)`.
- `useFinePointer()` — true only on `(min-width: 768px) and (hover: hover) and (pointer: fine)` with reduced motion off.
- `formatCountValue(value, { currency, prefix, suffix })` — Indian digit formatting (`en-IN`), optional `₹` prefix.

## Primitives (`src/components/ui/motion/`)

- **`Reveal`**: Once-only `IntersectionObserver` reveal with `variant="fade" | "rise" | "words" | "lines"`. Never hides SSR markup; only arms below-the-fold elements on the client when motion is allowed.
- **`Stagger`**: Sets sequential `--stagger-i` delays on direct children for calm, reading-order entrances.
- **`Parallax`**: Lightweight scroll-linked `translate3d` offset driven by `IntersectionObserver` + passive `rAF` (zero Framer Motion bundle). Disabled below `1024px` and under `prefers-reduced-motion`.
- **`MagneticButton`**: Subtle pointer-pull wrapper active only on desktop fine-pointer devices (`useFinePointer`).
- **`CountUp`**: Counts up once on scroll into view using `requestAnimationFrame` with cubic ease-out. Keeps the real formatted value visible in SSR HTML and reserves exact width (0 CLS).
- **`ClipReveal`**: `clip-path` wipe reveal (`from="up" | "down" | "left" | "right"`) observing an unclipped outer wrapper so `IntersectionObserver` always fires cleanly.
- **`CustomCursor`**: Subtle desktop-only accent dot + trailing ring that expands over interactive controls. Hidden on touch, `< 768px`, and reduced motion.
- **`PageTransition`**: Quick `240ms` opacity + `8px` rise on client-side route navigation. Skips initial SSR mount to avoid delaying first paint.

The ScrollProgress component lives in `SmoothScroll.tsx` (`.scroll-tools > span`). `ScrollReveal.tsx` now delegates to `Reveal` with `respectSectionScope` so existing sections continue working without double-animation.

## Guardrails

1. **Animate only `transform`, `opacity`, and `clip-path`** (no layout property transitions, no heavy libraries).
2. **SSR & crawler safe**: No element is rendered hidden by CSS before client JS arms it; `<noscript>` / `(scripting: none)` displays final states immediately.
3. **Reduced motion**: `@media (prefers-reduced-motion: reduce)` shows final values/states with zero parallax, cursor, magnetic pull, or looping motion.
4. **Pointer & mobile**: Custom cursor, magnetic pull, and tilt run only on `(hover: hover) and (pointer: fine)` at `>= 768px`.
5. **Keyboard & focus**: `:focus-visible` uses a clear 3px accent outline with offset and contrast halo; `focusin` immediately reveals any armed element.
6. **Telugu safety**: `overflow-wrap: anywhere`, relaxed line height, and unclipped word masks preserve legibility at `360px`.

## Chrome and scroll ownership

SmoothScroll loads Lenis for fine pointers with motion enabled. Touch input and reduced motion use native scrolling. The desktop return button appears after 1.5 viewport heights. The menu, lightbox and chat share pauseScroll and resumeScroll. ScrollProgress measures the document after resize. The header retracts independently of the PG tabs. Keyboard focus restores the header. The primary navigation line follows hover and focus, and the drawer staggers links.

TiltCard maps pointer position to at most two degrees of rotation per axis. Parallax multiplies its offset by speed so layers can travel at different rates. Both preserve the original flow dimensions.

## Home page

HeroTravel loads Framer Motion on screens at least 1024px wide when motion is allowed. useScroll tracks the hero. useTransform maps its first 68% of travel to the headline opacity and scale, background depth and opposing card translations. The cards stay in normal flow, with no pinned spacer. Mouse movement adds a small lateral offset. The narrow layout uses a single static WebP. The photo cards combine a reveal, a cropped zoom, parallax and pointer tilt on separate elements.

Facilities observes cards, rows and SVG icons independently. The pin ring runs only while the pin is visible. The filter count starts with the server value and animates once. Form feedback uses the existing WhatsApp opening label. It indicates a handoff and makes no claim that a message was sent. The final band and footer reveal once, including the decorative wordmark.

## Hostel pages

The desktop building entrance uses a shrinking cover and slow zoom. A full-screen clip or filter is unnecessary. Both hostel pages share the same title mask and chip order. The switch fades the outgoing accent for 240ms. SectionNav owns the reading position, progress fill and tab indicator. The room cards retain their individual counters, illustration reveals and tilt. Amenities use icon feedback. Meal panels overlap for a 200ms crossfade and multi-photo dishes stop cycling outside the viewport. The masonry gallery keeps captions with their buttons and opens the keyboard-operated dialog.

Commute distances remain estimates. Only a route marked distanceVerified in the PG data gets a line drawing animation. Existing illustrations, distances and directions remain visible. FAQ panels use their existing grid expansion and rotating plus. Suppressing motion leaves controls operable.

## Other pages and testing

PageIntro shares the word mask across supporting pages. The 404 key rotates once. Chat runs the launcher pulse for ten seconds and records the teaser when shown. The mobile action bar reserves space under the launcher and teaser. The desktop progress button stays out of the mobile tab order.

Check both languages with reduced motion enabled and disabled. Test keyboard focus across the menu, food tabs, FAQ, inquiry form, lightbox and chat. Verify body scrolling resumes on Escape. Check all five viewport widths, including the static wrapping amenity list. Run Lighthouse mobile against the exported pages with HTTP compression and report LCP and CLS alongside the scores.

## Brand intro ("Welcome home")

- **`src/components/ui/LotusMark.tsx`**: Original, symmetric 5-petal line-art lotus SVG using `currentColor`, with optional `draw` prop marking strokes (`pathLength={1}`) for `stroke-dashoffset` draw-on animations.
- **`src/components/intro/BrandIntro.tsx` & `BrandIntro.module.css`**: Client-only overlay rendered once via `SiteLayout` using `useAnimate` from `framer-motion/mini` (`transform`, `opacity`, and `strokeDashoffset` only — zero video, Lottie, new libraries, or full-screen blur filters).
  - **Tokens**: Uses `--cream`, `--brand`, `--gold`, and `--light-gold` exposed from `src/data/brand.ts` on `<html>` in `SiteLayout.tsx`.
  - **Timing & readiness gate**:
    - Fixed minimum total duration of **`1.5s`** even when the page is ready sooner (split begins at `0.9s`, finishes at `1.5s`).
    - If `document.fonts.ready` or the hero `<img>` is not ready at `0.9s`, holds until ready or **`2.4s` max**, then splits (`3.0s` hard total cap).
    - Visible `"Skip"` button fades in at **`0.2s`**. Clicking `"Skip"`, pressing `Escape`, or clicking/tapping anywhere triggers a quick `0.24s` exit split.
  - **Triggers & skips**: Plays once per browser session on first load of `/` or `/te/` (`sessionStorage` inside `try/catch` plus a module-level fallback). Never plays on route changes or direct landings on PG/supporting pages. Skipped automatically for `prefers-reduced-motion: reduce`, URL hashes (`#section`), and arrivals from the chatbot (`?from=chatbot` or internal chatbot link click).
  - **SSR & LCP safety**: Renders `null` on SSR and when JavaScript is disabled. All real page content, text, metadata, and JSON-LD are already in the HTML underneath with zero layout shift.
  - **Scroll ownership**: Calls `pauseScroll()` while playing and `resumeScroll()` on completion, skip, or unmount.
  - **Sequence**:
    1. **`0.0s → 0.5s`**: Warm cream (`--cream`) split panels with CSS grain draw `LotusMark` on in thin gold (`strokeDashoffset` `1 → 0`), framed by a soft blooming radial gold glow.
    2. **`0.3s → 1.0s`**: Masked `"Sri Lakshmi"` wordmark rises in `--brand` green while greeting cycles `"స్వాగతం"`, `"स्वागत"`, `"Welcome"` (`~0.2s` each, ending on the active toggle language; Telugu marked for native-speaker review and given generous line-height so it never clips).
    3. **`0.9s → 1.5s`** (up to `3.0s` max if waiting on fonts/hero image): Panels slide apart horizontally with a **thin vertical line of light** between them, firing `sl:intro-split` to start the hero entrance in `HomeHeroClient.tsx` at the exact same moment.
  - **Accessibility**: Decorative stage is `aria-hidden="true"` with no `role="dialog"` and no focus trap. The keyboard-reachable **Skip** button sits outside the `aria-hidden` subtree.
  - **Testing override**: Append `?intro=1` to any URL (for example `/?intro=1` or `/te/?intro=1#section`) to replay the intro on every load, ignoring `sessionStorage` and URL hashes. It does not consume the normal session flag, and `prefers-reduced-motion: reduce` users still skip it.
- **Women's card ribbon**: Controlled via `homeRibbons.womens` (`enabled`, `label`) in `src/data/site.ts`. Set `enabled: false` to remove `"Now open: Women's Hostel"` cleanly without touching component code.
