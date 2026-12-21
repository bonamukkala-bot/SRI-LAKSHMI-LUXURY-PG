import { MapPin, Navigation } from "lucide-react";
import { home, mapTitle } from "@/data";
import type { Pg } from "@/lib/types";

export function LocationMap({ pg }: { pg: Pg }) {
  return (
    <div className="@container relative min-w-0">
      <iframe
        loading="lazy"
        title={mapTitle(pg)}
        src={`https://www.google.com/maps?q=${pg.latitude},${pg.longitude}&z=18&output=embed`}
        className="block h-[420px] w-full rounded-3xl border-0 bg-accent-soft md:h-[500px]"
      />
      {/* Leave the lower attribution strip and the right control rail clear. */}
      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-slate-950/90 p-4 text-white shadow-lg backdrop-blur-md @[560px]:absolute @[560px]:inset-x-16 @[560px]:bottom-14 @[560px]:mt-0 @[760px]:inset-x-24">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
          <MapPin aria-hidden size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{pg.name}</p>
          <address className="mt-1 text-sm text-slate-200 not-italic">{pg.fullAddress}</address>
        </div>
        <a href={pg.googleMapsUrl} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast ring-1 ring-white/40 hover:brightness-125 @[560px]:w-auto">
          <Navigation aria-hidden size={16} />{home.directions}
        </a>
      </div>
    </div>
  );
}
