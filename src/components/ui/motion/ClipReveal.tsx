"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { DURATION, REDUCED_MOTION_QUERY, VIEWPORT } from "@/lib/motion";
import s from "./motion.module.css";

export type ClipDirection = "up" | "down" | "left" | "right";

const CLIP_FROM: Record<ClipDirection, string> = {
  up: "inset(100% 0 0 0)",
  down: "inset(0 0 100% 0)",
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
};

export interface ClipRevealProps {
  children: ReactNode;
  from?: ClipDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

/** Clip-path wipe reveal for images and framed media (runs once, SSR-safe). */
export function ClipReveal({
  children,
  from = "up",
  delay = 0,
  duration = DURATION.slow,
  className = "",
}: ClipRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    const show = () => {
      inner.dataset.shown = "true";
      delete inner.dataset.armed;
    };

    if (reduced.matches || outer.getBoundingClientRect().top < window.innerHeight - 16) {
      show();
      return;
    }

    inner.dataset.armed = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        show();
      },
      { threshold: VIEWPORT.threshold, rootMargin: VIEWPORT.rootMargin },
    );
    observer.observe(outer);

    const onMotionChange = () => {
      if (reduced.matches) {
        observer.disconnect();
        show();
      }
    };
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  const style = {
    "--clip-from": CLIP_FROM[from],
    "--clip-delay": `${Math.round(delay * 1000)}ms`,
    "--clip-dur": `${Math.round(duration * 1000)}ms`,
  } as CSSProperties;

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className={`${s.clip} h-full w-full`} style={style}>
        {children}
      </div>
    </div>
  );
}
