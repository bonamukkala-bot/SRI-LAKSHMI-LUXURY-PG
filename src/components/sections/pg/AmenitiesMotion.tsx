"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./AmenitiesGrid.module.css";

export function AmenitiesMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = matchMedia(
      "(min-width: 768px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const tiles = [...section.querySelectorAll<HTMLElement>("[data-amenity-tile]")];
    const timers = new Set<number>();
    let inView = false;
    let introDone = false;

    function playIntro() {
      if (introDone || reduced.matches) return;
      introDone = true;
      tiles.forEach((tile, i) => {
        const startId = window.setTimeout(() => {
          tile.dataset.intro = "true";
          const endId = window.setTimeout(() => {
            delete tile.dataset.intro;
            timers.delete(endId);
          }, 1100);
          timers.add(endId);
          timers.delete(startId);
        }, 420 + i * 60);
        timers.add(startId);
      });
    }

    function revealNow() {
      section!.dataset.shown = "true";
      delete section!.dataset.armed;
      playIntro();
    }

    // Arm only when below the viewport and motion is enabled so no-JS stays visible.
    const rect = section.getBoundingClientRect();
    if (reduced.matches) {
      section.dataset.shown = "true";
    } else if (rect.top >= window.innerHeight - 24) {
      section.dataset.armed = "true";
    } else {
      revealNow();
    }

    // One-time reveal + active toggle to pause looping background animations off-screen/hidden tab.
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updateActive();
        if (entry.isIntersecting && !section.dataset.shown) {
          revealNow();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(section);

    // Tap / click replays signature icon animation cleanly (especially for mobile).
    const tapCleanups: Array<() => void> = [];
    for (const tile of tiles) {
      const replay = () => {
        if (reduced.matches) return;
        delete tile.dataset.playing;
        void tile.offsetWidth;
        tile.dataset.playing = "true";
        const id = window.setTimeout(() => {
          delete tile.dataset.playing;
          timers.delete(id);
        }, 1050);
        timers.add(id);
      };
      tile.addEventListener("click", replay);
      tapCleanups.push(() => tile.removeEventListener("click", replay));
    }

    // Desktop-only spotlight glow & subtle 3D tilt (disabled < 768px and on touch).
    const pointerCleanups: Array<() => void> = [];
    function resetTile(tile: HTMLElement) {
      tile.style.removeProperty("--tilt");
      tile.style.removeProperty("--spot");
    }

    function bindPointer() {
      while (pointerCleanups.length) pointerCleanups.pop()!();
      tiles.forEach(resetTile);
      if (!desktopPointer.matches || !inView || document.hidden) return;

      for (const tile of tiles) {
        let rafId = 0;
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const bounds = tile.getBoundingClientRect();
            const px = event.clientX - bounds.left;
            const py = event.clientY - bounds.top;
            const rx = (0.5 - py / bounds.height) * 5;
            const ry = (px / bounds.width - 0.5) * 5;
            tile.style.setProperty(
              "--tilt",
              `perspective(900px) translateY(-5px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            );
            tile.style.setProperty("--spot", `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`);
          });
        };
        const onLeave = () => {
          if (rafId) cancelAnimationFrame(rafId);
          resetTile(tile);
        };
        tile.addEventListener("pointermove", onMove);
        tile.addEventListener("pointerleave", onLeave);
        pointerCleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
          tile.removeEventListener("pointermove", onMove);
          tile.removeEventListener("pointerleave", onLeave);
          resetTile(tile);
        });
      }
    }

    function updateActive() {
      section!.dataset.active = String(inView && !document.hidden && !reduced.matches);
      bindPointer();
    }

    const onFocusIn = () => {
      if (!section.dataset.shown) revealNow();
    };

    const onMotionChange = () => {
      if (reduced.matches) section.dataset.shown = "true";
      updateActive();
    };

    section.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", updateActive);
    reduced.addEventListener("change", onMotionChange);
    desktopPointer.addEventListener("change", bindPointer);

    return () => {
      observer.disconnect();
      section.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", updateActive);
      reduced.removeEventListener("change", onMotionChange);
      desktopPointer.removeEventListener("change", bindPointer);
      tapCleanups.forEach(fn => fn());
      while (pointerCleanups.length) pointerCleanups.pop()!();
      for (const id of timers) clearTimeout(id);
    };
  }, []);

  return (
    <section id="amenities" ref={ref} className={s.section} data-active="false">
      {children}
    </section>
  );
}
