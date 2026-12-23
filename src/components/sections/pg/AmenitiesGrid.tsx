import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { amenities, groups } from "@/data/amenities";
import { translator, type LocaleProps } from "@/data/language";
import { sections } from "@/data/pg";
import { AmenityIcon, type AmenityIconKey } from "./AmenityIcon";
import { AmenitiesMotion } from "./AmenitiesMotion";
import s from "./AmenitiesGrid.module.css";

const groupClasses: Record<(typeof groups)[number]["title"], { outer: string; list: string }> = {
  Comfort: { outer: s.groupComfort, list: s.tilesComfort },
  Laundry: { outer: s.groupLaundry, list: s.tilesLaundry },
  Food: { outer: s.groupFood, list: s.tilesFood },
  "Safety and parking": { outer: s.groupSafety, list: s.tilesSafety },
};

const tileClasses: Partial<Record<AmenityIconKey, string>> = {
  Wifi: `${s.tileWideMobile} ${s.tileWifi}`,
  Droplets: `${s.tileWideMobile} ${s.tileWater}`,
  Utensils: `${s.tileWideMobile} ${s.tileFood}`,
};

export function AmenitiesGrid({ lang }: LocaleProps) {
  const t = translator(lang);
  let staggerIndex = 0;

  return (
    <AmenitiesMotion>
      <div className={s.bgDots} aria-hidden="true" />
      <div className={s.bgBlob} aria-hidden="true" />
      <Container>
        <h2 className={s.headingMask}>
          <span className={s.headingInner}>{t(sections.amenities)}</span>
        </h2>

        <div className={s.bento}>
          {groups.map((group, groupIndex) => {
            const cls = groupClasses[group.title];
            return (
              <div
                key={group.title}
                className={`${s.group} ${cls.outer}`}
                style={{ "--g": groupIndex } as CSSProperties}
              >
                <div className={s.groupHeader}>
                  <h3 className={s.groupTitle}>{t(group.title)}</h3>
                  <span className={s.groupLine} aria-hidden="true" />
                </div>

                <ul className={`${s.tiles} ${cls.list}`}>
                  {group.icons.map(key => {
                    const name = amenities.find(a => a.icon === key)?.name ?? "";
                    const index = staggerIndex++;
                    const extraClass = tileClasses[key] ?? "";
                    return (
                      <li
                        key={key}
                        tabIndex={0}
                        data-amenity-tile
                        data-icon={key}
                        className={`${s.tile} ${extraClass}`}
                        style={{ "--i": index } as CSSProperties}
                      >
                        <div className={s.tileInner}>
                          <div className={s.spotlight} aria-hidden="true" />
                          <span className={s.iconCircle} aria-hidden="true">
                            <AmenityIcon icon={key} />
                          </span>
                          <span className={s.label}>{t(name)}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </AmenitiesMotion>
  );
}
