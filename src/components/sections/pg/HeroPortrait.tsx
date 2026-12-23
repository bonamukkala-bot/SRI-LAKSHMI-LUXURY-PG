"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryImage } from "@/lib/types";
import { money } from "@/data/pg";
import s from "./PgHero.module.css";

type Props = { asset?: GalleryImage["card"]; alt: string; price: number; start: string; monthly: string };

export function HeroPortrait({ asset, alt, price, start, monthly }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = frame.current!;
    const hero = box.closest("section")!;
    const number = amount.current!;
    const desktop = matchMedia("(min-width: 769px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    let counted = false;
    let raf = 0;
    function reset() {
      box.style.removeProperty("transform");
      box.style.removeProperty("--glare");
    }
    function tilt(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const rect = box.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      box.style.transform = `perspective(950px) rotateX(${-y * 7}deg) rotateY(${x * 8}deg)`;
      box.style.setProperty("--glare", `${x * 70}%`);
    }
    function update() {
      const active = visible && !document.hidden;
      hero.dataset.paused = String(!active);
      if (active && desktop.matches) {
        box.addEventListener("pointermove", tilt);
        box.addEventListener("pointerleave", reset);
        if (counted) return;
        counted = true;
        const begin = performance.now();
        function tick(now: number) {
          const p = Math.min(1, Math.max(0, (now - begin) / 1050));
          number.textContent = money(Math.round(price * (1 - (1 - p) ** 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        }
        raf = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(raf);
        number.textContent = money(price);
        box.removeEventListener("pointermove", tilt);
        box.removeEventListener("pointerleave", reset);
        reset();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", update);
    desktop.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      desktop.removeEventListener("change", update);
      visible = false;
      update();
    };
  }, [price]);

  return (
    <div className={s.portrait} ref={frame}>
      {asset && <div className={s.arch}>
        <Image {...asset} alt={alt} preload fetchPriority="high" placeholder="blur"
          sizes="(min-width: 1152px) 448px, (min-width: 768px) 39vw, (min-width: 500px) 430px, 86vw" />
      </div>}
      <div className={s.float}>
        <div className={s.price}>
          <p>{start}</p>
          <strong><span>{money(price)}</span><span aria-hidden ref={amount}>{money(price)}</span></strong>{monthly}
        </div>
      </div>
    </div>
  );
}
