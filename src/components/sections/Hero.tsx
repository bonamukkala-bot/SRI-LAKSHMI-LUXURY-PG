import { translator, type LocaleProps } from "@/data/language";
import { buildings } from "@/data/buildings.generated";
import { choices, home } from "@/data/home";
import { HomeHeroClient } from "./HomeHeroClient";

export function Hero({ lang }: LocaleProps) {
  const t = translator(lang);
  const smallPhoto = buildings.mens.mobile.avif.split(" ")[0];
  return (
    <>
      <link rel="preload" as="image" href={smallPhoto} type="image/avif" fetchPriority="high" media="(max-width: 1023px)" />
      <HomeHeroClient
        smallPhoto={smallPhoto}
        lang={lang}
        location={t(home.location)}
        headingTop={t(home.heading[0])}
        headingBottom={t(home.heading[1])}
        subline={t(home.subline)}
        choices={choices.map(({ theme, href, explore, image }) => ({
          theme,
          href,
          photo: image.card.src,
          label: t(explore),
        }))}
        trust={home.trust.map(t)}
      />
    </>
  );
}
