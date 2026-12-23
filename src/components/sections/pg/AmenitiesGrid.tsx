import { translator, type LocaleProps } from "@/data/language";
import { Brush, Cctv, Droplets, Shirt, Utensils, Motorbike, WashingMachine, Wifi, Zap } from "lucide-react";
import { amenities, groups } from "@/data/amenities";
import { PgSection } from "./PgSection";

const icons = { Brush, Cctv, Droplets, Shirt, Utensils, Motorbike, WashingMachine, Wifi, Zap };

export function AmenitiesGrid({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <PgSection lang={lang} id="amenities">
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {groups.map(group => (
          <div key={group.title}>
            <h3 className="mb-3 text-xl text-accent">{t(group.title)}</h3>
            <ul className="space-y-3 text-sm">
              {group.icons.map(key => {
                const Icon = icons[key];
                return <li className="flex items-center gap-2" key={key}><Icon aria-hidden size={18} className="shrink-0 text-accent" />{t(amenities.find(a => a.icon === key)?.name ?? "")}</li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </PgSection>
  );
}
