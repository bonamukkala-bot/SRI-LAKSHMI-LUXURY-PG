"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Car, Footprints } from "lucide-react";
import { translator, type LocaleProps } from "@/data/language";
import { commuteCopy } from "@/data/pg";
import type { Commute } from "@/lib/types";
import { useEntrance } from "./useEntrance";
import s from "./Commute.module.css";

// Percent coordinates keep the labels aligned when the canvas changes aspect ratio.
const layout = [
  [24, 30, 38, 50, 39, 30],
  [76, 17, 66, 50, 56, 17],
  [76, 74, 68, 50, 60, 74],
  [26, 84, 50, 73, 26, 61],
] as const;

export function CommuteStrip({ routes, lang }: LocaleProps & { routes: Commute[] }) {
  const t = translator(lang);
  const root = useEntrance<HTMLDivElement>();
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  // Non-scaling strokes repeat normalized dashes under non-uniform SVG scaling.
  // Use real viewport units so each trip has exactly one moving dot.
  const [size, setSize] = useState([100, 100]);
  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setSize([contentRect.width, contentRect.height]);
    });
    observer.observe(svg.current!);
    return () => observer.disconnect();
  }, []);
  const [hover, setHover] = useState<number>();
  const [focus, setFocus] = useState<number>();
  const active = hover ?? focus;
  function link(route: Commute, i: number) {
    return {
      href: route.mapsUrl, target: "_blank", rel: "noopener noreferrer",
      "data-place": route.name, "data-active": active === i,
      onMouseEnter: () => { if (matchMedia("(hover:hover) and (pointer:fine)").matches) setHover(i); },
      onMouseLeave: () => setHover(undefined),
      onFocus: () => setFocus(i), onBlur: () => setFocus(undefined),
    };
  }
  return (
    <div ref={root} className={s.explorer}>
      <h3 data-motion className="mb-4 overflow-clip text-2xl"><span>{t(commuteCopy.heading)}</span></h3>
      <figure>
        <div className={s.canvas} data-motion>
          <svg aria-hidden ref={svg} viewBox={`0 0 ${size.join(" ")}`} preserveAspectRatio="none" className={s.lines}>
            {layout.slice(0, routes.length).map(([x, y, a, b, c, e], i) => {
              const point = (px: number, py: number) => `${px * size[0] / 100} ${py * size[1] / 100}`;
              const d = `M${point(50, 50)} C${point(a, b)} ${point(c, e)} ${point(x, y)}`;
              return (
                <g key={routes[i].name} data-active={active === i}>
                  <mask id={id + i} x="0" y="0" width={size[0]} height={size[1]} maskUnits="userSpaceOnUse">
                    <path d={d} pathLength="1" stroke="white" strokeWidth="10" strokeDasharray="1" className={s.draw} />
                  </mask>
                  <path d={d} mask={`url(#${id + i})`} stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
                  <path d={d} pathLength="1" className={s.dot} stroke="currentColor" strokeWidth="7" strokeDasharray="0 1" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>
          <span aria-hidden className={s.pin}><b>{commuteCopy.badge}</b></span>
          {routes.map((route, i) => {
            const [x,y] = layout[i];
            const Icon = route.mode === "walk" ? Footprints : Car;
            return (
              <a key={route.name} {...link(route,i)} className={s.node}
                style={{ left: x+"%", top: y+"%" }}
                onClick={event => {
                  if (!matchMedia("(max-width: 767px)").matches) return;
                  event.preventDefault();
                  const card = document.getElementById(id+"-card-"+i);
                  card?.focus({ preventScroll: true });
                  card?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
                }}>
                <strong>{route.name}</strong>
                <span><Icon size={15} aria-hidden />{t(route.distance)} · {t(route.time)}</span>
              </a>
            );
          })}
        </div>
        <figcaption className="mt-3 text-center text-sm text-muted">{t(commuteCopy.caption)}</figcaption>
      </figure>
      <ul className="my-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {routes.map((route,i) => {
          const Icon = route.mode === "walk" ? Footprints : Car;
          return (
            <li key={route.name} data-motion>
              <a {...link(route,i)} id={id+"-card-"+i} className={s.card}>
                <Icon size={22} aria-hidden />
                <strong>{route.name}</strong>
                <span><span className="sr-only">{t(route.mode)} </span>{t(route.distance)} · {t(route.time)}</span>
                <b>{t(commuteCopy.route)} <ArrowUpRight size={16} aria-hidden /></b>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mb-7 text-sm leading-6 text-muted">{t(commuteCopy.note)}</p>
    </div>
  );
}
