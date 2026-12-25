import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { translator, localPath, type LocaleProps } from "@/data/language";
import { choices, home } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClipReveal, CountUp, MagneticButton, Parallax, Reveal, TiltCard } from "@/components/ui/motion";

function LocalizedPrice({ text }: { text: string }) {
  const match = text.match(/^(.*?)₹([\d,]+)(.*)$/);
  if (!match) return <>{text}</>;
  const numeric = Number(match[2].replaceAll(",", ""));
  return (
    <>
      {match[1]}
      <CountUp value={numeric} currency />
      {match[3]}
    </>
  );
}

export function PgChoiceCards({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section className="overflow-clip py-16 md:py-24">
      <Container>
        <Reveal variant="rise">
          <SectionHeading>{t(home.choiceHeading)}</SectionHeading>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {choices.map(({ theme, name, location, href, price, badge, ribbon, image, amenities }, index) => (
            <div key={theme} data-arrival>
              <TiltCard className="h-full">
              <Link
                prefetch={false}
                href={localPath(href, lang)}
                data-location="pg_cards"
                data-action="pg_card"
                data-theme={theme}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white/60 shadow-sm motion-safe:transition-transform motion-safe:duration-300 md:motion-safe:hover:-translate-y-1"
              >
                <div className="relative">
                  {ribbon && (
                    <span
                      data-ribbon={theme}
                      className="pointer-events-none absolute left-3 top-3 z-10 max-w-[calc(100%-1.5rem)] rounded-full bg-accent px-3 py-1 text-xs font-semibold leading-snug text-accent-contrast shadow-sm"
                    >
                      {t(ribbon)}
                    </span>
                  )}
                  <ClipReveal from="up" delay={index * 0.08} className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    {image?.published && image.card ? (
                      <Parallax offset={18} className="h-full w-full">
                        <Image
                          src={image.card.src}
                          width={image.card.width}
                          height={image.card.height}
                          alt={t(image.alt)}
                          loading="lazy"
                          sizes="(min-width: 1152px) 516px, (min-width: 768px) calc(50vw - 60px), calc(100vw - 40px)"
                          className="h-full w-full scale-[1.035] object-cover object-center motion-safe:transition-transform motion-safe:duration-500 md:group-hover:scale-110"
                        />
                      </Parallax>
                    ) : (
                      <div className="grid h-full place-items-center text-muted">
                        <MapPin aria-hidden size={40} />
                      </div>
                    )}
                  </ClipReveal>
                </div>
                <div className="flex flex-1 flex-col items-start p-6 lg:p-8">
                  <h3 className="text-accent">{name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <MapPin size={16} aria-hidden />
                    {location}
                  </p>
                  <Reveal variant="rise" delay={0.14 + index * 0.08} y={8}>
                    <p className="mt-3 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                      {t(badge)}
                    </p>
                  </Reveal>
                  <p className="mt-5 text-lg font-semibold">
                    <LocalizedPrice text={t(price)} />
                  </p>
                  <ul className="mb-6 mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                    {amenities.map(item => (
                      <li key={item} className="flex items-center gap-1">
                        <Check size={15} className="text-accent" aria-hidden />
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                  <MagneticButton className="mt-auto">
                    <span className="inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 font-semibold text-accent-contrast">
                      {t(home.details)}
                      <ArrowRight
                        size={18}
                        aria-hidden
                        className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                      />
                    </span>
                  </MagneticButton>
                </div>
              </Link>
              </TiltCard>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
