"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import s from "./Gallery.module.css";

export function PgGalleryHeader({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const reveal = () => {
      section.dataset.shown = "true";
      delete section.dataset.armed;
    };

    const rect = section.getBoundingClientRect();
    if (reduced.matches || rect.top < window.innerHeight - 24) {
      reveal();
      return;
    }

    section.dataset.armed = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        reveal();
      },
      { threshold: 0.08 },
    );
    observer.observe(section);

    const onMotionChange = () => {
      if (reduced.matches) {
        observer.disconnect();
        reveal();
      }
    };
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section id="gallery" ref={ref} className={s.section}>
      <Container>
        <div className={s.headingWrap}>
          <h2 className={s.headingMask}>
            <span className={s.headingInner}>{title}</span>
          </h2>
          <span className={s.headingLine} aria-hidden="true" />
        </div>
        {children}
      </Container>
    </section>
  );
}
