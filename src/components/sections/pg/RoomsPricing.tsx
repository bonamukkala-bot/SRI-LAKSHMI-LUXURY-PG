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
import { enquiry, labels, money, roomPhotoLabel } from "@/data/pg";
import { chargeTileCopy, deposit, maintenance } from "@/data/shared";
import { whatsappLink } from "@/lib/links";
import type { Pg, RoomType } from "@/lib/types";
import { RoomLayout } from "./RoomLayout";
import { RoomPhoto } from "./RoomPhoto";
import { RoomsMotion } from "./RoomsMotion";
import s from "./RoomsPricing.module.css";

function occupantCount(sharing: RoomType["sharing"]) {
  return Number.parseInt(sharing, 10) || 1;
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
            const hasPhotos = Boolean(room.images && room.images.length > 0);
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

                  <div className={s.stage}>
                    {hasPhotos && room.images ? (
                      <RoomPhoto
                        images={room.images}
                        sharing={room.sharing}
                        objectPosition={room.objectPosition}
                        note={room.note ?? (room.confirmed === false ? "Illustrative image" : undefined)}
                        theme={pg.theme}
                        label={t(roomPhotoLabel(room.sharing))}
                        index={index}
                      >
                        <RoomLayout count={count} />
                      </RoomPhoto>
                    ) : <RoomLayout count={count} />}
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
