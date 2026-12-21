import type { Pg } from "@/lib/types";
import { BedDouble, Brush, Cctv, ShieldCheck, Shirt, Utensils, CircleCheck, Droplets, Motorbike, WashingMachine, Wifi, Zap, type LucideIcon } from "lucide-react";
import { PgSection } from "./PgSection";

const icons = new Map<string, LucideIcon>(Object.entries({
  BedDouble, Brush, Cctv, ShieldCheck, Shirt, Utensils, Droplets, Motorbike, WashingMachine, Wifi, Zap,
}));

export function AmenitiesGrid({ pg }: { pg: Pg }) {
  return (
    <PgSection id="amenities">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pg.amenities.map(({ name, description, icon }) => {
          const Icon = icons.get(icon) ?? CircleCheck;
          return (
            <li key={name} className="rounded-2xl bg-accent-soft p-6">
              <Icon aria-hidden className="text-accent" />
              <h3 className="mb-2 mt-4 text-2xl text-accent">{name}</h3>
              <p className="text-sm">{description}</p>
            </li>
          );
        })}
      </ul>
    </PgSection>
  );
}
