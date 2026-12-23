import { FinalCta } from "@/components/sections/FinalCta";
import { translator, type LocaleProps } from "@/data/language";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { privacy } from "@/data/privacy";
import { breadcrumb } from "@/lib/schema";


export default function PrivacyPage({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumb(privacy, lang)} />
      <Container className="pb-20">
        <PageIntro lang={lang} {...privacy} />
        <ScrollReveal className="mx-auto max-w-2xl">
          {privacy.sections.map(section => (
            <section key={section.title} className="border-t border-border py-7">
              <h2 className="mb-3 text-2xl text-brand sm:text-3xl">{t(section.title)}</h2>
              <p className="leading-relaxed">{t(section.text)}</p>
            </section>
          ))}
          <ul className="flex flex-wrap gap-5 text-sm font-semibold text-brand">
            {privacy.providers.map(({ href, name }) => (
              <li key={href}><a className="underline underline-offset-4" href={href}>{t(name)}</a></li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>
      <FinalCta lang={lang} />
    </main>
  );
}
