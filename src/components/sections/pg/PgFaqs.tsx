import { siteFaqs } from "@/data/faqs";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { PgSection } from "./PgSection";
import { FaqAccordion } from "./FaqAccordion";

export function PgFaqs() {
  return (
    <PgSection id="faqs">
      <JsonLd data={faqSchema()} />
      <FaqAccordion items={siteFaqs} />
    </PgSection>
  );
}
