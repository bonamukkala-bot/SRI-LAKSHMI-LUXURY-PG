"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Sunrise } from "lucide-react";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import s from "./HomeSections.module.css";

const MEAL_ICONS = [Sunrise, Sun, Moon];

export interface DayScene {
  time: string;
  label: string;
}

/**
 * Single scroll-pinned storytelling band on desktop (lg+) stepping through the
 * existing meals from site.dayInLife. Degrades cleanly to a vertical timeline
 * on phones, tablets, and reduced motion.
 */
export function DayInLifeClient({
  heading,
  scenes,
}: {
  heading: string;
  scenes: DayScene[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!desktop.matches) {
        setActiveIndex(0);
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      setActiveIndex(Math.floor(progress * scenes.length));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    desktop.addEventListener("change", schedule);
    mql.addEventListener("change", schedule);
    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", schedule);
      mql.removeEventListener("change", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scenes.length]);

  const ActiveIcon = MEAL_ICONS[activeIndex] ?? Sunrise;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-12">
        <h2 className="text-center text-brand [overflow-wrap:anywhere]">{heading}</h2>
      </div>

      {/* Desktop pinned storytelling band (single pinned section on site) */}
      <div ref={trackRef} className={s.pinTrack} style={{ "--scenes": scenes.length } as React.CSSProperties}>
        <div className={s.pinSticky}>
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className={s.pinRail}>
              {scenes.map((scene, i) => {
                const Icon = MEAL_ICONS[i] ?? Sunrise;
                const active = i === activeIndex;
                return (
                  <div
                    key={scene.time}
                    data-active={active}
                    className={s.pinStep}
                  >
                    <span className={s.pinStepIcon} aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className={s.pinStepText}>
                      <span className={s.pinStepTitle}>{scene.time}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={s.pinStage}>
              <div key={activeIndex} className={s.pinScene}>
                <span className={s.pinBadge} aria-hidden="true">
                  <ActiveIcon size={28} strokeWidth={1.8} />
                </span>
                <p className={s.pinKicker}>{scenes[activeIndex].time}</p>
                <p className={s.pinDishes}>{scenes[activeIndex].label}</p>
              </div>
              <div className={s.pinDots} aria-hidden="true">
                {scenes.map((_, i) => (
                  <span key={i} data-active={i === activeIndex} className={s.pinDot} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet / reduced-motion clean vertical timeline */}
      <div className={s.timelineFallback}>
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-12">
          <ol className="relative mt-10 flex flex-col">
            {scenes.map(({ time, label }, i) => (
              <li key={time} className="relative flex items-baseline gap-4 pb-7 pl-7 last:pb-0">
                {i < scenes.length - 1 && (
                  <span
                    aria-hidden
                    className="timeline-line absolute left-2 top-3 h-full w-px origin-top bg-brand/60"
                  />
                )}
                <span
                  aria-hidden
                  className="absolute left-2 top-3 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-accent-soft"
                />
                <span className="min-w-20 text-sm font-bold text-brand">{time}</span>
                <span className="block text-balance font-heading text-lg leading-snug">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
