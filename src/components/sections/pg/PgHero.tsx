import { translator, localPath, type LocaleProps } from "@/data/language";
import type { Pg } from "@/lib/types";
import { galleryPhotos } from "@/lib/gallery";
import { serviceYears } from "@/lib/serviceYears";
import { ServiceYears } from "./ServiceYears";
import { HeroPortrait } from "./HeroPortrait";
import { compactPrice, newOpening } from "@/data/pg";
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
            {line.map((word, i) => (
              <span key={i} className={s.mask}>
                <span style={{ animationDelay: `${160 + (i + (index ? start : 0) + (index === 2 ? 4 : 0)) * 60}ms` }}>{word}</span>
                {" "}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

export function PgHero({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const photo = galleryPhotos(pg).find(item => item.available && item.category === "Rooms");
  const price = Math.min(...pg.roomTypes.map(room => room.monthlyRent));
  const chips = [pg.theme === "mens" ? <ServiceYears key="years" opened={pg.openingDate} initial={serviceYears(pg.openingDate)} /> : t(newOpening), ...heroChips.map(t)];
  return (
    <section data-location="hero" id="hero" data-price={t(compactPrice(price))} className={s.hero}>
      <Container className={s.layout}>
        <div className="min-w-0">
          <p className={s.kicker}>{pg.name} · {t(pg.tagline)}</p>
          <HeroTitle lang={lang} title={t(headline(pg))} />
          <p className={s.intro}>{t(labels.intro)}</p>
          <ul className={s.chips}>
            {chips.map((chip, i) => {
              const Icon = [CalendarDays, AirVent, Wifi, Cctv][i];
              return <li key={i} style={{ animationDelay: `${820 + i * 65}ms` }}><span><Icon size={15} aria-hidden />{chip}</span></li>;
            })}
          </ul>
          <div className={s.actions}>
            <a href={telLink(pg.phone)}><Phone size={17} aria-hidden />{t(home.call)}<ArrowUpRight size={16} aria-hidden /></a>
            <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)}><MessageCircle size={18} aria-hidden />{home.whatsapp}</a>
          </div>
          <div className={s.toggle}>
            {site.properties.map(item => <Link key={item.href} href={localPath(item.href, lang)}
              aria-current={pg.theme === item.theme ? "page" : undefined}>{t(item.chip)}</Link>)}
          </div>
        </div>
        <HeroPortrait price={price} asset={photo?.card} alt={photo ? t(photo.alt) : ""} start={t(labels.start)} monthly={t(labels.monthly)} />
      </Container>
      <ChevronDown className={s.cue} aria-hidden />
    </section>
  );
}
