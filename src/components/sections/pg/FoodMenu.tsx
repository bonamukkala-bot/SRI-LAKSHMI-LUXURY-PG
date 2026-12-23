import { foodCopy, mealKeys, mealLabels as rawMealLabels, type Meal } from "@/data/food";
import { translator, type LocaleProps } from "@/data/language";
import { labels } from "@/data/pg";
import type { Pg } from "@/lib/types";
import { FoodMenuInteractive } from "./FoodMenuInteractive";
import s from "./FoodMenu.module.css";

export function FoodMenu({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const { credits } = foodCopy;

  const localizedMealLabels = Object.fromEntries(
    mealKeys.map(key => [key, t(rawMealLabels[key])]),
  ) as Record<Meal, string>;

  const creditsNode = (
    <p className={s.credits}>
      {t(credits.label)}
      {credits.photos.map(photo => (
        <span key={photo.url}>
          {" | "}
          <a href={photo.url}>
            {photo.title} — {photo.author}
          </a>
        </span>
      ))}
      {" | "}
      <a href={credits.licenseUrl}>{credits.license}</a>
      {" | "}
      {t(credits.changes)}
    </p>
  );

  return (
    <FoodMenuInteractive
      title={t(foodCopy.title)}
      note={t(foodCopy.note)}
      prevLabel={t(labels.previousPhoto)}
      nextLabel={t(labels.nextPhoto)}
      meals={mealKeys}
      mealLabels={localizedMealLabels}
      items={pg.food}
      credits={creditsNode}
    />
  );
}
