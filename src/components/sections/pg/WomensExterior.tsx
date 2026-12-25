"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/components/useLanguage";
import { womensExteriorMedia } from "@/data/womens-exterior";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import type { Photo } from "./GalleryPhoto";
import s from "./WomensExterior.module.css";

const Lightbox = dynamic(() => import("./Lightbox").then(module => module.Lightbox), { ssr: false });

const ZOOM_DELAYS = ["0s", "-5.3s", "-10.6s"];
const SWEEP_DELAYS = ["0s", "2.6s", "5.2s"];

export function WomensExterior({
  exterior,
  allPhotos,
}: {
  exterior: Photo[];
  allPhotos: Photo[];
}) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [selected, setSelected] = useState<{ index: number; rect: DOMRect | null } | null>(null);

  const active = inView && tabVisible && !reduced;

  // Observe the unclipped outer container so IntersectionObserver always fires for reveal & pausing.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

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
      { threshold: 0.08, rootMargin: "40px 0px" },
    );
    observer.observe(el);

    mql.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVis);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVis);
    };
  }, []);

  return (
    <div ref={rootRef} className={s.showcase} data-exterior-showcase>
      {exterior.map((photo, index) => {
        const isWide = index === 0;
        const staticAsset = womensExteriorMedia[photo.src as keyof typeof womensExteriorMedia];
        const width = staticAsset?.width ?? photo.full?.width ?? (isWide ? 1672 : 1086);
        const height = staticAsset?.height ?? photo.full?.height ?? (isWide ? 941 : 1448);
        const sizes = isWide
          ? "(min-width: 1152px) 1056px, calc(100vw - 40px)"
          : "(min-width: 1152px) 518px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 40px)";
        const allIndex = allPhotos.findIndex(item => item.src === photo.src);

        return (
          <figure
            key={photo.src}
            className={`${s.item} ${isWide ? s.wide : s.portrait}`}
            data-active={active ? "true" : "false"}
            data-revealed={revealed ? "true" : "false"}
            style={
              {
                "--i": index,
                "--zoom-delay": ZOOM_DELAYS[index % ZOOM_DELAYS.length],
                "--sweep-delay": SWEEP_DELAYS[index % SWEEP_DELAYS.length],
              } as CSSProperties
            }
          >
            <button
              type="button"
              aria-haspopup="dialog"
              className={s.card}
              data-exterior-card={index}
              onClick={event => {
                triggerRef.current = event.currentTarget;
                setSelected({
                  index: allIndex >= 0 ? allIndex : index,
                  rect: event.currentTarget.getBoundingClientRect(),
                });
              }}
            >
              <span className={s.frame} style={{ aspectRatio: `${width} / ${height}` }}>
                <span className={s.zoom}>
                  <Image
                    src={staticAsset ?? photo.src}
                    width={width}
                    height={height}
                    alt={t(photo.alt)}
                    loading="lazy"
                    sizes={sizes}
                    className={s.img}
                  />
                </span>
                <span className={s.sweep} aria-hidden="true" />
              </span>
            </button>
            <figcaption className={s.caption}>{t(photo.caption)}</figcaption>
          </figure>
        );
      })}

      {selected !== null && (
        <Lightbox
          photos={allPhotos}
          initial={selected.index}
          originRect={selected.rect}
          onDismiss={() => {
            setSelected(null);
            triggerRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
