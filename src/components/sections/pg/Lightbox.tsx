"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/components/useLanguage";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { labels, sections } from "@/data/pg";
import { containTab } from "@/lib/dialogFocus";
import { GalleryPhoto, type Photo } from "./GalleryPhoto";
import s from "./Gallery.module.css";

export function Lightbox({
  photos,
  initial,
  originRect,
  onDismiss,
}: {
  photos: Photo[];
  initial: number;
  originRect?: DOMRect | null;
  onDismiss: () => void;
}) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const closingRef = useRef(false);

  const [index, setIndex] = useState(initial);
  const [direction, setDirection] = useState<1 | -1 | 0>(0);
  const [closing, setClosing] = useState(false);

  const move = (step: number) => {
    setDirection(step >= 0 ? 1 : -1);
    setIndex(i => (i + step + photos.length) % photos.length);
  };

  const photo = photos[index];

  function dismiss() {
    if (closingRef.current) return;
    closingRef.current = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      dialog.current?.close();
      onDismiss();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      dialog.current?.close();
      onDismiss();
    }, 200);
  }

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    pauseScroll();

    // FLIP open animation from clicked card position to center (fade only for reduced motion).
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = stageRef.current;
    if (!reduced && stage && originRect) {
      const target = stage.getBoundingClientRect();
      if (target.width > 0 && target.height > 0) {
        const dx = originRect.left + originRect.width / 2 - (target.left + target.width / 2);
        const dy = originRect.top + originRect.height / 2 - (target.top + target.height / 2);
        const scale = Math.max(0.28, Math.min(0.85, originRect.width / target.width));
        stage.animate(
          [
            { opacity: 0.4, transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
            { opacity: 1, transform: "translate(0, 0) scale(1)" },
          ],
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
    } else if (reduced) {
      element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    }

    return () => {
      element.close();
      resumeScroll();
    };
  }, [originRect]);

  // Preload neighbouring full-resolution photos for instant next/prev navigation.
  useEffect(() => {
    if (photos.length < 2) return;
    const neighbours = [
      photos[(index + 1) % photos.length],
      photos[(index - 1 + photos.length) % photos.length],
    ];
    for (const item of neighbours) {
      if (!item.available) continue;
      const src = item.full?.src ?? item.src;
      const img = new window.Image();
      img.src = src;
    }
  }, [index, photos]);

  const button =
    "grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-contrast motion-safe:transition-transform active:scale-95 focus-visible:outline-3 focus-visible:outline-accent focus-visible:outline-offset-2";

  const slideClass =
    direction === 1 ? s.slideInNext : direction === -1 ? s.slideInPrev : "";

  return (
    <dialog
      ref={dialog}
      aria-label={t(sections.gallery)}
      data-state={closing ? "closing" : "open"}
      className={s.dialog}
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => {
        if (event.target === dialog.current) dismiss();
      }}
      onKeyDown={event => {
        containTab(event);
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className={s.counter} aria-live="polite">
          {index + 1} / {photos.length}
        </span>
        <button type="button" className={button} aria-label={t(labels.closeGallery)} onClick={dismiss}>
          <X aria-hidden />
        </button>
      </div>

      <div
        ref={stageRef}
        className="touch-pan-y overflow-hidden rounded-2xl"
        onTouchStart={event => {
          const touch = event.touches[0];
          start.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={event => {
          if (!start.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.current.x;
          const dy = touch.clientY - start.current.y;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <div key={photo.src} className={slideClass}>
          <GalleryPhoto photo={photo} large />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" className={button} aria-label={t(labels.previousPhoto)} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden />
        </button>
        <p className="text-center text-sm font-semibold text-ink" aria-live="polite">
          {t(photo.caption)}
        </p>
        <button type="button" className={button} aria-label={t(labels.nextPhoto)} onClick={() => move(1)}>
          <ChevronRight aria-hidden />
        </button>
      </div>
    </dialog>
  );
}
