"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Snowflake, Brush, Cctv, Motorbike, Shirt, Utensils, WashingMachine, Wifi, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/motion/CountUp";
import { trackEvent } from "@/lib/analytics";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import type { HostelFilter, whyContent } from "@/data/why";
import s from "./Why.module.css";

const icons = { AirVent: Snowflake, Brush, Cctv, Motorbike, Shirt, Utensils, WashingMachine, Wifi, Zap };

function useCardMotion() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current!;
    const reduced = matchMedia(REDUCED_MOTION_QUERY);
    const desktop = matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (target.classList.contains(s.pin)) {
          section.toggleAttribute("data-visible", isIntersecting);
        } else if (isIntersecting) {
          observer.unobserve(target);
          if (reduced.matches) continue;
          if (target.matches("li")) {
            target.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
              { duration: 340, delay: Number(target.getAttribute("data-order")) * 55, fill: "backwards" });
          } else if (target.matches("svg")) {
            target.setAttribute("data-draw", "");
          } else {
            target.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
              { duration: 420, easing: "ease-out", delay, fill: "backwards" });
            delay += 75;
          }
        }
      }
    });
    observer.observe(section.querySelector("." + s.pin)!);
    section.querySelectorAll(`.${s.card}, .${s.tile}, .${s.icon} svg, [data-order]`).forEach(el => observer.observe(el));

    function spotlight(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !desktop.matches || reduced.matches) return;
      const card = (event.target as Element).closest<HTMLElement>(`.${s.card}, .${s.tile}`);
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", event.clientX - box.left + "px");
      card.style.setProperty("--y", event.clientY - box.top + "px");
    }
    section.addEventListener("pointermove", spotlight);
    return () => {
      observer.disconnect();
      section.removeEventListener("pointermove", spotlight);
    };
  }, []);
  return root;
}

type Props = { content: ReturnType<typeof whyContent>; children: ReactNode };

export function Facilities({ content, children }: Props) {
  const root = useCardMotion();
  const [selected, setFilter] = useState<HostelFilter | null>(null);
  const filter = selected ?? "both";
  const { heading, intro, unit, filters, groups, badges } = content;
  const applies = (coverage: HostelFilter) => filter === "both" || coverage === "both" || coverage === filter;
  const count = groups.flatMap(group => group.rows).filter(row => applies(row.coverage)).length;

  return (
    <section ref={root} data-location="why_choose_us" aria-labelledby="why-title" className={s.section}>
      <Container className={s.layout}>
        <div className={s.intro}>
          <h2 id="why-title">{heading}</h2>
          <p>{intro}</p>
          <div className={s.count} aria-live="polite" aria-atomic="true">
            {selected === null ? <CountUp value={count} /> : <span>{count}</span>} {unit}
          </div>
          <div className={s.filters} role="group" aria-label={heading}>
            {(Object.keys(filters) as HostelFilter[]).map(key => (
              <button type="button" key={key} aria-pressed={filter === key} onClick={() => {
                setFilter(key);
                trackEvent("why_filter_click", { filter: key, location: "why_choose_us" });
              }}>{filters[key]}</button>
            ))}
          </div>
        </div>
        <div className={s.stack}>
          {groups.map(group => (
            <div className={s.card} key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.rows.map(({ name, description, icon, coverage }, i) => {
                  const Icon = icons[icon];
                  return (
                    <li key={name} data-order={i} data-match={applies(coverage)}>
                      <span className={s.icon}><Icon size={22} strokeWidth={1.8} aria-hidden style={{ animationDelay: i * 75 + "ms" }} /></span>
                      <strong>{name}</strong>
                      <span className={s.badge}>{badges[coverage]}</span>
                      <p>{description}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className={s.tiles}>{children}</div>
        </div>
      </Container>
    </section>
  );
}
