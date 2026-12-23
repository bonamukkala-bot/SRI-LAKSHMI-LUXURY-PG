"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { DURATION, REDUCED_MOTION_QUERY, STAGGER, VIEWPORT } from "@/lib/motion";
import s from "./motion.module.css";

export interface StaggerProps {
  children: ReactNode;
  /** Delay between direct children in seconds. */
  step?: number;
  /** Initial delay before first child in seconds. */
  delay?: number;
  /** Duration per child in seconds. */
  duration?: number;
  className?: string;
}

export function Stagger({
  children,
  step = STAGGER.base,
  delay = 0,
  duration = DURATION.base,
  className = "",
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    [...el.children].forEach((child, i) => {
      if (child instanceof HTMLElement) {
        child.style.setProperty("--stagger-i", String(Math.min(i, 12)));
      }
    });

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const show = () => {
      el.dataset.shown = "true";
      delete el.dataset.armed;
    };

    if (reduced.matches || el.getBoundingClientRect().top < window.innerHeight - 16) {
      show();
      return;
    }

    el.dataset.armed = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        show();
      },
      { threshold: VIEWPORT.threshold, rootMargin: VIEWPORT.rootMargin },
    );
    observer.observe(el);

    const onMotionChange = () => {
      if (reduced.matches) {
        observer.disconnect();
        show();
      }
    };
    const onFocusIn = () => show();
    el.addEventListener("focusin", onFocusIn, { once: true });
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      el.removeEventListener("focusin", onFocusIn);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, [children]);

  const style = {
    "--stagger-step": `${Math.round(step * 1000)}ms`,
    "--stagger-delay": `${Math.round(delay * 1000)}ms`,
    "--stagger-dur": `${Math.round(duration * 1000)}ms`,
  } as CSSProperties;

  return (
    <div ref={ref} className={`${s.stagger} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
