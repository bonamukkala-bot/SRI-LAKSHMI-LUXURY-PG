import { translator, type LocaleProps } from "@/data/language";
import { Building2, Bus, GraduationCap, MapPin, ShoppingBag, TrainFront, type LucideIcon } from "lucide-react";
import type { Pg } from "@/lib/types";
import { home } from "@/data";
import { CommuteStrip } from "./CommuteStrip";
import { PgMap } from "./PgMap";
import { mapDestination } from "@/lib/links";
import { mapTitle } from "@/data";
import "./PgDetails.css";
import { PgSection } from "./PgSection";

const icons = new Map<string, LucideIcon>([
  ["Office complex", Building2], ["Office park", Building2], ["University", GraduationCap],
  ["Shopping centre", ShoppingBag], ["Bus stop", Bus], ["Metro station", TrainFront],
]);

export function LocationSection({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  return (
    <PgSection lang={lang} id="location">
      {pg.slug === "womens-pg" && !!pg.commute?.length && <CommuteStrip lang={lang} routes={pg.commute} />}
      <PgMap name={pg.name} address={pg.fullAddress} destination={mapDestination(pg)} directions={pg.googleMapsUrl} title={t(mapTitle(pg))} label={t(home.directions)} />
      {pg.landmarks.some(place => place.approximateDistanceKm != null) && <><h3 className="mb-3 mt-8 text-2xl">{t(home.nearby)}</h3>
      <ul className="divide-y divide-border">
        {pg.landmarks.filter(place => place.approximateDistanceKm != null).map(place => {
          const Icon = icons.get(place.type) ?? MapPin;
          return (
            <li className="flex items-center gap-3 py-3 text-sm" key={place.name}>
              <Icon size={19} className="shrink-0 text-accent" aria-hidden />
              <span><span className="sr-only">{t(place.type)} · </span>{place.name}</span>
              {place.approximateDistanceKm != null && <span className="ml-auto whitespace-nowrap text-muted">≈ {place.approximateDistanceKm} {t(home.distanceUnit)}</span>}
            </li>
          );
        })}
      </ul></>}
    </PgSection>
  );
}
