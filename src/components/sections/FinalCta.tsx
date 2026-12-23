import { translator, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { home } from "@/data/home";
import { telLink, whatsappLink } from "@/lib/links";
import { MessageCircle, Phone } from "lucide-react";

export function FinalCta({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section data-location="final_cta" className="bg-brand py-16 text-cream md:py-24">
      <Container className="text-center">
        <h2><span className="heading-inner">{t(home.ctaHeading)}</span></h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold *:inline-flex *:min-h-13 *:items-center *:justify-center *:gap-2 *:rounded-full *:px-6 *:focus-visible:outline-cream">
          <a href={telLink()} className="bg-cream text-brand hover:bg-white">
            <Phone size={18} aria-hidden />{t(home.call)}
          </a>
          <a href={whatsappLink()} className="border border-cream hover:bg-white/10">
            <MessageCircle size={18} aria-hidden />{home.whatsapp}
          </a>
        </div>
      </Container>
    </section>
  );
}
