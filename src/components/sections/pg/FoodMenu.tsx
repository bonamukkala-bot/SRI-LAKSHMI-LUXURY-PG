import { existsSync } from "node:fs";
import { join } from "node:path";
import { MessageCircle } from "lucide-react";
import type { Pg } from "@/lib/types";
import { whatsappLink } from "@/lib/links";
import { foodCopy } from "@/data/food";
import { home } from "@/data/home";
import { PgSection } from "./PgSection";
import { FoodGrid } from "./FoodGrid";

export function FoodMenu({ pg }: { pg: Pg }) {
  const { credits } = foodCopy;
  const items = pg.food.map(item => ({
    ...item, available: existsSync(join(process.cwd(), "public", item.image)),
  }));

  return (
    <PgSection id="food" title={foodCopy.title}>
      <p className="-mt-4 mb-6 text-muted">{foodCopy.intro}</p>
      <FoodGrid items={items} />
      <p className="mt-4 text-xs leading-relaxed text-muted">
        {credits.label} ? {credits.photos.map(photo => (
          <span key={photo.url}>
            <a className="underline" href={photo.url}>{photo.title}</a> by {photo.author} ? {" "}
          </span>
        ))}
        <a className="underline" href={credits.licenseUrl}>{credits.license}</a> ? {credits.changes}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-accent-soft p-5 text-accent">
        <p>{foodCopy.note}</p>
        <a href={whatsappLink(foodCopy.message(pg.name), pg.whatsapp)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-accent-contrast">
          <MessageCircle size={18} aria-hidden />{home.whatsapp}
        </a>
      </div>
    </PgSection>
  );
}
