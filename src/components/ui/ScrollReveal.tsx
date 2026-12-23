"use client";

import { useAnimate } from "framer-motion/mini";
import { useEffect, type ReactNode } from "react";

export function ScrollReveal({ children, delay = 0, className }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || scope.current.closest("main[data-theme],main[data-location='gallery_page'],main[data-location='contact_page'],section:not(:first-of-type)")) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!reduced.matches) animate(entry.target, {
        transform: ["translateY(12px)", "translateY(0px)"],
      }, { duration: 0.45, delay, ease: "easeOut" });
    });
    observer.observe(scope.current);
    return () => observer.disconnect();
  }, [scope, animate, delay]);
  return <div ref={scope} className={`reveal ${className ?? ""}`}>{children}</div>;
}
