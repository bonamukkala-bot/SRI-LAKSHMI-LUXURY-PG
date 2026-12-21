import { Building2, Bus, GraduationCap, MapPin, ShoppingBag, TrainFront, type LucideIcon } from "lucide-react";
import type { Pg } from "@/lib/types";
import { home } from "@/data";
import { LocationMap } from "../LocationMap";
import { PgSection } from "./PgSection";

const icons = new Map<string, LucideIcon>([
  ["Office complex", Building2], ["Office park", Building2], ["University", GraduationCap],
  ["Shopping centre", ShoppingBag], ["Bus stop", Bus], ["Metro station", TrainFront],
]);

export function LocationSection({ pg }: { pg: Pg }) {
  return (
    <PgSection id="location">
      <LocationMap pg={pg} />
      <h3 className="mb-3 mt-8 text-2xl">{home.nearby}</h3>
      <ul className="divide-y divide-border">
        {pg.landmarks.map(place => {
          const Icon = icons.get(place.type) ?? MapPin;
          return (
            <li className="flex items-center gap-3 py-3 text-sm" key={place.name}>
              <Icon size={19} className="shrink-0 text-accent" aria-hidden />
              <span><span className="sr-only">{place.type} · </span>{place.name}</span>
              {place.approximateDistanceKm != null && <span className="ml-auto whitespace-nowrap text-muted">≈ {place.approximateDistanceKm} {home.distanceUnit}</span>}
            </li>
          );
        })}
      </ul>
    </PgSection>
  );
}
