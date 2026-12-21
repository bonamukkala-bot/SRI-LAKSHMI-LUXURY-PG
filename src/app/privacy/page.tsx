import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { privacy } from "@/data/privacy";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumb } from "@/lib/schema";

export const metadata = pageMetadata(privacy);

export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumb(privacy)} />
      <Container className="pb-20">
        <PageIntro {...privacy} />
        <ScrollReveal className="mx-auto max-w-2xl">
          {privacy.sections.map(section => (
            <section key={section.title} className="border-t border-border py-7">
              <h2 className="mb-3 text-2xl text-brand sm:text-3xl">{section.title}</h2>
              <p className="leading-relaxed">{section.text}</p>
            </section>
          ))}
          <ul className="flex flex-wrap gap-5 text-sm font-semibold text-brand">
            {privacy.providers.map(({ href, name }) => (
              <li key={href}><a className="underline underline-offset-4" href={href}>{name}</a></li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>
    </main>
  );
}
