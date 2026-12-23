import { translator, type LocaleProps } from "@/data/language";
import { mapDestination } from "@/lib/links";
import { MapPin, Navigation } from "lucide-react";
import { home, mapTitle } from "@/data";
import type { Pg } from "@/lib/types";

export function LocationMap({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  return (
    <div className="@container relative min-w-0">
      <iframe
        loading="lazy"
        title={t(mapTitle(pg))}
        src={`https://www.google.com/maps?q=${mapDestination(pg)}&z=18&output=embed`}
        className="block h-56 w-full rounded-3xl border-0 bg-accent-soft md:h-72"
      />
      {/* Leave the lower attribution strip and the right control rail clear. */}
      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-slate-950/90 p-4 text-white shadow-lg backdrop-blur-md">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
          <MapPin aria-hidden size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{pg.name}</p>
          <address className="mt-1 text-sm text-slate-200 not-italic">{pg.fullAddress}</address>
        </div>
        <a href={pg.googleMapsUrl} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast ring-1 ring-white/40 hover:brightness-125 @[560px]:w-auto">
          <Navigation aria-hidden size={16} />{t(home.directions)}
        </a>
      </div>
    </div>
  );
}
