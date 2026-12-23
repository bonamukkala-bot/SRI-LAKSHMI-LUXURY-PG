import { translator, type LocaleProps } from "@/data/language";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { DayInLifeClient } from "./DayInLifeClient";

export function DayInLife({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <DayInLifeClient
      heading={t(home.dayHeading)}
      scenes={site.dayInLife.map(({ time, label }) => ({
        time: t(time),
        label,
      }))}
    />
  );
}
