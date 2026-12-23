import { translator, type LocaleProps } from "@/data/language";
import { choices, home } from "@/data/home";
import { HomeHeroClient } from "./HomeHeroClient";

export function Hero({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <HomeHeroClient
      lang={lang}
      location={t(home.location)}
      headingTop={t(home.heading[0])}
      headingBottom={t(home.heading[1])}
      subline={t(home.subline)}
      choices={choices.map(({ theme, href, explore }) => ({
        theme,
        href,
        label: t(explore),
      }))}
      trust={home.trust.map(t)}
    />
  );
}
