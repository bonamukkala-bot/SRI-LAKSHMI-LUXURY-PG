"use client";

import { useLanguage } from "@/components/useLanguage";
import { useEffect, useMemo, useRef, useState } from "react";
import { labels, sections } from "@/data/pg";

const sectionIds = Object.keys(sections) as (keyof typeof sections)[];

export function SectionNav({ gallery }: { gallery: boolean }) {
  const { t } = useLanguage();
  const ids = useMemo(() => sectionIds.filter(id => gallery || id !== "gallery"), [gallery]);
  const nav = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(ids[0]);
  const manualTarget = useRef<{ id: keyof typeof sections; until: number } | null>(null);

  useEffect(() => {
    const bar = nav.current!;
    const targets = ids
      .map(id => ({ id, el: document.getElementById(id) }))
      .filter((item): item is { id: keyof typeof sections; el: HTMLElement } => Boolean(item.el));
    if (!targets.length) return;

    let rafId = 0;

    function computeActive() {
      rafId = 0;
      const now = performance.now();
      const manual = manualTarget.current;
      if (manual) {
        if (now < manual.until) {
          setActive(manual.id);
          return;
        }
        manualTarget.current = null;
      }

      const navBottom = Math.max(0, bar.getBoundingClientRect().bottom);
      // Update subtle progress fill along the section tab bar
      const firstTop = targets[0].el.getBoundingClientRect().top + window.scrollY - navBottom;
      const lastBottom = targets[targets.length - 1].el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const span = Math.max(1, lastBottom - firstTop);
      const ratio = Math.max(0, Math.min(1, (window.scrollY - firstTop) / span));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      // Reading line sits comfortably below the sticky tab bar so a section
      // becomes active as soon as its heading/top occupies the upper viewport,
      // and always matches the target landed on after clicking a tab.
      const line = Math.min(window.innerHeight * 0.34, navBottom + Math.min(160, window.innerHeight * 0.22));
      const root = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4;

      if (atBottom) {
        setActive(targets[targets.length - 1].id);
        return;
      }

      let current = targets[0].id;
      for (const { id, el } of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= line) current = id;
        else break;
      }
      setActive(current);
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(computeActive);
    }

    function clearManual() {
      if (manualTarget.current) {
        manualTarget.current = null;
        schedule();
      }
    }

    const events = new AbortController();
    const { signal } = events;
    window.addEventListener("scroll", schedule, { passive: true, signal });
    window.addEventListener("resize", schedule, { passive: true, signal });
    window.addEventListener("hashchange", () => {
      const hashId = location.hash.slice(1) as keyof typeof sections;
      if (ids.includes(hashId)) manualTarget.current = { id: hashId, until: performance.now() + 950 };
      schedule();
    }, { signal });
    for (const evt of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(evt, clearManual, { passive: true, capture: true, signal });
    }

    const main = document.querySelector("main");
    const resize = main ? new ResizeObserver(schedule) : null;
    if (main && resize) resize.observe(main);

    document.fonts.ready.then(() => {
      if (!signal.aborted) schedule();
    });

    computeActive();

    return () => {
      events.abort();
      resize?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ids]);

  useEffect(() => {
    const bar = nav.current!;
    const link = bar.querySelector<HTMLElement>("[aria-current='location']");
    const line = bar.querySelector<HTMLElement>("[data-nav-indicator]");
    if (!link || !line) return;
    function align() {
      const left = link!.offsetLeft;
      const width = link!.offsetWidth;
      const viewport = bar.clientWidth;
      line!.style.transform = `translateX(${left}px) scaleX(${width})`;
      bar.scrollTo({ left: left - (viewport - width) / 2 });
    }
    const size = new ResizeObserver(align);
    size.observe(bar);
    size.observe(link);
    align();
    return () => size.disconnect();
  }, [active]);

  return (
    <nav ref={nav} aria-label={t(labels.navigation)} data-section-nav
      className="sticky top-[var(--nav-offset,4.5rem)] lg:top-18 z-20 flex h-11 lg:h-14 gap-5 overflow-x-auto bg-cream px-5 shadow-sm [scrollbar-width:none] motion-safe:scroll-smooth lg:gap-10">
      <span aria-hidden ref={progressRef} className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-soft" style={{ transform: "scaleX(0)" }} />
      <span aria-hidden data-nav-indicator className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-accent motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out" />
      {ids.map(id => (
        <a key={id} data-section={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}
          onClick={() => {
            manualTarget.current = { id, until: performance.now() + 950 };
            setActive(id);
          }}
          className="flex shrink-0 items-center text-sm font-semibold text-muted hover:text-accent focus-visible:-outline-offset-4 aria-[current=location]:text-accent motion-safe:transition-colors">
          {t(sections[id])}
        </a>
      ))}
    </nav>
  );
}
