"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { DURATION, REDUCED_MOTION_QUERY, VIEWPORT } from "@/lib/motion";
import s from "./motion.module.css";

export type RevealVariant = "fade" | "rise" | "words" | "lines";

export interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  /** Delay in seconds before starting the reveal. */
  delay?: number;
  /** Duration in seconds. */
  duration?: number;
  /** Vertical offset in px for rise variant. */
  y?: number;
  /** Per-word or per-line stagger step in seconds. */
  step?: number;
  className?: string;
  /** Skip arming inside sections already orchestrated by sectionMotion. */
  respectSectionScope?: boolean;
}

export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  duration = DURATION.base,
  y = 14,
  step = 0.045,
  className = "",
  respectSectionScope = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      respectSectionScope &&
      el.closest(
        "main[data-theme],main[data-location='gallery_page'],main[data-location='contact_page'],section:not(:first-of-type)",
      )
    ) {
      return;
    }

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const show = () => {
      el.dataset.shown = "true";
      delete el.dataset.armed;
    };

    if (reduced.matches) {
      show();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 16) {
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
  }, [respectSectionScope]);

  const style = {
    "--reveal-delay": `${Math.round(delay * 1000)}ms`,
    "--reveal-dur": `${Math.round(duration * 1000)}ms`,
    "--reveal-y": `${y}px`,
    "--part-step": `${Math.round(step * 1000)}ms`,
  } as CSSProperties;

  let content: ReactNode = children;
  if (variant === "words" && typeof children === "string") {
    const words = children.split(/\s+/).filter(Boolean);
    content = (
      <>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            {i > 0 && " "}
            <span className={s.wordMask}>
              <span className={s.wordInner} style={{ "--part-i": i } as CSSProperties}>
                {word}
              </span>
            </span>
          </span>
        ))}
      </>
    );
  } else if (variant === "lines" && typeof children === "string") {
    const lines = children.split("\n").filter(Boolean);
    content = (
      <>
        {lines.map((line, i) => (
          <span key={`${line}-${i}`} className={s.lineMask}>
            <span className={s.lineInner} style={{ "--part-i": i } as CSSProperties}>
              {line}
            </span>
          </span>
        ))}
      </>
    );
  }

  const Wrapper = variant === "words" || variant === "lines" ? "span" : "div";
  return (
    <Wrapper
      ref={ref}
      data-variant={variant}
      className={`${s.reveal} reveal ${className}`.trim()}
      style={style}
    >
      {content}
    </Wrapper>
  );
}
