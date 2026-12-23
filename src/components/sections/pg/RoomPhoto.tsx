"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/components/useLanguage";
import type { Photo } from "./GalleryPhoto";
import s from "./RoomsPricing.module.css";

const Lightbox = dynamic(() => import("./Lightbox").then(module => module.Lightbox), { ssr: false });

export function RoomPhoto({ photos, initial, label, children }: {
  photos: Photo[];
  initial: number;
  label: string;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const trigger = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const [failed, setFailed] = useState(false);
  const photo = photos[initial];
  const asset = photo.card;
  if (failed || !asset) return children;
  const desktop = photo.theme === "mens"
    ? "(min-width: 1152px) 291px, (min-width: 1024px) calc(33.33vw - 93px)"
    : "(min-width: 1152px) 216px, (min-width: 1024px) calc(25vw - 72px)";

  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-label={label}
        className={s.roomPhoto} onClick={event => setOrigin(event.currentTarget.getBoundingClientRect())}>
        <Image fill src={asset.src} alt={t(photo.alt)} loading="lazy" className="object-cover"
          sizes={desktop + ", (min-width: 640px) calc(50vw - 103px), calc(100vw - 85px)"}
          placeholder={asset.blurDataURL ? "blur" : "empty"} blurDataURL={asset.blurDataURL}
          onError={() => setFailed(true)} />
      </button>
      {origin && <Lightbox photos={photos} initial={initial} originRect={origin} onDismiss={() => {
        setOrigin(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </>
  );
}
