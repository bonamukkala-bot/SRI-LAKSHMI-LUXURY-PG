import { Fragment } from "react";
import { ArrowUpRight, BedDouble, CalendarDays, KeyRound, MapPin, MessageCircle, Navigation, Users } from "lucide-react";
import { translator, type LocaleProps } from "@/data/language";
import type { HostelPg } from "@/data/shared";
import { labels, trustBadge, site, sections, visitMessage } from "@/data";
import { chat } from "@/data/chatbot";
import { overviewHighlights } from "@/data/overview";
import { whatsappLink } from "@/lib/links";
import { Container } from "@/components/ui/Container";
import { OverviewMotion } from "./OverviewMotion";
import s from "./PgOverview.module.css";

export function PgOverview({ lang, pg }: LocaleProps & { pg: HostelPg }) {
  const t = translator(lang);
  const title = lang === "te" ? t("About this hostel") : `${labels.overview} ${pg.displayName}`;
  const facts = [
    { icon: CalendarDays, label: labels.opened, value: t(trustBadge(pg)) },
    { icon: MapPin, label: labels.address, value: <>
      {t(pg.fullAddress || pg.city)}
      <a className={s.directions} href={pg.googleMapsUrl} target="_blank" rel="noopener noreferrer">
        <Navigation size={13} aria-hidden />{t(chat.directions)}
      </a>
    </> },
    { icon: Users, label: labels.audience, value: t(site.residents) },
    { icon: BedDouble, label: sections.rooms, value:
      <ul className={s.pills}>{[...pg.roomTypes].reverse().map(({ sharing }) =>
        <li key={sharing}>{t(sharing)}</li>)}</ul> },
  ];
  return (
    <OverviewMotion>
      <Container className={s.layout}>
        <div className={s.copy}>
          <div className={s.label}>{t(labels.overview)}</div>
          <h2 aria-label={title}>{title.split(" ").map((word, i) =>
            <Fragment key={i}>{i > 0 && " "}<span><span>{word}</span></span></Fragment>)}</h2>
          {pg.overview.map(text => <p key={text}>
            {t(text).split(overviewHighlights[lang]).map((part, i) => i % 2 ?
              <mark key={i} style={{ animationDelay: `${820 + i * 22}ms` }}>{part}</mark> : part)}
          </p>)}
          <a className={s.ask} href={whatsappLink(visitMessage(pg.name), pg.whatsapp)}>
            <MessageCircle size={18} aria-hidden />{t(labels.ask)}<ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
        <aside className={s.card}>
          <h3><KeyRound size={21} aria-hidden />{t(labels.facts)}</h3>
          <dl>
            {facts.map(({ icon: Icon, label, value }, i) => (
              <div key={label} tabIndex={0} className={s.row} style={{ animationDelay: `${350 + i * 80}ms` }}>
                <dt><span style={{ animationDelay: `${460 + i * 80}ms` }}><Icon size={17} aria-hidden /></span>{t(label)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </OverviewMotion>
  );
}
