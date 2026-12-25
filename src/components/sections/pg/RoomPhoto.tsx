"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "@/components/useLanguage";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import type { RoomImage, RoomType } from "@/lib/types";
import type { Photo } from "./GalleryPhoto";
import s from "./RoomsPricing.module.css";

const Lightbox = dynamic(() => import("./Lightbox").then(module => module.Lightbox), { ssr: false });

const PAN_DELAYS = ["0s", "-4.5s", "-9s", "-2.2s"];

export function RoomPhoto({
  images,
  sharing,
  objectPosition = "50% 50%",
  note,
  theme,
  label,
  index,
  children,
}: {
  images: RoomImage[];
  sharing: RoomType["sharing"];
  objectPosition?: string;
  note?: string;
  theme: "mens" | "womens";
  label: string;
  index: number;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const outerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const [failed, setFailed] = useState(false);

  const hasMultiple = images.length > 1;
  const active = inView && tabVisible && !reduced;

  // Observe the unclipped outer wrapper so IntersectionObserver always fires for reveal & pausing.
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    const syncMotion = () => {
      setReduced(mql.matches);
      if (mql.matches) setRevealed(true);
    };
    const syncVis = () => setTabVisible(!document.hidden);

    syncMotion();
    syncVis();

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.12, rootMargin: "40px 0px" },
    );
    observer.observe(outer);

    mql.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVis);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVis);
    };
  }, []);

  // Crossfade between multiple room images every 4s when visible and motion is enabled.
  useEffect(() => {
    if (!hasMultiple || !active || origin) return;
    const timer = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [hasMultiple, active, origin, images.length]);

  const lightboxPhotos = useMemo<Photo[]>(() => {
    const caption = note ? `${t(sharing)} · ${t(note)}` : t(sharing);
    return images.map(img => ({
      category: "Rooms",
      published: true,
      available: true,
      theme,
      src: img.src.src as Photo["src"],
      alt: img.alt,
      caption,
      full: {
        src: img.src.src as Photo["src"],
        width: img.src.width,
        height: img.src.height,
        blurDataURL: img.src.blurDataURL ?? "",
      },
      card: {
        src: img.src.src as Photo["src"],
        width: img.src.width,
        height: img.src.height,
        blurDataURL: img.src.blurDataURL ?? "",
      },
    }));
  }, [images, note, sharing, t, theme]);

  if (failed || !images.length) return children;

  const sizes =
    theme === "mens"
      ? "(min-width: 1152px) 291px, (min-width: 1024px) calc(33.33vw - 93px), (min-width: 640px) calc(50vw - 103px), calc(100vw - 85px)"
      : "(min-width: 1152px) 216px, (min-width: 1024px) calc(25vw - 72px), (min-width: 640px) calc(50vw - 103px), calc(100vw - 85px)";

  const panVariant = index % 3;
  const delay = PAN_DELAYS[index % PAN_DELAYS.length];
  const sweepDelay = `${(index * 1.9).toFixed(1)}s`;

  return (
    <>
    <div ref={outerRef} className={s.roomPhotoOuter}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        data-active={active ? "true" : "false"}
        data-revealed={revealed ? "true" : "false"}
        data-pan={panVariant}
        style={
          {
            "--kb-delay": delay,
            "--sweep-delay": sweepDelay,
            "--reveal-delay": `${index * 150}ms`,
          } as CSSProperties
        }
        className={s.roomPhoto}
        onClick={event => setOrigin(event.currentTarget.getBoundingClientRect())}
      >
        <span className={s.photoViewport}>
          {images.map((img, i) => (
            <span
              key={img.src.src}
              className={s.photoSlide}
              data-current={i === activeIndex ? "true" : "false"}
              style={{ transformOrigin: objectPosition }}
            >
              <Image
                fill
                src={img.src}
                alt={t(img.alt)}
                loading="lazy"
                sizes={sizes}
                style={{ objectPosition }}
                className={s.roomImg}
                onError={() => setFailed(true)}
              />
            </span>
          ))}
        </span>

        <span className={s.photoSweep} aria-hidden="true" />
        <span className={s.photoScrim} aria-hidden="true" />
        <span className={s.photoBadge} aria-hidden="true">
          {t(sharing)}
        </span>
      </button>

      {hasMultiple && (
        <div className={s.photoDots} role="tablist" aria-label={t(sharing)}>
          {images.map((img, i) => (
            <button
              key={img.src.src}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`${t(sharing)} ${i + 1}`}
              data-current={i === activeIndex ? "true" : "false"}
              className={s.photoDot}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>
      )}

      {origin && (
        <Lightbox
          photos={lightboxPhotos}
          initial={activeIndex}
          originRect={origin}
          onDismiss={() => {
            setOrigin(null);
            triggerRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
    {note && <p className={s.photoNote}>{t(note)}</p>}
    </>
  );
}
