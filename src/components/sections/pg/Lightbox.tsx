"use client";

import { useLanguage } from "@/components/useLanguage";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { labels, sections } from "@/data/pg";
import { GalleryPhoto, type Photo } from "./GalleryPhoto";
import { containTab } from "@/lib/dialogFocus";

export function Lightbox({ photos, initial, onDismiss }: {
  photos: Photo[];
  initial: number;
  onDismiss: () => void;
}) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(initial);
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);
  const photo = photos[index];
  function dismiss() {
    dialog.current?.close();
    onDismiss();
  }

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    pauseScroll();
    return () => {
      element.close();
      resumeScroll();
    };
  }, []);

  const button = "grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-contrast";
  return (
    <dialog ref={dialog} aria-label={t(sections.gallery)} data-lenis-prevent
      className="m-auto w-[94vw] max-w-4xl rounded-3xl bg-cream p-3 text-accent backdrop:bg-black/75"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onKeyDown={event => {
        containTab(event);
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <button type="button" className={`mb-2 ml-auto ${button}`} aria-label={t(labels.closeGallery)} onClick={dismiss}>
        <X aria-hidden />
      </button>
      <div className="touch-pan-y" onTouchStart={event => {
        const touch = event.touches[0];
        start.current = { x: touch.clientX, y: touch.clientY };
      }} onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
        <GalleryPhoto key={photo.src} photo={photo} large />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" className={button} aria-label={t(labels.previousPhoto)} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden />
        </button>
        <p className="text-center text-sm font-semibold" aria-live="polite">{t(photo.caption)}</p>
        <button type="button" className={button} aria-label={t(labels.nextPhoto)} onClick={() => move(1)}>
          <ChevronRight aria-hidden />
        </button>
      </div>
    </dialog>
  );
}

