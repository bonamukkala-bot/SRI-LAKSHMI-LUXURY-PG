"use client";

import { useEffect, useState } from "react";

/** Standard editorial easing curves ("settling in", not bouncing). */
export const EASE = {
  /** Primary entrance curve: confident start, long calm settle. */
  settle: [0.2, 0.75, 0.25, 1] as const,
  /** Soft deceleration for hovers, drawers, and overlays. */
  soft: [0.22, 1, 0.36, 1] as const,
  /** Symmetric curve for cross-fades and state switches. */
  balanced: [0.4, 0, 0.2, 1] as const,
  /** CSS strings mirroring the tuples above. */
  cssSettle: "cubic-bezier(0.2, 0.75, 0.25, 1)",
  cssSoft: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

/** Standard durations in seconds (Framer Motion) and milliseconds (CSS/rAF). */
export const DURATION = {
  fast: 0.2,
  route: 0.24,
  base: 0.48,
  slow: 0.68,
  countMs: 760,
} as const;

export const STAGGER = {
  tight: 0.05,
  base: 0.075,
  relaxed: 0.11,
} as const;

export const SPRING = {
  magnetic: { stiffness: 260, damping: 22, mass: 0.6 },
  gentle: { stiffness: 180, damping: 26, mass: 0.9 },
} as const;

export const VIEWPORT = {
  once: true,
  threshold: 0.12,
  rootMargin: "0px 0px -24px 0px",
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_QUERY =
  "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function useMediaFlag(query: string, initial = false) {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setMatches(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

/** Reactive helper respecting prefers-reduced-motion. Defaults to false on SSR so markup stays intact. */
export function useMotionReduced() {
  return useMediaFlag(REDUCED_MOTION_QUERY, false);
}

/** True only on desktop fine-pointer devices when reduced motion is off. */
export function useFinePointer() {
  return useMediaFlag(FINE_POINTER_QUERY, false);
}

/** Format numbers using Indian digit grouping, optionally prefixed with ₹. */
export function formatCountValue(
  value: number,
  options: { currency?: boolean; prefix?: string; suffix?: string } = {},
) {
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString("en-IN");
  const lead = options.prefix ?? (options.currency ? "₹" : "");
  const tail = options.suffix ?? "";
  return `${lead}${formatted}${tail}`;
}
