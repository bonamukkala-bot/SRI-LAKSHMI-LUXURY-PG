"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./RoomsPricing.module.css";

const COUNT_DURATION = 760;

function formatRupees(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export function RoomsMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = matchMedia(
      "(min-width: 768px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const cards = [...section.querySelectorAll<HTMLElement>("[data-room-card]")];
    const frames = new Set<number>();
    const counted = new WeakSet<Element>();
    const activeCounters = new Set<() => void>();
    let inView = false;

    function finishCounters() {
      for (const stop of activeCounters) stop();
      activeCounters.clear();
    }

    function revealNow() {
      section!.dataset.shown = "true";
      delete section!.dataset.armed;
    }

    function animatePrice(card: HTMLElement) {
      card.dataset.entered = "true";
      if (counted.has(card) || reduced.matches) return;
      counted.add(card);
      const wrap = card.querySelector<HTMLElement>("[data-price-wrap]");
      const live = card.querySelector<HTMLElement>("[data-price-live]");
      if (!wrap || !live) return;
      const target = Number(live.dataset.priceTarget);
      if (!Number.isFinite(target) || target <= 0) return;

      const start = performance.now();
      let rafId = 0;

      const stop = () => {
        if (rafId) cancelAnimationFrame(rafId);
        frames.delete(rafId);
        delete wrap.dataset.counting;
        live.textContent = formatRupees(target);
        activeCounters.delete(stop);
      };

      activeCounters.add(stop);
      wrap.dataset.counting = "true";
      live.textContent = formatRupees(0);

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / COUNT_DURATION);
        const eased = 1 - (1 - progress) ** 3;
        live.textContent = formatRupees(target * eased);
        if (progress < 1 && !document.hidden && !reduced.matches) {
          frames.delete(rafId);
          rafId = requestAnimationFrame(tick);
          frames.add(rafId);
        } else {
          stop();
        }
      };

      rafId = requestAnimationFrame(tick);
      frames.add(rafId);
    }

    // Arm only if below the viewport and motion is allowed so SSR/no-JS stays visible.
    const rect = section.getBoundingClientRect();
    const belowFold = rect.top >= window.innerHeight - 24;
    if (reduced.matches) {
      revealNow();
    } else if (belowFold) {
      section.dataset.armed = "true";
    } else {
      revealNow();
      cards.forEach(card => {
        const r = card.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) animatePrice(card);
      });
    }

    // Observe section visibility for ambient loop pause + one-time reveal.
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updateActive();
        if (entry.isIntersecting && !section.dataset.shown) {
          revealNow();
        }
      },
      { threshold: 0.08 },
    );
    sectionObserver.observe(section);

    // Observe each card individually so price count-up runs once when card enters view.
    const cardObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = entry.target as HTMLElement;
          cardObserver.unobserve(card);
          animatePrice(card);
        }
      },
      { threshold: 0.28 },
    );
    cards.forEach(card => {
      if (!counted.has(card)) cardObserver.observe(card);
    });

    // Desktop-only gentle 3D tilt + cursor spotlight glow.
    const cleanups: Array<() => void> = [];
    function resetCard(card: HTMLElement) {
      card.style.removeProperty("--tilt");
      card.style.removeProperty("--spot");
    }

    function bindPointer() {
      while (cleanups.length) cleanups.pop()!();
      cards.forEach(resetCard);
      if (!desktopPointer.matches || !inView || document.hidden) return;

      for (const card of cards) {
        let rafId = 0;
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const bounds = card.getBoundingClientRect();
            const px = event.clientX - bounds.left;
            const py = event.clientY - bounds.top;
            const rx = (0.5 - py / bounds.height) * 5;
            const ry = (px / bounds.width - 0.5) * 5;
            card.style.setProperty(
              "--tilt",
              `perspective(1000px) translateY(-6px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            );
            card.style.setProperty("--spot", `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`);
          });
        };
        const onLeave = () => {
          if (rafId) cancelAnimationFrame(rafId);
          resetCard(card);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
          resetCard(card);
        });
      }
    }

    function updateActive() {
      const running = inView && !document.hidden && !reduced.matches;
      section!.dataset.active = String(running);
      if (document.hidden || reduced.matches) finishCounters();
      bindPointer();
    }

    const onFocusIn = () => {
      if (!section.dataset.shown) revealNow();
    };

    const onMotionChange = () => {
      if (reduced.matches) {
        revealNow();
        finishCounters();
      }
      updateActive();
    };

    section.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", updateActive);
    reduced.addEventListener("change", onMotionChange);
    desktopPointer.addEventListener("change", bindPointer);

    return () => {
      sectionObserver.disconnect();
      cardObserver.disconnect();
      section.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", updateActive);
      reduced.removeEventListener("change", onMotionChange);
      desktopPointer.removeEventListener("change", bindPointer);
      while (cleanups.length) cleanups.pop()!();
      for (const id of frames) cancelAnimationFrame(id);
      finishCounters();
    };
  }, []);

  return (
    <section id="rooms" ref={ref} className={s.section} data-active="false">
      {children}
    </section>
  );
}
