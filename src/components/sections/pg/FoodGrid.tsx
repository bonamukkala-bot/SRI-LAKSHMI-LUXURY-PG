"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { foodCopy, mealKeys, mealLabels, type FoodItem, type Meal } from "@/data/food";
import { allLabel } from "@/data/pages";

type Dish = FoodItem & { available: boolean };
const filters = ["all", ...mealKeys] as const;

function FoodCard({ item }: { item: Dish }) {
  const [failed, setFailed] = useState(false);
  const photo = item.available && !failed;
  const diet = foodCopy.diet[item.diet];
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white motion-safe:transition-transform md:motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-linear-to-br from-accent-soft via-cream to-accent/20">
        {photo ? (
          <Image fill loading="lazy" src={item.image} alt={item.imageAlt}
            sizes="(min-width: 1152px) 249px, (min-width: 1024px) calc((100vw - 156px) / 4), (min-width: 768px) calc((100vw - 136px) / 3), (min-width: 640px) calc(50vw - 58px), calc(50vw - 26px)"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 md:motion-safe:group-hover:scale-105"
            onError={() => setFailed(true)} />
        ) : (
          <span aria-hidden className="absolute inset-2 grid place-items-center rounded-xl border border-white/80 px-2 text-center font-heading text-base leading-tight text-balance text-accent sm:text-xl">{item.name}</span>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-1">
          <div className="flex flex-wrap gap-1">
            {item.meals.map(meal => (
              <span key={meal} className="rounded-full bg-accent-soft px-2 py-1 text-xs font-semibold text-accent">{mealLabels[meal]}</span>
            ))}
          </div>
          <span title={diet} className={item.diet === "veg" ? "text-green-800" : "text-red-700"}>
            <span className="sr-only">{diet}</span>
            <span className="block rounded-xs border p-0.5"><span className="block size-2.5 rounded-full bg-current" /></span>
          </span>
        </div>
        <h3 className="mt-3 text-base leading-snug sm:text-xl">{item.name}</h3>
        {item.meals.includes("special") && <p className="mt-2 text-sm text-muted">{foodCopy.frequency}</p>}
      </div>
    </article>
  );
}

export function FoodGrid({ items }: { items: Dish[] }) {
  const [filter, setFilter] = useState<Meal | "all">("all");
  const visible = items.filter(item => filter === "all" || item.meals.includes(filter));
  return (
    <>
      <div role="group" aria-label={foodCopy.filters} className="mb-6 flex flex-wrap gap-2">
        {filters.map(key => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
            className="min-h-11 rounded-full border border-accent/30 px-4 font-semibold text-accent hover:bg-accent-soft aria-pressed:bg-accent aria-pressed:text-accent-contrast">
            {key === "all" ? allLabel : mealLabels[key]}
          </button>
        ))}
      </div>
      <div key={filter} className="grid auto-rows-fr grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, index) => (
          <ScrollReveal className="grid min-w-0" key={item.id} delay={(index % 4) * 0.055}>
            <FoodCard item={item} />
          </ScrollReveal>
        ))}
      </div>
    </>
  );
}
