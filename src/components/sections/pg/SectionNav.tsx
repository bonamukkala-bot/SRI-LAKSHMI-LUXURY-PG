"use client";

import { useEffect, useRef, useState } from "react";
import { labels, sections } from "@/data/pg";
import { scrollToSection } from "@/components/layout/SmoothScroll";

const ids = Object.keys(sections) as (keyof typeof sections)[];

export function SectionNav() {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const targets = ids.map(id => document.getElementById(id)!);
    function update() {
      if (!nav.current) return;
      const threshold = nav.current.getBoundingClientRect().bottom + 16;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let index = 0;
      targets.forEach((target, i) => {
        if (atEnd || target.getBoundingClientRect().top <= threshold) index = i;
      });
      setActive(ids[index]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const bar = nav.current!;
    const link = bar.querySelector<HTMLElement>("[aria-current]")!;
    bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav ref={nav} aria-label={labels.navigation}
      className="sticky top-18 z-20 flex h-14 gap-5 overflow-x-auto bg-cream px-5 shadow-sm [scrollbar-width:none] motion-safe:scroll-smooth md:justify-center lg:gap-10">
      {ids.map(id => (
        <a key={id} data-section={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            event.stopPropagation();
            if (location.hash !== event.currentTarget.hash) {
              history.pushState(null, "", event.currentTarget.hash);
            }
            scrollToSection(document.getElementById(id)!);
          }}
          className="flex shrink-0 items-center border-b-2 border-transparent text-sm font-semibold text-muted hover:text-accent focus-visible:-outline-offset-4 aria-[current=location]:border-accent aria-[current=location]:text-accent">
          {sections[id]}
        </a>
      ))}
    </nav>
  );
}
