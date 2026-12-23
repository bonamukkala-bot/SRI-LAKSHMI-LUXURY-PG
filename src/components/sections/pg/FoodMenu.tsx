import { translator, type LocaleProps } from "@/data/language";
import Image from "next/image";
import { foodCopy, mealKeys, mealLabels, dishesFor } from "@/data/food";
import type { Pg } from "@/lib/types";
import { PgSection } from "./PgSection";

export function FoodMenu({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const { credits, featured } = foodCopy;
  return (
    <PgSection lang={lang} id="food" title={foodCopy.title}>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {mealKeys.map(key => <div key={key}>
          <h3 className="text-xl text-accent">{t(mealLabels[key])}</h3>
          <p className="mt-2 text-sm leading-6">{dishesFor(key)}</p>
        </div>)}
      </div>
      <p className="mt-6 text-sm text-muted">{t(foodCopy.note)}</p>
      <div className="mt-3 flex snap-x gap-4 overflow-x-auto pb-4" tabIndex={0}>
        {pg.food.filter(item => featured.includes(item.id)).map(item => (
          <figure key={item.id} className="w-52 shrink-0 snap-start">
            <Image src={item.image} alt={item.imageAlt} width={208} height={156} loading="lazy" className="aspect-4/3 rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm font-semibold">{item.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs leading-5 text-muted">{t(credits.label)}
        {credits.photos.map(photo => <span key={photo.url}> | <a className="underline" href={photo.url}>{photo.title} — {photo.author}</a></span>)}
        {" | "}<a className="underline" href={credits.licenseUrl}>{credits.license}</a> | {t(credits.changes)}
      </p>
    </PgSection>
  );
}
