"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./PgOverview.module.css";

export function OverviewMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current!;
    const card = section.querySelector("aside")!;
    const mouse = matchMedia("(min-width: 768px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      card.style.removeProperty("transform");
      card.style.removeProperty("--spot");
    }
    function move({ clientX, clientY, pointerType }: PointerEvent) {
      if (pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = card.getBoundingClientRect();
        const x = clientX - bounds.left;
        const y = clientY - bounds.top;
        card.style.transform = `perspective(1000px) rotateX(${(0.5 - y / bounds.height) * 4}deg) rotateY(${(x / bounds.width - 0.5) * 4}deg)`;
        card.style.setProperty("--spot", `translate(${x}px,${y}px)`);
      });
    }
    function update() {
      const active = visible && !document.hidden;
      section.dataset.active = String(active);
      if (active && !section.dataset.shown) {
        const words = [...section.querySelectorAll<HTMLElement>("h2 > span")];
        const lines = words.map(word => word.offsetTop);
        const tops = [...new Set(lines)];
        words.forEach((word, i) => word.style.animationDelay = 120 + tops.indexOf(lines[i]) * 95 + "ms");
        section.dataset.shown = "true";
      }
      if (active && mouse.matches) {
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", reset);
      } else {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", reset);
        reset();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(section);
    document.addEventListener("visibilitychange", update);
    mouse.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      mouse.removeEventListener("change", update);
      visible = false;
      update();
    };
  }, []);
  return <section id="overview" ref={ref} className={s.section}>{children}</section>;
}
