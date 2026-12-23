import { type LocaleProps } from "@/data/language";
import { siteFaqs } from "@/data/faqs";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { PgSection } from "./PgSection";
import { FaqAccordion } from "./FaqAccordion";

export function PgFaqs({ lang }: LocaleProps) {
  return (
    <PgSection lang={lang} id="faqs">
      <JsonLd data={faqSchema(lang)} />
      <FaqAccordion hostel items={siteFaqs} />
    </PgSection>
  );
}
