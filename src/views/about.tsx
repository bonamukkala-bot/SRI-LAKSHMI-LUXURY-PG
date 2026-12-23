import { FinalCta } from "@/components/sections/FinalCta";
import { translator, localPath, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { pages } from "@/data/pages";
import Link from "next/link";
import { ArrowUpRight, Armchair, ShieldCheck, Utensils, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home, pgs } from "@/data";

const copy = pages.about;
const icons = [ShieldCheck, Armchair, Utensils, Wallet];

export default function AboutPage({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumb(pages.about, lang)} />
      <Container className="pb-20">
        <PageIntro lang={lang} name={copy.name} />
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl">{t(copy.storyTitle)}</h2>
          <p className="text-muted sm:text-lg">{t(copy.story)}</p>
        </ScrollReveal>
        <ScrollReveal className="my-14 rounded-3xl bg-brand px-4 py-8 text-cream">
          <h2 className="sr-only">{t(copy.valuesTitle)}</h2>
          <ul className="grid grid-cols-2 gap-y-7 text-center md:grid-cols-4">
            {copy.values.map((value, i) => {
              const Icon = icons[i];
              return <li key={value} className="font-heading text-lg sm:text-xl"><Icon aria-hidden className="mx-auto mb-3" />{t(value)}</li>;
            })}
          </ul>
        </ScrollReveal>
        <SectionHeading>{t(copy.properties)}</SectionHeading>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {pgs.map(pg => (
            <ScrollReveal key={pg.slug}>
              <Link prefetch={false} data-theme={pg.theme} href={localPath(`/${pg.slug}/`, lang)} className="flex h-full flex-col rounded-3xl bg-accent-soft p-6 text-accent motion-safe:transition-transform motion-safe:hover:-translate-y-1 lg:p-9">
                <h3>{pg.name}</h3>
                <p className="my-6 grow leading-loose text-ink">{pg.amenities.map(item => t(item.name)).join(" · ")}</p>
                <span className="flex items-center gap-2 font-semibold">{t(home.details)}<ArrowUpRight aria-hidden size={18} /></span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="mt-16 text-center">
          <h2 className="text-3xl">{t(copy.ownerTitle)}</h2>
          <p className="mt-4 text-muted">{t(copy.owner)}</p>
        </ScrollReveal>
      </Container>
      <FinalCta lang={lang} />
    </main>
  );
}
