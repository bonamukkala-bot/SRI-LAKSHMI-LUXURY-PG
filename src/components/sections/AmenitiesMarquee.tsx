"use client";

import { useEffect, useRef } from "react";
import {
  AirVent,
  Brush,
  Cctv,
  Droplets,
  Motorbike,
  Shirt,
  Utensils,
  WashingMachine,
  Wifi,
  Zap,
} from "lucide-react";
import s from "./HomeSections.module.css";

const ICONS = {
  AirVent,
  Brush,
  Cctv,
  Droplets,
  Motorbike,
  Shirt,
  Utensils,
  WashingMachine,
  Wifi,
  Zap,
};

export interface MarqueeItem {
  icon: keyof typeof ICONS;
  name: string;
}

/** Thin horizontal marquee of existing amenities; pauses on hover/focus/off-screen, static on reduced motion. */
export function AmenitiesMarquee({ items, label }: { items: MarqueeItem[]; label: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    const sync = () => {
      el.dataset.active = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-label={label}
      data-active="false"
      className={s.marqueeSection}
    >
      <div className={s.marqueeTrack}>
        {[0, 1].map(copy => (
          <ul key={copy} className={s.marqueeList} aria-hidden={copy === 1 || undefined}>
            {items.map(({ icon, name }) => {
              const Icon = ICONS[icon];
              return (
                <li key={`${copy}-${icon}`} className={s.marqueeItem}>
                  <Icon size={16} aria-hidden className={s.marqueeIcon} />
                  <span>{name}</span>
                  <span className={s.marqueeDot} aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
