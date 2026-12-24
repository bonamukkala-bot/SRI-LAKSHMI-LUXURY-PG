"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import s from "./motion.module.css";

/**
 * Plays a quick (240ms) opacity + slight rise transition on client-side route
 * changes while skipping the initial SSR load so LCP is never delayed.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const firstPath = useRef(pathname);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || pathname === firstPath.current) return;
    const previous = firstPath.current;
    firstPath.current = pathname;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const from = previous.match(/\/(mens|womens)-pg\/?$/)?.[1];
    if (from && el.querySelector("main[data-theme]")) {
      const curtain = document.createElement("div");
      curtain.dataset.theme = from;
      curtain.className = s.themeFade;
      curtain.setAttribute("aria-hidden", "true");
      el.append(curtain);
      const fade = curtain.animate([{ opacity: .65 }, { opacity: 0 }], 240);
      fade.onfinish = () => curtain.remove();
      return () => { fade.cancel(); curtain.remove(); };
    }
    el.classList.remove(s.pageEnter);
    void el.offsetWidth;
    el.classList.add(s.pageEnter);
  }, [pathname]);

  return (
    <div ref={wrapperRef} className={s.pageTransition}>
      {children}
    </div>
  );
}
