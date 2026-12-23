import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { home } from "@/data/home";
import { translator, localPath, type LocaleProps } from "@/data/language";
import { navigation, site } from "@/data/site";
import { creditsPage } from "@/data/food";
import { privacy } from "@/data/privacy";
import {
  directionsLink,
  formatPhone,
  telLink,
  whatsappLink,
} from "@/lib/links";
import { ClosingMotion, CopyrightYear } from "./ClosingMotion";
import { LanguageToggle } from "./LanguageToggle";
import styles from "./Closing.module.css";

function Locations({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section
      id="directions"
      tabIndex={-1}
      data-motion
      className={styles.locations}
    >
      <h2>{t("Our locations")}</h2>
      <div className={styles.cards}>
        {site.properties.map((property) => {
          const { name, theme, address, whatsapp } = property;
          return (
            <div className={styles.card} key={theme} data-theme={theme}>
              <h3>{t(name)}</h3>
              <address>{address || t(site.addressPending)}</address>
              <a href={whatsappLink(name, whatsapp)}>
                <span>{home.whatsapp}</span>{" "}
                <span>{formatPhone(whatsapp)}</span>
              </a>
              <a
                href={directionsLink(property)}
                aria-label={t(`Get Directions to ${name}`)}
              >
                {t(home.directions)} <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Footer({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <footer data-location="footer" className={styles.footer}>
      <ClosingMotion>
        <div className={styles.rule} data-motion aria-hidden />
        <div className={styles.content}>
          <div className={styles.columns}>
            <div className={styles.brand} data-motion>
              <Logo placement="footer" />
              <p>{t(site.tagline)}</p>
              <a href={telLink()}>
                <Phone aria-hidden size={17} />
                {formatPhone(site.phone)}
              </a>
              <a className={styles.button} href={whatsappLink()}>
                <MessageCircle aria-hidden size={18} />
                {home.whatsapp}
              </a>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
            <Locations lang={lang} />
            <nav
              aria-label={t("Quick links")}
              data-motion
              className={styles.quick}
            >
              <h2>{t("Quick links")}</h2>
              <div>
                {[...navigation, privacy, creditsPage].map(({ name, href }) => (
                  <Link
                    prefetch={false}
                    key={href}
                    className={href === creditsPage.href ? "text-sm" : undefined}
                    href={localPath(href, lang)}
                  >
                    <span>{t(name)}</span>
                  </Link>
                ))}
              </div>
            </nav>
          </div>
          <div className={styles.base} data-motion>
            <p>
              © <CopyrightYear year={new Date().getFullYear()} />{" "}
              {site.hostelName}. {t("All rights reserved.")}
            </p>
            <LanguageToggle menu />
            <a href="#main-content">
              {t("Back to top")}
              <ArrowUp size={16} aria-hidden />
            </a>
          </div>
          <p
            aria-hidden="true"
            data-motion
            className="pointer-events-none mt-8 select-none overflow-hidden text-center font-heading text-[clamp(3rem,11vw,8.5rem)] leading-none tracking-[-0.04em] text-brand/[0.06]"
          >
            {site.shortName}
          </p>
        </div>
      </ClosingMotion>
    </footer>
  );
}
