"use client";

import { useState } from "react";
import Image from "next/image";
import { Images, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/useLanguage";
import type { GalleryImage } from "@/lib/types";
import s from "./Gallery.module.css";

export type Photo = GalleryImage & { available: boolean; thumbnail?: string; theme: "mens" | "womens" };

export function GalleryPhoto({
  photo,
  large = false,
  eager = false,
}: {
  photo: Photo;
  large?: boolean;
  eager?: boolean;
}) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const asset = large ? photo.full : photo.card;

  if (large) {
    return (
      <span className={s.frameLarge}>
        {(!photo.available || failed) && <Images aria-hidden className="text-accent" />}
        {photo.available && !failed && (
          <Image
            loading="eager"
            src={asset?.src ?? photo.src}
            width={asset?.width ?? 1200}
            height={asset?.height ?? 900}
            alt={t(photo.alt)}
            onError={() => setFailed(true)}
            sizes="(min-width: 954px) 872px, calc(94vw - 24px)"
            className={s.photoLarge}
          />
        )}
      </span>
    );
  }

  return (
    <span className={s.frame}>
      {(!photo.available || failed) && <Images aria-hidden className="text-accent" />}
      {photo.available && !failed && (
        <picture className={s.parallax}>
          {photo.thumbnail && <source media="(max-width: 767px)" srcSet={photo.thumbnail} />}
          <Image
            loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"}
            src={asset?.src ?? photo.src}
            width={asset?.width ?? 1200}
            height={asset?.height ?? 900}
            alt={t(photo.alt)}
            onError={() => setFailed(true)}
            sizes="(min-width: 1140px) 263px, (min-width: 1024px) calc((100vw - 128px) / 4), (min-width: 768px) calc((100vw - 112px) / 3), calc((100vw - 50px) / 2)"
            className={s.photo}
          />
        </picture>
      )}
      <span className={s.scrim} aria-hidden="true" />
      <span className={s.glare} aria-hidden="true" />
      <span className={s.expandBadge} aria-hidden="true">
        <Maximize2 size={15} strokeWidth={2.2} />
      </span>
    </span>
  );
}
