import { translator, localPath, type LocaleProps } from "@/data/language";
import { Fragment } from "react";
import type { Pg } from "@/lib/types";
import Image from "next/image";
import { buildings } from "@/data/buildings.generated";
import { buildingAlt } from "@/data/pg";
import { serviceYears } from "@/lib/serviceYears";
import { ServiceYears } from "./ServiceYears";
import { HeroPortrait } from "./HeroPortrait";
import { newOpening } from "@/data/pg";
import Link from "next/link";
import { AirVent, ArrowUpRight, CalendarDays, Cctv, ChevronDown, MessageCircle, Phone, Wifi } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { home, headline, heroChips, labels, site, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";
import s from "./PgHero.module.css";

function HeroTitle({ title, lang }: LocaleProps & { title: string }) {
  const words = title.split(" ");
  const start = words.indexOf("DLF") - (lang === "en" ? 1 : 0);
  const lines = [words.slice(0, start), words.slice(start, start + 4), words.slice(start + 4)];
  return (
    <h1 className={s.title} aria-label={title}>
      {lines.map((line, index) => (
        <span key={index} className={s.line}>
          <span className={index === 1 ? s.mark : undefined}>
            {line.map((word, i) => {
              const step = i + (index ? start : 0) + (index === 2 ? 4 : 0);
              return <Fragment key={i}>
                {i > 0 && " "}
                <span className={s.mask}>
                  <span style={{ animationDelay: 160 + step * 60 + "ms" }}>{word}</span>
                </span>
              </Fragment>;
            })}
          </span>
        </span>
      ))}
    </h1>
  );
}

export function PgHero({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const photo = buildings[pg.theme];
  const sizes = "(max-width: 767px) 100vw, clamp(820px, 100vw, 1772px)";
  const price = Math.min(...pg.roomTypes.map(room => room.monthlyRent));
  const chips = [pg.theme === "mens" ? <ServiceYears key="years" opened={pg.openingDate} initial={serviceYears(pg.openingDate)} /> : t(newOpening), ...heroChips.map(t)];
  return (
    <section data-location="hero" id="hero" className={s.hero}>
      <link rel="preload" as="image" type="image/avif" fetchPriority="high" media="(max-width: 767.98px)" imageSrcSet={photo.mobile.avif} imageSizes={sizes} />
      <link rel="preload" as="image" type="image/avif" fetchPriority="high" media="(min-width: 768px)" imageSrcSet={photo.desktop.avif} imageSizes={sizes} />
      <div className={s.panel}>
        <picture>
          {(["mobile", "desktop"] as const).map(mode => {
            const media = mode === "mobile" ? "(max-width: 767.98px)" : undefined;
            return (["avif","webp"] as const).map(format =>
              <source key={mode + format} media={media} type={"image/" + format} sizes={sizes} srcSet={photo[mode][format]} />
            );
          })}
          {/* Inline fallback prevents a second download for a different crop. */}
          <Image src={photo.blur} alt={t(buildingAlt[pg.theme])} fill priority fetchPriority="high"
            sizes={sizes} />
        </picture>
      </div>
      <Container className={s.layout}>
        <div className="min-w-0">
          <p className={s.kicker}>{pg.name} · {t(pg.tagline)}</p>
          <HeroTitle lang={lang} title={t(headline(pg))} />
          <p className={s.intro}>{t(labels.intro)}</p>
          <ul className={s.chips}>
            {chips.map((chip, i) => {
              const Icon = [CalendarDays, AirVent, Wifi, Cctv][i];
              return <li key={i} style={{ "--step": i + 7, animationDelay: `${820 + i * 65}ms` } as React.CSSProperties}><span><Icon size={15} aria-hidden />{chip}</span></li>;
            })}
          </ul>
          <div className={s.actions}>
            <a href={telLink(pg.phone)}><Phone size={17} aria-hidden />{t(home.call)}<ArrowUpRight size={16} aria-hidden /></a>
            <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)}><MessageCircle size={18} aria-hidden />{home.whatsapp}</a>
          </div>
          <div className={s.toggle}>
            {site.properties.map(item => <Link prefetch={false} key={item.href} href={localPath(item.href, lang)}
              aria-current={pg.theme === item.theme ? "page" : undefined}>{t(item.chip)}</Link>)}
          </div>
        </div>
        <HeroPortrait price={price} start={t(labels.start)} monthly={t(labels.monthly)} />
      </Container>
      <ChevronDown className={s.cue} aria-hidden />
    </section>
  );
}
