"use client";

import { useEffect, useRef } from "react";
import { DURATION, REDUCED_MOTION_QUERY, formatCountValue } from "@/lib/motion";
import s from "./motion.module.css";

export interface CountUpProps {
  value: number;
  /** Prefix with ₹ and use Indian digit grouping. */
  currency?: boolean;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Counts up once when scrolled into view while keeping the final value
 * readable in SSR HTML for crawlers, no-JS visitors, and reduced-motion users.
 */
export function CountUp({
  value,
  currency = false,
  prefix,
  suffix,
  durationMs = DURATION.countMs,
  className = "",
}: CountUpProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const finalText = formatCountValue(value, { currency, prefix, suffix });

  useEffect(() => {
    const wrap = wrapRef.current;
    const live = liveRef.current;
    if (!wrap || !live) return;

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    if (reduced.matches || !Number.isFinite(value) || value <= 0) return;

    let done = false;
    let rafId = 0;

    const finish = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      delete wrap.dataset.counting;
      live.textContent = finalText;
    };

    const start = () => {
      if (done || reduced.matches) return;
      done = true;
      const begin = performance.now();
      wrap.dataset.counting = "true";
      live.textContent = formatCountValue(0, { currency, prefix, suffix });

      const tick = (now: number) => {
        const p = Math.min(1, (now - begin) / durationMs);
        const eased = 1 - (1 - p) ** 3;
        live.textContent = formatCountValue(value * eased, { currency, prefix, suffix });
        if (p < 1 && !document.hidden && !reduced.matches) {
          rafId = requestAnimationFrame(tick);
        } else {
          finish();
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
      },
      { threshold: 0.3 },
    );
    observer.observe(wrap);

    const onVisibility = () => {
      if (document.hidden && rafId) finish();
    };
    const onMotion = () => {
      if (reduced.matches) finish();
    };
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", onMotion);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onMotion);
      if (rafId) cancelAnimationFrame(rafId);
      delete wrap.dataset.counting;
    };
  }, [value, currency, prefix, suffix, durationMs, finalText]);

  return (
    <span ref={wrapRef} className={`${s.countWrap} ${className}`.trim()}>
      <span className={s.countFinal}>{finalText}</span>
      <span ref={liveRef} className={s.countLive} aria-hidden="true">
        {finalText}
      </span>
    </span>
  );
}
