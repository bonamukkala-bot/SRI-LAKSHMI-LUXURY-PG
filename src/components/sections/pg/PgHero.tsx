import { translator, localPath, type LocaleProps } from "@/data/language";
import type { Pg } from "@/lib/types";
import { galleryPhotos } from "@/lib/gallery";
import { serviceYears } from "@/lib/serviceYears";
import { ServiceYears } from "./ServiceYears";
import { GalleryPhoto } from "./GalleryPhoto";
import { compactPrice, newOpening } from "@/data/pg";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { home, headline, heroChips, labels, site, money, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";

export function PgHero({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const photo = galleryPhotos(pg).find(item => item.available && item.category === "Rooms");
  const price = Math.min(...pg.roomTypes.map(room => room.monthlyRent));
  return (
    <section data-location="hero" id="hero" data-price={t(compactPrice(price))} className="relative isolate overflow-hidden bg-linear-to-br from-cream via-accent-soft to-accent/30 py-10 md:py-20">
      <Container className="grid items-center gap-7 md:grid-cols-[1.7fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-accent">{pg.name} · {t(pg.tagline)}</p>
          <h1 className="my-4 text-accent">{t(headline(pg))}</h1>
          <p className="text-lg">{t(labels.intro)}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm font-medium text-accent">
            <li className="rounded-full bg-cream px-3 py-1.5">
              {pg.theme === "mens" ? <ServiceYears opened={pg.openingDate} initial={serviceYears(pg.openingDate)} /> : t(newOpening)}
            </li>
            {heroChips.map(chip => <li className="rounded-full bg-cream px-3 py-1.5" key={chip}>{t(chip)}</li>)}
          </ul>
          <div className="mt-8 flex gap-3 font-semibold *:flex *:min-h-13 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-5">
            <a href={telLink(pg.phone)} className="bg-accent text-accent-contrast"><Phone size={17} aria-hidden />{t(home.call)}</a>
            <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)} className="border border-accent text-accent hover:bg-cream"><MessageCircle size={17} aria-hidden />{home.whatsapp}</a>
          </div>
          <div className="mt-5 flex items-center divide-x divide-accent/40 text-sm font-semibold text-accent">
            {site.properties.map(item => <Link key={item.href} href={localPath(item.href, lang)} aria-current={pg.theme === item.theme ? "page" : undefined}
              className="px-4 py-2 underline underline-offset-4 aria-current:no-underline">{t(item.chip)}</Link>)}
          </div>
        </div>
        <div className="rounded-3xl border border-accent/15 bg-cream p-6 text-center text-accent shadow-sm">
          {photo && <div className="mb-4"><GalleryPhoto photo={photo} hero /></div>}
          <p className="font-medium">{t(labels.start)}</p>
          <p className="mt-2"><strong className="font-heading text-5xl">{money(price)}</strong>{t(labels.monthly)}</p>
        </div>
      </Container>
    </section>
  );
}
