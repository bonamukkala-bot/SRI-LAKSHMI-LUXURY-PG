"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/useLanguage";
import { GalleryPhoto, type Photo } from "./GalleryPhoto";
import s from "./Gallery.module.css";

const Lightbox = dynamic(() => import("./Lightbox").then(module => module.Lightbox), { ssr: false });

export function GalleryViewer({ photos, belowFold = false }: { photos: Photo[]; belowFold?: boolean }) {
  const { t } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selected, select] = useState<{ index: number; rect: DOMRect | null } | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = matchMedia(
      "(min-width: 768px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const cards = [...grid.querySelectorAll<HTMLButtonElement>("[data-photo]")];
    let cleanupReveal: (() => void) | undefined;

    if (!reduced.matches) {
      const measured = new WeakSet<Element>();
      let batch: HTMLButtonElement[] = [];
      let batchTimer = 0;

      const flushBatch = () => {
        batchTimer = 0;
        const ordered = batch.sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index));
        ordered.forEach((card, i) => {
          card.style.setProperty("--stagger", String(Math.min(i, 6)));
          card.dataset.revealed = "true";
        });
        batch = [];
      };

      const observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            const card = entry.target as HTMLButtonElement;
            if (!entry.isIntersecting) {
              measured.add(card);
              continue;
            }
            observer.unobserve(card);
            if (!measured.has(card)) continue;
            batch.push(card);
          }
          if (batch.length && !batchTimer) {
            batchTimer = window.setTimeout(flushBatch, 24);
          }
        },
        { threshold: 0.08 },
      );

      cards.forEach((card, idx) => {
        card.dataset.index = String(idx);
        observer.observe(card);
      });

      const onMotionChange = () => {
        if (!reduced.matches) return;
        observer.disconnect();
        if (batchTimer) clearTimeout(batchTimer);
        batch = [];
      };

      const onFocusIn = (e: FocusEvent) => {
        const card = (e.target as Element | null)?.closest?.<HTMLButtonElement>("[data-photo]");
        if (card && !card.dataset.revealed) {
          observer.unobserve(card);
        }
      };

      grid.addEventListener("focusin", onFocusIn);
      reduced.addEventListener("change", onMotionChange);

      // Clean up reveal observer below alongside pointer listeners.
      cleanupReveal = () => {
        observer.disconnect();
        if (batchTimer) clearTimeout(batchTimer);
        grid.removeEventListener("focusin", onFocusIn);
        reduced.removeEventListener("change", onMotionChange);
      };
    }

    // Desktop-only gentle 3D tilt + moving light glare across photo.
    const pointerCleanups: Array<() => void> = [];
    const resetCard = (card: HTMLElement) => {
      card.style.removeProperty("--tilt");
      card.style.removeProperty("--glare");
    };

    const bindPointer = () => {
      while (pointerCleanups.length) pointerCleanups.pop()!();
      cards.forEach(resetCard);
      if (!desktopPointer.matches) return;

      for (const card of cards) {
        let rafId = 0;
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const bounds = card.getBoundingClientRect();
            const px = e.clientX - bounds.left;
            const py = e.clientY - bounds.top;
            const rx = (0.5 - py / bounds.height) * 4.5;
            const ry = (px / bounds.width - 0.5) * 4.5;
            card.style.setProperty(
              "--tilt",
              `perspective(900px) translateY(-5px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            );
            card.style.setProperty("--glare", `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`);
          });
        };
        const onLeave = () => {
          if (rafId) cancelAnimationFrame(rafId);
          resetCard(card);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        pointerCleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
          resetCard(card);
        });
      }
    };

    bindPointer();
    desktopPointer.addEventListener("change", bindPointer);

    return () => {
      cleanupReveal?.();
      desktopPointer.removeEventListener("change", bindPointer);
      while (pointerCleanups.length) pointerCleanups.pop()!();
    };
  }, [photos]);

  return (
    <div ref={gridRef} data-gallery-viewer className={s.grid}>
      {photos.map((photo, i) => {
        const file = photo.src.split("/").pop() ?? "";
        const isFeatured = photo.theme === "womens" && file === "front.webp";
        return (
          <button
            data-photo={file}
            data-pg={photo.theme}
            data-featured={isFeatured ? "true" : undefined}
            type="button"
            key={photo.src}
            aria-haspopup="dialog"
            className={`${s.card} ${isFeatured ? s.featured : ""}`.trim()}
            onClick={event => {
              trigger.current = event.currentTarget;
              const rect =
                event.currentTarget.querySelector("span")?.getBoundingClientRect() ??
                event.currentTarget.getBoundingClientRect();
              select({ index: i, rect });
            }}
          >
            <GalleryPhoto photo={photo} eager={!belowFold && i === 0} />
            <span className={s.caption}>{t(photo.caption)}</span>
          </button>
        );
      })}
      {selected !== null && (
        <Lightbox
          photos={photos}
          initial={selected.index}
          originRect={selected.rect}
          onDismiss={() => {
            select(null);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
