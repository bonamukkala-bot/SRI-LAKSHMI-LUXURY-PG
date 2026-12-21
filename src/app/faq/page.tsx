import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, faqSchema } from "@/lib/schema";
import { siteFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { FaqAccordion } from "@/components/sections/pg/FaqAccordion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/links";

export const metadata = pageMetadata(pages.faq);

export default function FaqPage() {
  return (
    <main id="main-content" tabIndex={-1} data-location="faq_page">
      <JsonLd data={breadcrumb(pages.faq)} />
      <JsonLd data={faqSchema()} />
      <Container className="pb-20">
        <PageIntro {...pages.faq} />
        <ScrollReveal>
          <FaqAccordion items={siteFaqs} />
          <div className="mt-10 rounded-3xl bg-accent-soft p-7 text-center">
            <h2 className="text-3xl text-brand">{pages.faq.cta}</h2>
            <a href={whatsappLink()} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold text-white">
              <MessageCircle aria-hidden size={18} />{pages.faq.chat}
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </main>
  );
}
