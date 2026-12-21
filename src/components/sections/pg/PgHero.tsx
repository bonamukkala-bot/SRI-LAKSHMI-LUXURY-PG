import type { Pg } from "@/lib/types";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { home, locationLabel, site, startingPrice, switchPrompt, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";

export function PgHero({ pg }: { pg: Pg }) {
  const other = site.properties.find(property => property.theme !== pg.theme)!;
  return (
    <section data-location="hero" id="hero" className="relative isolate overflow-hidden bg-linear-to-br from-cream via-accent-soft to-accent/30 py-10 md:py-20">
      <div aria-hidden className="absolute -right-16 bottom-0 -z-10 hidden h-[86%] w-[46%] rounded-t-full bg-linear-to-tr from-accent/60 to-accent/10 md:block">
        {[10, 20, 30].map(inset => (
          <div key={inset} style={{ inset: `${inset}% ${inset}% 0` }} className="absolute rounded-t-full border border-white/50" />
        ))}
      </div>
      <Container>
        <Link prefetch={false} href={other.href} className="inline-flex max-w-full items-center gap-1 text-balance font-semibold text-accent underline underline-offset-4 md:text-sm">
          {switchPrompt(other.name)} <ArrowUpRight className="shrink-0" size={16} aria-hidden />
        </Link>
        <ScrollReveal className="mt-12 md:max-w-[60%]">
          <p className="flex items-center gap-2 font-semibold text-accent"><MapPin size={18} aria-hidden />{locationLabel(pg)}</p>
          <h1 className="my-4 text-accent">{pg.name}</h1>
          <p className="text-balance text-lg md:text-xl">{pg.tagline}</p>
          <p className="mt-6 inline-block rounded-full bg-cream px-4 py-2 text-sm font-semibold text-accent">{startingPrice(pg)}</p>
          <div className="mt-8 flex gap-3 font-semibold *:flex *:min-h-13 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-5">
            <a href={telLink(pg.phone)} className="bg-accent text-accent-contrast"><Phone size={17} aria-hidden />{home.call}</a>
            <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)} className="border border-accent text-accent hover:bg-cream"><MessageCircle size={17} aria-hidden />{home.whatsapp}</a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
