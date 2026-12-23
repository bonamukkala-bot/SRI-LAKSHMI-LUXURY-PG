"use client";

import { useLanguage } from "@/components/useLanguage";

import { useRef, useState } from "react";
import { GalleryPhoto, type Photo } from "./GalleryPhoto";
import dynamic from "next/dynamic";

const Lightbox = dynamic(() => import("./Lightbox").then(module => module.Lightbox), { ssr: false });

export function GalleryViewer({ photos }: { photos: Photo[] }) {
  const { t } = useLanguage();
  const [selected, select] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {photos.map((photo, i) => (
        <button data-photo={photo.src.split("/").pop()} data-pg={photo.theme} type="button" key={photo.src} aria-haspopup="dialog"
          className="flex h-full flex-col rounded-2xl text-left text-sm font-semibold text-accent motion-safe:transition-transform motion-safe:hover:-translate-y-1"
          onClick={event => { trigger.current = event.currentTarget; select(i); }}>
          <GalleryPhoto photo={photo} />
          <span className="mt-3 block">{t(photo.caption)}</span>
        </button>
      ))}
      {selected !== null && (
        <Lightbox photos={photos} initial={selected} onDismiss={() => {
          select(null);
          trigger.current?.focus({ preventScroll: true });
        }} />
      )}
    </div>
  );
}

