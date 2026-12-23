import { MessageCircle, Navigation, Phone } from "lucide-react";
import { localPath, translator, type LocaleProps } from "@/data/language";
import { home, labels, visitMessage } from "@/data";
import { site } from "@/data/site";
import { telLink, whatsappLink } from "@/lib/links";
import type { Pg } from "@/lib/types";
import { ClosingMotion } from "../layout/ClosingMotion";
import { MagneticButton } from "../ui/motion";
import styles from "../layout/Closing.module.css";

export function FinalCta({ lang, pg }: LocaleProps & { pg?: Pg }) {
  const t = translator(lang);
  const actions = [
    { Icon: Phone, label: t(home.call), href: telLink(pg?.phone) },
    {
      Icon: MessageCircle,
      label: home.whatsapp,
      href: pg
        ? whatsappLink(visitMessage(pg.name), pg.whatsapp)
        : whatsappLink(),
    },
    {
      Icon: Navigation,
      label: t(home.directions),
      href: pg?.googleMapsUrl ?? "#directions",
    },
  ];
  return (
    <ClosingMotion>
      <section
        id={pg ? "contact" : undefined}
        data-motion
        data-location={pg ? "pg_cta" : "final_cta"}
        className={styles.band}
      >
        <div aria-hidden className={styles.art}>
          <div className={styles.light} />
        </div>
        <p className={styles.kicker}>
          {t(pg ? labels.contact : home.ctaHeading)}
        </p>
        <h2>
          <span>{pg?.name ?? site.hostelName}</span>
        </h2>
        {!pg && (
          <div className={styles.choices}>
            {site.properties.map((property) => (
              <a key={property.theme} href={localPath(property.href, lang)}>
                {t(property.shortName)}
              </a>
            ))}
          </div>
        )}
        <div className={styles.actions}>
          {actions.map(({ Icon, label, href }, i) => (
            <div key={label}>
              {i < 2 ? (
                <MagneticButton className="w-full" strength={6}>
                  <a className={styles.button} href={href}>
                    <Icon size={19} aria-hidden />
                    {label}
                  </a>
                </MagneticButton>
              ) : (
                <a className={styles.button} href={href}>
                  <Icon size={19} aria-hidden />
                  {label}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </ClosingMotion>
  );
}
