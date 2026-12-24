"use client";

import { useState } from "react";
import { useLanguage } from "@/components/useLanguage";
import { allLabel, pages } from "@/data/pages";
import type { Photo } from "./pg/GalleryPhoto";
import { GalleryViewer } from "./pg/GalleryViewer";
import s from "./pg/Gallery.module.css";

type Group = { label: string; theme: string; photos: Photo[] };

export function GalleryTabs({ groups }: { groups: Group[] }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [switched, setSwitched] = useState(false);
  function select(index: number) {
    if (index === active) return;
    setSwitched(true);
    setActive(index);
  }
  if (!groups.length) return null;
  if (groups.length === 1) return <GalleryViewer photos={groups[0].photos} />;
  const tabs = [{ label: allLabel, theme: "", photos: groups.flatMap(group => group.photos) }, ...groups];
  return (
    <div>
      <div
        role="tablist"
        aria-label={t(pages.gallery.filters)}
        className="mx-auto mb-6 flex w-fit rounded-full border border-border bg-white/60 p-1"
      >
        {tabs.map(({ label, theme }, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            data-theme={theme}
            id={`filter-${i}`}
            aria-selected={active === i}
            aria-controls={`photos-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="min-h-11 rounded-full px-3 text-sm font-semibold text-accent motion-safe:transition-colors aria-selected:bg-accent aria-selected:text-accent-contrast sm:px-6"
            onClick={() => select(i)}
            onKeyDown={event => {
              const n = tabs.length;
              const next = new Map([
                ["ArrowLeft", (i + n - 1) % n],
                ["ArrowRight", (i + 1) % n],
                ["Home", 0],
                ["End", n - 1],
              ]).get(event.key);
              if (next === undefined) return;
              event.preventDefault();
              select(next);
              document.getElementById(`filter-${next}`)?.focus();
            }}
          >
            {t(label)}
          </button>
        ))}
      </div>
      {tabs.map(({ label, photos, theme }, i) => (
        <div
          key={label}
          id={`photos-${i}`}
          role="tabpanel"
          hidden={active !== i}
          aria-labelledby={`filter-${i}`}
          data-theme={theme}
          className={switched && active === i ? s.tabPanel : undefined}
        >
          {active === i && (
            <>
              {photos.some(photo => !photo.available) && (
                <p className="mb-6 text-center text-sm text-muted">{t(pages.gallery.note)}</p>
              )}
              <GalleryViewer key={label} photos={photos} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}
