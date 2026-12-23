import { translator, localPath, type LocaleProps } from "@/data/language";
import { Logo } from "@/components/Logo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/data/site";
import { privacy } from "@/data/privacy";
import { directionsLink, formatPhone, telLink, whatsappLink } from "@/lib/links";

export function Footer({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <footer data-location="footer" className="mt-auto border-t border-border bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-12">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <Logo placement="footer" />
            <p className="mb-5 mt-2 text-muted">{t(site.tagline)}</p>
            <div className="flex flex-col items-start text-brand *:py-2 hover:*:underline">
              <a href={telLink()}>{formatPhone(site.phone)}</a>
              <a href={whatsappLink()}>WhatsApp</a>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
          </div>
          <section id="directions" tabIndex={-1} className="space-y-5">
            <h2 className="text-xl">{t("Our locations")}</h2>
            {site.properties.map(property => {
              const { name, theme, address, whatsapp } = property;
              return (
              <div key={theme} data-theme={theme}>
                <h3 className="font-body text-base font-semibold tracking-normal text-accent">{t(name)}</h3>
                <address className="mt-1 not-italic text-muted">{address || t(site.addressPending)}</address>
                <a className="block py-2 text-sm font-semibold text-accent hover:underline" href={whatsappLink(name, whatsapp)}>WhatsApp {formatPhone(whatsapp)}</a>
                <a className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-accent hover:underline" href={directionsLink(property)} aria-label={t(`Get Directions to ${name}`)}>
                  {t("Get Directions")} <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
              );
            })}
          </section>
          <nav aria-label={t("Quick links")} className="flex flex-col items-start">
            <h2 className="mb-3 text-xl">{t("Quick links")}</h2>
            {[...navigation, privacy].map(({ name, href }) => (
              <Link prefetch={false} key={href} href={localPath(href, lang)} className="py-2 text-sm text-muted hover:text-brand hover:underline">{t(name)}</Link>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. {t("All rights reserved.")}
        </p>
      </div>
    </footer>
  );
}
