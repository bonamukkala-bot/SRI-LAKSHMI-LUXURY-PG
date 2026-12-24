"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { FoodItem } from "@/data/food";
import s from "./FoodMenu.module.css";

const sizes = "(min-width: 1152px) 249px, (min-width: 1024px) calc(25vw - 39px), (min-width: 768px) calc(33.33vw - 45.33px), (min-width: 640px) calc(50vw - 54px), calc(50vw - 26px)";

export function FoodCard({ item, delay, children }: { item: FoodItem; delay: number; children: ReactNode }) {
  const card = useRef<HTMLLIElement>(null);
  const [index, setIndex] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const photos = item.images.filter(photo => !failed.includes(photo.src));
  const multiple = photos.length > 1;

  useEffect(() => {
    if (!multiple) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(card.current!);
    function sync() {
      const active = visible && !motion.matches && !document.hidden;
      setEnabled(active);
      if (!active) setIndex(0);
    }
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [multiple]);

  useEffect(() => {
    if (!multiple || !enabled || hover || focus) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % photos.length), 3500);
    return () => window.clearInterval(timer);
  }, [multiple, enabled, hover, focus, photos.length]);

  return (
    <li ref={card} style={{ animationDelay: delay + "ms" }} tabIndex={multiple ? 0 : undefined}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
      <div className={s.photo} data-cycle={multiple} data-running={enabled}>
        {!photos.length && <span>{item.name}</span>}
        {photos.map(({ src, alt }, i) => (
          <Image key={src} src={src} alt={alt} fill sizes={sizes}
            aria-hidden={i !== index} loading="lazy"
            onError={() => { setIndex(0); setFailed(list => [...list, src]); }} />
        ))}
      </div>
      {children}
    </li>
  );
}
