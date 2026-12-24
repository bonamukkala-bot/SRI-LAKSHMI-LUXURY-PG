"use client";

import { FoodCard } from "./FoodCard";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Container } from "@/components/ui/Container";
import { creditsPage, foodCopy, mealKeys, mealLabels, type Meal } from "@/data/food";
import { localPath, translator, type LocaleProps } from "@/data/language";
import { whatsappLink } from "@/lib/links";
import type { Pg } from "@/lib/types";
import s from "./FoodMenu.module.css";

export function FoodMenu({ lang, pg }: LocaleProps & { pg: Pick<Pg, "name" | "food"> }) {
  const t = translator(lang);
  const [meal, setMeal] = useState<Meal>("breakfast");

  const [previous, setPrevious] = useState<Meal | null>(null);
  function select(next: Meal) {
    if (next === meal) return;
    setPrevious(matchMedia("(prefers-reduced-motion: reduce)").matches ? null : meal);
    setMeal(next);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = mealKeys.length;
    const next = { ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(mealKeys[next]);
    document.getElementById("food-tab-" + mealKeys[next])?.focus();
  }

  return (
    <section id="food" className={s.section} aria-labelledby="food-heading">
      <Container>
        <h2 id="food-heading" className="text-accent"><span className="heading-inner">{t(foodCopy.title)}</span></h2>
        <p className="mt-3 text-muted md:text-lg">{t(foodCopy.subline)}</p>
        <div role="tablist" aria-labelledby="food-heading" className={s.tabs}>
          {mealKeys.map((key, index) => (
            <button key={key} type="button" role="tab" id={"food-tab-" + key}
              aria-selected={meal === key} aria-controls={"food-panel-" + key}
              tabIndex={meal === key ? 0 : -1} onClick={() => select(key)}
              onKeyDown={event => navigate(event, index)}>
              {t(mealLabels[key])}
            </button>
          ))}
        </div>
        <div className={s.panels}>
          {mealKeys.map(key => (
            <div key={key} role="tabpanel" inert={meal !== key} data-leaving={previous === key}
              onAnimationEnd={event => { if (event.target === event.currentTarget && previous === key) setPrevious(null); }} tabIndex={0} hidden={meal !== key && previous !== key}
              id={"food-panel-" + key} aria-labelledby={"food-tab-" + key}>
              {(meal === key || previous === key) && <ul className={s.grid}>
                {pg.food.filter(item => item.meals.includes(key)).map((item, index) => (
                  <FoodCard key={item.id} item={item} delay={index * 45}>
                    <div className={s.caption}>
                      <span role="img" aria-label={t(foodCopy[item.diet])} data-diet={item.diet} />
                      <strong>{t(item.name)}</strong>
                      {item.note && <small>{t(item.note)}</small>}
                    </div>
                  </FoodCard>
                ))}
              </ul>}
            </div>
          ))}
        </div>
        <div className="mt-7 text-center">
          <a className={s.ask} href={whatsappLink(pg.name + " — " + t(foodCopy.message))}>
            <MessageCircle aria-hidden size={19} />{t(foodCopy.ask)}
          </a>
          <p className="mt-3 text-xs leading-5 text-muted">{t(foodCopy.note)}{" "}
            <Link prefetch={false} className="font-semibold text-accent underline underline-offset-2" href={localPath(creditsPage.href, lang)}>
              {t(creditsPage.name)}
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
