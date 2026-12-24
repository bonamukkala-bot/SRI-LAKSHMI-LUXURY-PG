import { translator, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { pgs, site, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

export function LocationContact({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section data-location="location_contact" className="pt-8 pb-16 md:pt-12 md:pb-24">
      <Container>
        <SectionHeading>{t(home.locationsHeading)}</SectionHeading>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {pgs.map((pg) => (
            <article key={pg.slug} data-theme={pg.theme} className="flex flex-col rounded-3xl bg-accent-soft p-5 lg:p-8">
              <MapPin className="mb-5 text-accent" aria-hidden />
              <h3 className="text-accent">{pg.name}</h3>
              <address className="mt-3 grow not-italic">{pg.fullAddress || t(site.addressPending)}</address>
              {pg.landmarks.some(place => place.approximateDistanceKm != null) && <><h4 className="mt-7 font-body text-sm font-bold tracking-normal text-accent">{t(home.nearby)}</h4>
              <ul className="mb-6 text-sm">
                {pg.landmarks.filter(place => place.approximateDistanceKm != null).map(({ name, approximateDistanceKm }) => (
                  <li key={name} className="flex justify-between gap-2 border-b border-accent/15 py-3">
                    {name}{approximateDistanceKm != null && <span className="whitespace-nowrap tabular-nums">≈ {approximateDistanceKm} {t(home.distanceUnit)}</span>}
                  </li>
                ))}
              </ul></>}
              <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-accent *:flex *:min-h-12 *:items-center *:justify-center *:gap-2 *:rounded-full xl:grid-cols-[1fr_1.3fr_1.6fr]">
                <a href={telLink(pg.phone)} className="border border-accent hover:bg-white/50">
                  <Phone size={16} aria-hidden />{t(home.call)}
                </a>
                <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)} className="border border-accent hover:bg-white/50">
                  <MessageCircle size={16} aria-hidden />{home.whatsapp}
                </a>
                <a href={pg.googleMapsUrl} className="col-span-2 bg-accent text-accent-contrast hover:brightness-110 xl:col-span-1">
                  <Navigation size={16} aria-hidden />{t(home.directions)}
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
