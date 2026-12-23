# Motion System (`DESIGN-MOTION.md`)

Shared creative motion foundation for **Sri Lakshmi PGs** ("settling in" rather than showing off).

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
- **`Parallax`**: Lightweight scroll-linked `translate3d` offset driven by `IntersectionObserver` + passive `rAF` (zero Framer Motion bundle). Disabled below `768px` and under `prefers-reduced-motion`.
- **`MagneticButton`**: Subtle pointer-pull wrapper active only on desktop fine-pointer devices (`useFinePointer`).
- **`CountUp`**: Counts up once on scroll into view using `requestAnimationFrame` with cubic ease-out. Keeps the real formatted value visible in SSR HTML and reserves exact width (0 CLS).
- **`ClipReveal`**: `clip-path` wipe reveal (`from="up" | "down" | "left" | "right"`) observing an unclipped outer wrapper so `IntersectionObserver` always fires cleanly.
- **`CustomCursor`**: Subtle desktop-only accent dot + trailing ring that expands over interactive controls. Hidden on touch, `< 768px`, and reduced motion.
- **`PageTransition`**: Quick `240ms` opacity + `8px` rise on client-side route navigation. Skips initial SSR mount so LCP is untouched.

Existing slim top scroll progress bar stays in `SmoothScroll.tsx` (`.scroll-tools > span`). `ScrollReveal.tsx` now delegates to `Reveal` with `respectSectionScope` so existing sections continue working without double-animation.

## Guardrails

1. **Animate only `transform`, `opacity`, and `clip-path`** (no layout property transitions, no heavy libraries).
2. **SSR & crawler safe**: No element is rendered hidden by CSS before client JS arms it; `<noscript>` / `(scripting: none)` displays final states immediately.
3. **Reduced motion**: `@media (prefers-reduced-motion: reduce)` shows final values/states with zero parallax, cursor, magnetic pull, or looping motion.
4. **Pointer & mobile**: Custom cursor, magnetic pull, and tilt run only on `(hover: hover) and (pointer: fine)` at `>= 768px`.
5. **Keyboard & focus**: `:focus-visible` uses a clear 3px accent outline with offset and contrast halo; `focusin` immediately reveals any armed element.
6. **Telugu safety**: `overflow-wrap: anywhere`, relaxed line height, and unclipped word masks preserve legibility at `360px`.
