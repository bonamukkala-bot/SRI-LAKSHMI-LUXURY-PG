"use client";

import { useLanguage } from "@/components/useLanguage";

import { useParallax } from "./useParallax";
import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import type { GalleryImage } from "@/lib/types";

export type Photo = GalleryImage & { available: boolean; theme: "mens" | "womens" };

export function GalleryPhoto({ photo, large = false, hero = false }: { photo: Photo; large?: boolean; hero?: boolean }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const ref = useParallax(!large && !failed && photo.available && photo.theme === "womens" && photo.confirmed === true && photo.src.startsWith("/images/womens-pg/"));
  const asset = large ? photo.full : photo.card;
  return (
    <span className={`relative grid w-full place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-accent-soft via-accent/25 to-accent/55 ${large ? "h-[min(60dvh,calc(100dvh-11rem))]" : "aspect-[4/3]"}`}>
      {(!photo.available || failed) && <Images aria-hidden className="text-accent" />}
      {photo.available && !failed && (
        <Image ref={ref} loading={hero ? "eager" : "lazy"} src={asset?.src ?? photo.src}
          width={asset?.width ?? 1200} height={asset?.height ?? 900}
          placeholder={asset ? "blur" : "empty"} blurDataURL={asset?.blurDataURL} alt={t(photo.alt)} onError={() => setFailed(true)}
          sizes={large ? "(min-width: 954px) 872px, calc(94vw - 24px)" : "(min-width: 1152px) 342px, (min-width: 768px) calc((100vw - 128px) / 3), (min-width: 640px) calc(50vw - 56px), calc(50vw - 28px)"}
          className={large ? "absolute inset-0 h-full w-full bg-cream object-contain" : "absolute inset-0 h-full w-full object-cover"} />
      )}
    </span>
  );
}


