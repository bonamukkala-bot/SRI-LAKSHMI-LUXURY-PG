import { translator, localPath, type LocaleProps } from "@/data/language";
import Link from "next/link";
import { ArrowUpRight, Brush, Utensils, Wifi } from "lucide-react";
import { choices, home } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Skyline } from "./Skyline";

const icons = [Utensils, Brush, Wifi];

export function Hero({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section className="relative isolate -mt-18 flex min-h-[max(42rem,calc(100svh-4rem))] items-center overflow-hidden pb-28 pt-28 text-center md:min-h-svh md:pb-36">
      <div aria-hidden className="hero-mesh absolute -inset-[10%] -z-20" />
      <Skyline />
      <Container>
        <ScrollReveal>
          <p className="mb-6 flex items-center justify-center gap-3 font-bold uppercase tracking-wide text-brand md:text-xs md:tracking-[0.18em] before:h-px before:w-7 before:bg-brand/40 after:h-px after:w-7 after:bg-brand/40">
            {t(home.location)}
          </p>
          <SectionHeading as="h1">
            {t(home.heading[0])}
            <span className="block italic text-ink">{t(home.heading[1])}</span>
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-lg text-balance text-muted sm:text-lg">{t(home.subline)}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.24} className="mx-auto mt-8 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          {choices.map(({ theme, href, explore }) => (
            <Link prefetch={false} key={theme} data-theme={theme} href={localPath(href, lang)}
              className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-accent px-6 font-semibold text-accent-contrast shadow-sm hover:brightness-110">
              {t(explore)}<ArrowUpRight size={18} aria-hidden />
            </Link>
          ))}
        </ScrollReveal>
        <ScrollReveal delay={0.36}>
          <ul className="mt-8 flex justify-center gap-3 text-xs font-medium text-muted sm:gap-7 sm:text-sm">
            {home.trust.map((label, i) => {
              const Icon = icons[i];
              return <li key={label} className="flex flex-col items-center gap-2 text-balance sm:flex-row">
                <Icon className="text-brand" size={17} aria-hidden />{t(label)}
              </li>;
            })}
          </ul>
        </ScrollReveal>
      </Container>
    </section>
  );
}
