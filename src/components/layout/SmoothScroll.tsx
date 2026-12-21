"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

let scroll: Lenis | undefined;
let paused = false;

export function scrollToSection(target: HTMLElement) {
  if (!scroll) {
    target.scrollIntoView();
    return;
  }
  // Account for native scrolling caused by keyboard focus before a link click.
  scroll.resize();
  scroll.scrollTo(target, { duration: 0.65 });
}

export function pauseScroll() {
  paused = true;
  scroll?.stop();
  document.documentElement.classList.add("scroll-locked");
}

export function resumeScroll() {
  paused = false;
  document.documentElement.classList.remove("scroll-locked");
  scroll?.start();
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    if (window.location.hash) return;
    if (scroll) {
      scroll.resize();
      scroll.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotion() {
      scroll?.destroy();
      scroll = undefined;
      if (reduced.matches) return;
      scroll = new Lenis({ autoRaf: true, anchors: true });
      if (paused) scroll.stop();
    }

    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      reduced.removeEventListener("change", syncMotion);
      scroll?.destroy();
      scroll = undefined;
      resumeScroll();
    };
  }, []);

  return children;
}
