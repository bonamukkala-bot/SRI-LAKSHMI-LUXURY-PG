import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { choices, home } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PgChoiceCards() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <ScrollReveal><SectionHeading>{home.choiceHeading}</SectionHeading></ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {choices.map(({ theme, name, location, href, price, badge, image, amenities }, index) => (
            <ScrollReveal key={theme} delay={index * 0.1}>
              <Link prefetch={false} href={href} data-location="pg_cards" data-action="pg_card" data-theme={theme}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white/60 shadow-sm motion-safe:transition-transform motion-safe:duration-300 md:motion-safe:hover:-translate-y-1">
                <div className="relative h-40 overflow-hidden bg-linear-to-tr from-accent via-accent/70 to-accent-soft lg:h-56">
                  {image?.published && image.card ? (
                    <Image {...image.card} alt={image.alt} placeholder="blur" loading="lazy"
                      sizes="(min-width: 1152px) 516px, (min-width: 768px) calc(50vw - 60px), calc(100vw - 40px)"
                      className="h-full w-full object-cover object-[center_70%]" />
                  ) : [0, 1, 2, 3, 4].map((i) => (
                    <div key={i} style={{ width: 42 + 9*i + "%", height: 95 + i*13 + "%" }}
                      className="absolute -bottom-12 left-1/2 -translate-x-1/2 rounded-t-full border border-white/35" />
                  ))}
                </div>
                <div className="flex flex-1 flex-col items-start p-6 lg:p-8">
                  <h3 className="text-accent">{name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden />{location}</p>
                  <p className="mt-3 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">{badge}</p>
                  <p className="mt-5 text-lg font-semibold">{price}</p>
                  <ul className="mb-6 mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                    {amenities.map((item) => <li key={item} className="flex items-center gap-1"><Check size={15} className="text-accent" aria-hidden />{item}</li>)}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 font-semibold text-accent-contrast">
                    {home.details}<ArrowRight size={18} aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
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
