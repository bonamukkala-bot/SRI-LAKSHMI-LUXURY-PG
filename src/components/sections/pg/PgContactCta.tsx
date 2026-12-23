import { translator, type LocaleProps } from "@/data/language";
import { MessageCircle, Navigation, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { home, labels, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";
import type { Pg } from "@/lib/types";

export function PgContactCta({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  return (
    <section data-location="pg_cta" id="contact" className="bg-accent py-16 text-center text-accent-contrast md:py-24">
      <Container>
        <ScrollReveal>
          <p className="mb-4 font-semibold uppercase tracking-widest sm:text-xs">{t(labels.contact)}</p>
          <h2><span className="heading-inner">{pg.name}</span></h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold *:inline-flex *:items-center *:gap-2 *:rounded-full *:border *:px-5 *:py-3 *:focus-visible:outline-white">
            <a href={telLink(pg.phone)} className="bg-cream text-accent"><Phone size={17} aria-hidden />{t(home.call)}</a>
            <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)}><MessageCircle size={17} aria-hidden />{home.whatsapp}</a>
            <a href={pg.googleMapsUrl}><Navigation size={17} aria-hidden />{t(home.directions)}</a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
