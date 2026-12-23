import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MessageCircle,
  Plug,
  Shield,
  Snowflake,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { translator, type LocaleProps } from "@/data/language";
import { enquiry, labels, money } from "@/data/pg";
import { chargeTileCopy, deposit, maintenance } from "@/data/shared";
import { whatsappLink } from "@/lib/links";
import type { Pg, RoomType } from "@/lib/types";
import { RoomsMotion } from "./RoomsMotion";
import s from "./RoomsPricing.module.css";

function occupantCount(sharing: RoomType["sharing"]) {
  return Number.parseInt(sharing, 10) || 1;
}

/** Simple single-line icon representing one occupant and one bed. */
function OccupantBedIcon() {
  return (
    <svg
      viewBox="0 0 48 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="9.5" r="4.25" />
      <path d="M16.5 21.5c0-3.9 3.35-6.25 7.5-6.25s7.5 2.35 7.5 6.25" />
      <path d="M6 25v14M42 29v10M6 34h36" />
      <rect x="8" y="27.5" width="32" height="6.5" rx="2" fill="currentColor" fillOpacity="0.14" />
      <rect x="10.25" y="24.5" width="8.5" height="3.5" rx="1.5" fill="var(--cream)" />
      <path d="M22.5 27.5V34" />
    </svg>
  );
}

export function RoomsPricing({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const advanceUrl = whatsappLink(labels.askAdvance(pg.name), pg.whatsapp);

  const tiles = [
    {
      key: "deposit",
      icon: Shield,
      anim: "wiggle" as const,
      label: t(labels.deposit),
      value: money(deposit),
    },
    {
      key: "maintenance",
      icon: Wrench,
      anim: "rotate" as const,
      label: t("Maintenance"),
      value: money(maintenance),
    },
    {
      key: "advance",
      icon: CalendarDays,
      anim: "wiggle" as const,
      label: t("Advance applies"),
      value: null,
      link: { href: advanceUrl, text: t(labels.ask) },
    },
    {
      key: "electricity",
      icon: Plug,
      anim: "pulse" as const,
      label: t(chargeTileCopy.electricity),
      value: t(chargeTileCopy.electricityValue),
    },
    {
      key: "notice",
      icon: Clock,
      anim: "rotate" as const,
      label: t(chargeTileCopy.beforeVacating),
      value: t(chargeTileCopy.noticeValue),
    },
  ];

  return (
    <RoomsMotion>
      <div className={s.ambient} aria-hidden="true" />
      <Container>
        <h2 className={s.headingMask}>
          <span className={s.headingInner}>{t(labels.rooms)}</span>
        </h2>

        <div className={s.cards} data-count={pg.roomTypes.length}>
          {pg.roomTypes.map((room, index) => {
            const count = occupantCount(room.sharing);
            const priceText = money(room.monthlyRent);
            return (
              <article
                key={room.sharing}
                data-room-card
                className={s.card}
                style={{ "--i": index } as CSSProperties}
              >
                <div className={s.cardInner}>
                  <div className={s.spotlight} aria-hidden="true" />

                  <div className={s.stage} aria-hidden="true">
                    <div className={s.occupants} data-occupants={count}>
                      {Array.from({ length: count }, (_, b) => (
                        <span
                          key={b}
                          className={s.glyph}
                          style={{ "--b": b } as CSSProperties}
                        >
                          <OccupantBedIcon />
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className={s.sharing}>{t(room.sharing)}</h3>

                  <p className={s.priceRow}>
                    <strong className={s.priceWrap} data-price-wrap>
                      <span className={s.priceSizer}>{priceText}</span>
                      <span
                        className={s.priceLive}
                        data-price-live
                        data-price-target={room.monthlyRent}
                        aria-hidden="true"
                      >
                        {priceText}
                      </span>
                    </strong>
                    <span className={s.perMonth}>{t(labels.monthly)}</span>
                  </p>

                  <p className={s.cooling}>
                    <Snowflake size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{t(labels.cooling)}</span>
                  </p>

                  <a
                    className={s.cta}
                    href={whatsappLink(enquiry(pg, room), pg.whatsapp)}
                  >
                    <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
                    <span>{t(labels.ask)}</span>
                    <ArrowUpRight size={17} strokeWidth={2.2} className={s.ctaArrow} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <ul className={s.strip}>
          {tiles.map(({ key, icon: Icon, anim, label, value, link }, index) => (
            <li
              key={key}
              className={s.tile}
              data-icon-anim={anim}
              style={{ "--t": index } as CSSProperties}
            >
              <span className={s.tileIcon} aria-hidden="true">
                <Icon size={18} strokeWidth={1.9} />
              </span>
              <span className={s.tileBody}>
                <span className={s.tileLabel}>{label}</span>
                {value && <span className={s.tileValue}>{value}</span>}
                {link && (
                  <a className={s.tileLink} href={link.href}>
                    <span>{link.text}</span>
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </RoomsMotion>
  );
}
