"use client";

import { useEffect, type RefObject } from "react";
import { useScroll, useTransform } from "framer-motion";
import { FINE_POINTER_QUERY } from "@/lib/motion";

// One desktop timeline. Cards stay in normal flow, including on restored scroll positions.
export function HeroTravel({ target }: { target: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const travel = useTransform(scrollYProgress, [0, .68], [1, 0]);
  useEffect(() => {
    const hero = target.current!;
    const title = hero.querySelector("h1")!;
    const layer = hero.querySelector<HTMLElement>("[data-facades]")!;
    const cards = document.querySelectorAll<HTMLElement>("[data-arrival]");
    const pointer = matchMedia(FINE_POINTER_QUERY);
    function render(value: number) {
      title.style.transform = "scale(" + (.93 + .07 * value) + ")";
      title.style.opacity = String(Math.max(.08, value * 1.5 - .3));
      layer.style.setProperty("--depth", (1 - value) * 48 + "px");
      cards.forEach((card, i) => {
        card.style.transform = "translateX(" + value * (i ? 22 : -22) + "%)";
      });
    }
    function follow(event: PointerEvent) {
      if (!pointer.matches || event.pointerType !== "mouse") return;
      layer.style.setProperty("--pan", (event.clientX / innerWidth - .5) * 18 + "px");
    }
    function reset() { layer.style.removeProperty("--pan"); }
    const unsubscribe = travel.on("change", render);
    render(travel.get());
    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", reset);
    return () => {
      unsubscribe();
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", reset);
      reset();
      layer.style.removeProperty("--depth");
      title.style.removeProperty("transform");
      title.style.removeProperty("opacity");
      cards.forEach(card => card.style.removeProperty("transform"));
    };
  }, [target, travel]);
  return null;
}
