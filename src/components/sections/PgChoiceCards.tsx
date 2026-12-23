import { translator, localPath, type LocaleProps } from "@/data/language";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { choices, home } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PgChoiceCards({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section className="py-16 md:py-24">
      <Container>
        <ScrollReveal><SectionHeading>{t(home.choiceHeading)}</SectionHeading></ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {choices.map(({ theme, name, location, href, price, badge, image, amenities }, index) => (
            <ScrollReveal key={theme} delay={index * 0.1}>
              <Link prefetch={false} href={localPath(href, lang)} data-location="pg_cards" data-action="pg_card" data-theme={theme}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white/60 shadow-sm motion-safe:transition-transform motion-safe:duration-300 md:motion-safe:hover:-translate-y-1">
                <div className="relative h-40 overflow-hidden bg-stone-100 lg:h-56">
                  {image?.published && image.card ? (
                    <Image {...image.card} alt={t(image.alt)} placeholder="blur" loading="lazy"
                      sizes="(min-width: 1152px) 516px, (min-width: 768px) calc(50vw - 60px), calc(100vw - 40px)"
                      className="h-full w-full object-cover object-[center_70%]" />
                  ) : <div className="grid h-full place-items-center text-muted"><MapPin aria-hidden size={40} /></div>}
                </div>
                <div className="flex flex-1 flex-col items-start p-6 lg:p-8">
                  <h3 className="text-accent">{name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden />{location}</p>
                  <p className="mt-3 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">{t(badge)}</p>
                  <p className="mt-5 text-lg font-semibold">{t(price)}</p>
                  <ul className="mb-6 mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                    {amenities.map((item) => <li key={item} className="flex items-center gap-1"><Check size={15} className="text-accent" aria-hidden />{t(item)}</li>)}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 font-semibold text-accent-contrast">
                    {t(home.details)}<ArrowRight size={18} aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
