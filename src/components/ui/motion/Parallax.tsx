"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { DESKTOP_MOTION_QUERY } from "@/lib/motion";

export interface ParallaxProps {
  children: ReactNode;
  /** Total pixel travel (moves from -offset/2 to +offset/2). */
  offset?: number;
  speed?: number;
  className?: string;
}

/**
 * Lightweight scroll-linked vertical parallax (transform only, zero Framer Motion bundle).
 * Disabled below 1024px and under prefers-reduced-motion.
 */
export function Parallax({ children, offset: distance = 24, speed = 1, className = "" }: ParallaxProps) {
  const offset = distance * speed;
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const mql = window.matchMedia(DESKTOP_MOTION_QUERY);
    let inView = false;
    let rafId = 0;
    let active = false;

    const update = () => {
      rafId = 0;
      if (!active || !inView) return;
      const rect = outer.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = total > 0 ? Math.max(0, Math.min(1, (window.innerHeight - rect.top) / total)) : 0.5;
      const y = (progress - 0.5) * offset;
      inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId && active && inView) rafId = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) schedule();
    });

    const sync = () => {
      const next = mql.matches;
      if (next === active) return;
      active = next;
      if (active) {
        observer.observe(outer);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        schedule();
      } else {
        observer.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        inner.style.transform = "";
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    sync();
    mql.addEventListener("change", sync);

    return () => {
      mql.removeEventListener("change", sync);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [offset]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
