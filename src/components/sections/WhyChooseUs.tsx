import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { translator, type LocaleProps } from "@/data/language";
import { whyContent, whyTiles } from "@/data/why";
import { Facilities } from "./Facilities";
import s from "./Why.module.css";

export function WhyChooseUs({ lang }: LocaleProps) {
  const t = translator(lang);
  const { photo, caption, buildings, links, location, directions } = whyTiles;
  return (
    <Facilities content={whyContent(t)}>
      <figure className={s.tile}>
        <Image src={photo.src} alt={t(photo.alt)} fill sizes="(min-width: 640px) 340px, 90vw" />
        <figcaption>{t(caption).replace(/\.$/, "")}</figcaption>
      </figure>
      <div className={s.tile}>
        <div className={s.buildings}>
          {buildings.map(src => <Image key={src} src={src} alt="" width={320} height={320} />)}
        </div>
        <span className={s.pin}><MapPin size={22} aria-hidden /></span>
        <h3>{t(location)}</h3>
        {links.map(({ href, label, theme }) => (
          <a key={theme} href={href} data-pg={theme} target="_blank" rel="noopener noreferrer">
            {t(directions)} · {t(label)} <ArrowUpRight size={16} aria-hidden />
          </a>
        ))}
      </div>
    </Facilities>
  );
}
