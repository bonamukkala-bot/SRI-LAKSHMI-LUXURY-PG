"use client";

import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Moon,
  Soup,
  Star,
  Sunrise,
  Utensils,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { FoodItem, Meal } from "@/data/food";
import { foodBlurData } from "./foodBlur";
import s from "./FoodMenu.module.css";

const MEAL_ICONS: Record<Meal, typeof Sunrise> = {
  breakfast: Sunrise,
  lunch: Utensils,
  dinner: Moon,
  special: Star,
};

const HOT_DISHES = new Set(["rasam", "chicken-curry", "pappu", "fry-curry", "sambar-rice"]);

export interface FoodMenuClientProps {
  title: string;
  note: string;
  prevLabel: string;
  nextLabel: string;
  meals: Meal[];
  mealLabels: Record<Meal, string>;
  items: FoodItem[];
  credits: ReactNode;
}

export function FoodMenuInteractive({
  title,
  note,
  prevLabel,
  nextLabel,
  meals,
  mealLabels,
  items,
  credits,
}: FoodMenuClientProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const glowWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const dragging = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null);

  const [activeMeal, setActiveMeal] = useState<Meal>(meals[0]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Only show dishes with a verified quality photo in the carousel (excludes poor sambar-rice image).
  const carouselItems = useMemo(
    () => items.filter(item => Boolean(foodBlurData[item.id])),
    [items],
  );

  const activeDishes = useMemo(
    () => items.filter(item => item.meals.includes(activeMeal)),
    [items, activeMeal],
  );

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    const bar = progressRef.current;
    if (!track || !bar) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 1) {
      bar.style.transform = "scaleX(1)";
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const ratio = track.clientWidth / track.scrollWidth;
    const progress = track.scrollLeft / max;
    const filled = Math.max(ratio, Math.min(1, ratio + progress * (1 - ratio)));
    bar.style.transform = `scaleX(${filled.toFixed(4)})`;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < max - 4);
  }, []);

  // Scroll reveal + pause ambient animations when off-screen or hidden tab.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const reveal = () => {
      section.dataset.shown = "true";
      delete section.dataset.armed;
    };

    const rect = section.getBoundingClientRect();
    if (reduced.matches) {
      reveal();
    } else if (rect.top >= window.innerHeight - 24) {
      section.dataset.armed = "true";
    } else {
      reveal();
    }

    const updateActive = () => {
      section.dataset.active = String(inView && !document.hidden && !reduced.matches);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updateActive();
        if (entry.isIntersecting && !section.dataset.shown) reveal();
      },
      { threshold: 0.08 },
    );
    observer.observe(section);

    const onFocusIn = () => {
      if (!section.dataset.shown) reveal();
    };
    const onMotionChange = () => {
      if (reduced.matches) reveal();
      updateActive();
    };

    section.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", updateActive);
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      section.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", updateActive);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  // Slide active pill indicator cleanly inside tablist.
  useEffect(() => {
    const list = tablistRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    const activeTab = list.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!activeTab) return;

    const align = () => {
      const left = activeTab.offsetLeft;
      const width = activeTab.offsetWidth;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${left}px)`;
      list.scrollTo({
        left: left - (list.clientWidth - width) / 2,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    };

    const ro = new ResizeObserver(align);
    ro.observe(list);
    ro.observe(activeTab);
    align();
    return () => ro.disconnect();
  }, [activeMeal]);

  // Keep carousel progress line synced on scroll & resize.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;
    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          updateProgress();
        });
      }
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(track);
    track.addEventListener("scroll", schedule, { passive: true });
    updateProgress();
    return () => {
      ro.disconnect();
      track.removeEventListener("scroll", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [updateProgress]);

  // Desktop cursor glow across carousel wrap (disabled < 768px & touch).
  useEffect(() => {
    const wrap = glowWrapRef.current;
    if (!wrap) return;
    const desktopPointer = matchMedia(
      "(min-width: 768px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let cleanup: (() => void) | null = null;

    const bind = () => {
      cleanup?.();
      cleanup = null;
      wrap.style.removeProperty("--glow");
      if (!desktopPointer.matches) return;
      let rafId = 0;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const r = wrap.getBoundingClientRect();
          wrap.style.setProperty("--glow", `translate(${(e.clientX - r.left).toFixed(1)}px, ${(e.clientY - r.top).toFixed(1)}px)`);
        });
      };
      const onLeave = () => {
        if (rafId) cancelAnimationFrame(rafId);
        wrap.style.removeProperty("--glow");
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      cleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        wrap.style.removeProperty("--glow");
      };
    };

    bind();
    desktopPointer.addEventListener("change", bind);
    return () => {
      desktopPointer.removeEventListener("change", bind);
      cleanup?.();
    };
  }, []);

  const selectMeal = useCallback(
    (meal: Meal) => {
      setActiveMeal(meal);
      const track = trackRef.current;
      if (!track) return;
      const firstMatch = track.querySelector<HTMLElement>(`[data-meals~="${meal}"]`);
      if (!firstMatch) return;
      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
      track.scrollTo({ left: Math.max(0, firstMatch.offsetLeft - 8), behavior });
    },
    [],
  );

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % meals.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + meals.length) % meals.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = meals.length - 1;
    if (nextIndex < 0) return;
    e.preventDefault();
    const nextMeal = meals[nextIndex];
    selectMeal(nextMeal);
    tablistRef.current?.querySelector<HTMLButtonElement>(`[data-meal="${nextMeal}"]`)?.focus();
  };

  const scrollStep = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    track.scrollBy({ left: dir * Math.max(240, track.clientWidth * 0.72), behavior });
  };

  // Desktop drag-to-scroll on track.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragging.current = { startX: e.clientX, startScroll: track.scrollLeft, moved: false };
    track.dataset.dragging = "true";
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragging.current;
    const track = trackRef.current;
    if (!state || !track) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 4) state.moved = true;
    track.scrollLeft = state.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!dragging.current || !track) return;
    dragging.current = null;
    delete track.dataset.dragging;
    if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
  };

  return (
    <section id="food" ref={sectionRef} className={s.section} data-active="false">
      <div className={s.bgPattern} aria-hidden="true" />
      <div className={s.bgOrb} aria-hidden="true" />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-12">
        <h2 className={s.headingMask}>
          <span className={s.headingInner}>{title}</span>
        </h2>

        {/* Meal Selector Tabs */}
        <div className={s.tabWrap}>
          <div ref={tablistRef} role="tablist" aria-label={title} className={s.tablist}>
            <span ref={indicatorRef} className={s.tabIndicator} aria-hidden="true" />
            {meals.map((meal, index) => {
              const Icon = MEAL_ICONS[meal];
              const selected = meal === activeMeal;
              return (
                <button
                  key={meal}
                  id={`food-tab-${meal}`}
                  data-meal={meal}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`food-panel-${meal}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectMeal(meal)}
                  onKeyDown={e => onTabKeyDown(e, index)}
                  className={s.tab}
                >
                  <span className={s.tabIcon} aria-hidden="true">
                    <Icon strokeWidth={2} />
                  </span>
                  <span>{mealLabels[meal]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Dish Panel */}
        <div
          id={`food-panel-${activeMeal}`}
          role="tabpanel"
          aria-labelledby={`food-tab-${activeMeal}`}
          className={s.panel}
        >
          <ul key={activeMeal} className={s.dishGrid}>
            {activeDishes.map((item, index) => {
              const blur = foodBlurData[item.id];
              return (
                <li
                  key={item.id}
                  className={s.dishChip}
                  style={{ "--d": index } as CSSProperties}
                >
                  {blur ? (
                    <span className={s.thumbWrap}>
                      <Image
                        src={item.image}
                        alt=""
                        width={56}
                        height={56}
                        sizes="56px"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={blur}
                        className={s.thumbImg}
                      />
                    </span>
                  ) : (
                    <span className={s.iconTile} aria-hidden="true">
                      <Soup size={22} strokeWidth={1.9} />
                    </span>
                  )}
                  <span className={s.dishMeta}>
                    <span className={s.dishName}>{item.name}</span>
                    {item.meals.length > 1 && (
                      <span className={s.tagRow}>
                        {item.meals.map(m => (
                          <span
                            key={m}
                            className={`${s.tag} ${m === activeMeal ? s.tagActive : ""}`}
                          >
                            {mealLabels[m]}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Carousel header + illustration pill + desktop buttons */}
        <div className={s.carouselHead}>
          <p className={s.notePill}>
            <Camera size={15} strokeWidth={2} aria-hidden="true" />
            <span>{note}</span>
          </p>
          <div className={s.navButtons}>
            <button
              type="button"
              className={s.navBtn}
              aria-label={prevLabel}
              disabled={!canPrev}
              onClick={() => scrollStep(-1)}
            >
              <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={s.navBtn}
              aria-label={nextLabel}
              disabled={!canNext}
              onClick={() => scrollStep(1)}
            >
              <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Photo Carousel */}
        <div ref={glowWrapRef} className={s.carouselWrap} data-has-next={canNext}>
          <div className={s.carouselGlow} aria-hidden="true" />
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label={`${title} photos`}
            className={s.track}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {carouselItems.map((item, index) => {
              const matched = item.meals.includes(activeMeal);
              const hot = HOT_DISHES.has(item.id);
              return (
                <figure
                  key={item.id}
                  tabIndex={0}
                  data-meals={item.meals.join(" ")}
                  data-match={matched}
                  data-hot={hot}
                  className={s.card}
                  style={{ "--c": index } as CSSProperties}
                >
                  <div className={s.frame}>
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={256}
                      height={192}
                      sizes="(min-width: 768px) 256px, 232px"
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={foodBlurData[item.id]}
                      className={s.photo}
                    />
                    {hot && (
                      <div className={s.steam} aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                  </div>
                  <figcaption className={s.cardBody}>
                    <span className={s.cardTitle}>{item.name}</span>
                    <span className={s.tagRow}>
                      {item.meals.map(m => (
                        <span
                          key={m}
                          className={`${s.tag} ${m === activeMeal ? s.tagActive : ""}`}
                        >
                          {mealLabels[m]}
                        </span>
                      ))}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <div className={s.progressTrack} aria-hidden="true">
            <span ref={progressRef} className={s.progressBar} />
          </div>
        </div>

        {/* Credits line */}
        {credits}

        {/* No-JS fallback showing all 4 meals' dishes cleanly */}
        <noscript>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {meals.map(meal => (
              <div key={meal}>
                <h3 className="text-base font-semibold text-accent">{mealLabels[meal]}</h3>
                <p className="mt-1 text-sm text-ink">
                  {items.filter(item => item.meals.includes(meal)).map(item => item.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </noscript>
      </div>
    </section>
  );
}
