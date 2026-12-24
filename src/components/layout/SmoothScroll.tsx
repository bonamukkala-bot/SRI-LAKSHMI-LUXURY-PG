"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useLanguage } from "../useLanguage";
import { cancelJourney, observeAnchors, scrollToSection } from "./anchorScroll";
import { observeSections } from "./sectionMotion";

import type Lenis from "lenis";

let engine: Lenis | undefined;

function useSmoothWheel() {
  useEffect(() => {
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let disposed = false;
    async function sync() {
      engine?.destroy();
      engine = undefined;
      if (!enabled.matches) return;
      const { default: Lenis } = await import("lenis");
      if (disposed || !enabled.matches || engine) return;
      engine = new Lenis({
        autoRaf: true, lerp: 0.16, allowNestedScroll: true,
        prevent: el => el.tagName === "DIALOG" || el.hasAttribute("data-section-nav"),
      });
      if (document.documentElement.classList.contains("scroll-locked")) engine.stop();
    }
    function interrupt() {
      if (engine?.isScrolling === "smooth" && !engine.isStopped) {
        engine.stop();
        engine.start();
      }
    }
    sync();
    window.addEventListener("pointerdown", interrupt, true);
    window.addEventListener("keydown", interrupt, true);
    enabled.addEventListener("change", sync);
    return () => {
      disposed = true;
      window.removeEventListener("pointerdown", interrupt, true);
      window.removeEventListener("keydown", interrupt, true);
      enabled.removeEventListener("change", sync);
      engine?.destroy();
      engine = undefined;
    };
  }, []);
}

export function pauseScroll() {
  cancelJourney();
  engine?.stop();
  document.documentElement.classList.add("scroll-locked");
}

export function resumeScroll() {
  engine?.start();
  document.documentElement.classList.remove("scroll-locked");
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useSmoothWheel();
  return <>{children}<ScrollProgress /></>;
}

export function ScrollProgress() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const controls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = controls.current!;
    const progress = box.querySelector("span")!;
    const button = box.querySelector("button")!;
    box.dataset.theme = document.querySelector("main")?.dataset.theme ?? "";
    const anchors = observeAnchors();
    const sections = observeSections();
    let max = 1;
    let height = 0;
    let frame = 0;
    function paint() {
      frame = 0;
      const fraction = Math.min(1, Math.max(0, scrollY / max));
      progress.style.transform = `scaleX(${fraction})`;
      box.style.setProperty("--angle", `${fraction * 360}deg`);
      const show = innerWidth >= 768 && scrollY > 1.5 * height;
      if (show !== box.hasAttribute("data-visible")) {
        box.toggleAttribute("data-visible", show);
        button.inert = !show;
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      height = innerHeight;
      max = Math.max(1, document.documentElement.scrollHeight - height);
      schedule();
    }
    // Keep the floating control out of the way of in-page WhatsApp links.
    let collisions: IntersectionObserver;
    function watchLinks() {
      collisions?.disconnect();
      if (innerWidth < 768) return;
      const rect = button.getBoundingClientRect();
      const overlapping = new Set<Element>();
      collisions = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        box.toggleAttribute("data-obstructed", overlapping.size > 0);
      }, { rootMargin: `-${rect.top}px ${rect.right - innerWidth}px ${rect.bottom - innerHeight}px -${rect.left}px` });
      document.querySelectorAll('a[href^="https://wa.me/"],button[data-action="whatsapp"]').forEach(link => collisions.observe(link));
    }
    watchLinks();
    window.addEventListener("resize", watchLinks);
    const size = new ResizeObserver(measure);
    size.observe(document.body);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      size.disconnect();
      collisions?.disconnect();
      window.removeEventListener("resize", watchLinks);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      anchors();
      sections();
    };
  }, [pathname]);

  return (
    <div ref={controls} className="scroll-tools">
      <span aria-hidden />
      <button type="button" inert aria-label={t("Back to top")} onClick={() => {
        if (location.hash) history.pushState(null, "", location.pathname + location.search);
        document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
        scrollToSection(null);
      }}>
        <i aria-hidden /><i aria-hidden />
        <ArrowUp size={19} aria-hidden />
      </button>
    </div>
  );
}
