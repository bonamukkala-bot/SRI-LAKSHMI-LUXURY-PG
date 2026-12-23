"use client";

import { ArrowUpRight, Car, Footprints } from "lucide-react";
import { translator, type LocaleProps } from "@/data/language";
import { commuteCopy } from "@/data/pg";
import type { Commute } from "@/lib/types";

export function CommuteStrip({ routes, lang }: LocaleProps & { routes: Commute[] }) {
  const t = translator(lang);
  return (
    <div className="mb-8">
      <h3 className="mb-3 text-2xl">{t(commuteCopy.heading)}</h3>
      <ul className="-mx-1 flex snap-x gap-3 overflow-x-auto p-1 lg:grid lg:grid-cols-4">
        {routes.map(route => {
          const Icon = route.mode === "walk" ? Footprints : Car;
          return (
            <li key={route.name} className="w-60 shrink-0 snap-center lg:w-auto">
              <a href={route.mapsUrl} target="_blank" rel="noopener noreferrer" data-place={route.name}
                onFocus={event => event.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" })}
                className="relative flex h-full flex-col gap-3 rounded-2xl border border-border bg-white/70 p-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <strong>{route.name}</strong>
                <span className="flex items-center gap-2 text-sm">
                  <Icon size={18} className="text-accent" aria-hidden />
                  <span className="sr-only">{t(route.mode)}</span>
                  {t(route.distance)} · {t(route.time)}
                </span>
                <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-accent">
                  {t(commuteCopy.route)} <ArrowUpRight size={16} aria-hidden />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-sm leading-6 text-muted">{t(commuteCopy.note)}</p>
    </div>
  );
}
