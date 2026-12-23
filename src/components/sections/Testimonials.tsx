"use client";

import { useLanguage } from "@/components/useLanguage";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { testimonials as allReviews } from "@/data/home";
import type { Testimonial } from "@/lib/types";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Testimonials({ testimonials = allReviews }: { testimonials?: Testimonial[] }) {
  return testimonials.length ? <ReviewCarousel testimonials={testimonials} /> : null;
}

function ReviewCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const { t } = useLanguage();
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [last, setLast] = useState(testimonials.length - 1);

  useEffect(() => {
    const list = track.current!;
    let step = 0;
    let end = 0;
    function trackPosition() {
      if (step) setActive(Math.max(0, Math.min(end, Math.round(list.scrollLeft / step))));
    }
    function measure() {
      if (list.children.length < 2) return;
      step = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
      if (!step) return;
      end = Math.round((list.scrollWidth - list.clientWidth) / step);
      setLast(end);
      trackPosition();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", trackPosition);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", trackPosition);
    };
  }, []);

  function show(index: number) {
    const list = track.current!;
    const card = list.children[index] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft });
  }

  const button = "grid size-11 place-items-center rounded-full border border-brand/40 text-brand hover:bg-cream disabled:opacity-40";
  return (
    <section className="bg-accent-soft/55 py-16 md:py-24" aria-label={t(home.reviewsHeading)}>
      <Container>
        <SectionHeading>{t(home.reviewsHeading)}</SectionHeading>
        <ul ref={track} tabIndex={0} aria-label={t(home.reviewsHeading)}
          className="relative mt-10 flex gap-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth">
          {testimonials.map(({ name, role, quote }) => (
            <li key={name} className="flex grow shrink-0 basis-full flex-col rounded-2xl bg-cream p-7 md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
              <Quote aria-hidden className="mb-5 text-brand" />
              <blockquote className="mb-8 grow font-heading text-xl leading-relaxed">{quote}</blockquote>
              <p className="font-semibold text-brand">{name}</p>
              <p className="text-sm text-muted">{role}</p>
            </li>
          ))}
        </ul>
        {last > 0 && <div className="mt-6 flex items-center justify-center gap-2">
          <button type="button" className={button} aria-label={t(home.previous)} disabled={!active} onClick={() => show(active - 1)}>
            <ArrowLeft size={18} aria-hidden />
          </button>
          {testimonials.slice(0, last + 1).map(({ name }, i) => (
            <button type="button" key={name} onClick={() => show(i)} aria-label={`${t(home.showReview)} ${name}`}
              aria-current={i === active ? "true" : undefined} className="grid size-11 place-items-center rounded-full">
              <span className={`h-2 rounded-full bg-brand ${i === active ? "w-5" : "w-2 opacity-40"}`} />
            </button>
          ))}
          <button type="button" className={button} aria-label={t(home.next)} disabled={active === last} onClick={() => show(active + 1)}>
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>}
      </Container>
    </section>
  );
}
