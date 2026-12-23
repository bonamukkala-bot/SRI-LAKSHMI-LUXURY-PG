import type { LocaleProps } from "@/data/language";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Hero } from "@/components/sections/Hero";
import { PgChoiceCards } from "@/components/sections/PgChoiceCards";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DayInLife } from "@/components/sections/DayInLife";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationContact } from "@/components/sections/LocationContact";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { organization, website } from "@/lib/schema";


export default function Home({ lang }: LocaleProps) {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={organization} />
      <JsonLd data={{ ...website, inLanguage: lang, url: lang === "te" ? website.url + "te/" : website.url }} />
      <Hero lang={lang} />
      <PgChoiceCards lang={lang} />
      <WhyChooseUs lang={lang} />
      <DayInLife lang={lang} />
      <Testimonials />
      <LocationContact lang={lang} />
      <EnquiryForm />
      <FinalCta lang={lang} />
    </main>
  );
}
