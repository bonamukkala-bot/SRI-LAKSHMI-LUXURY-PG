import { translator, type LocaleProps } from "@/data/language";
import { amenities } from "@/data/amenities";
import { sections } from "@/data/pg";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Hero } from "@/components/sections/Hero";
import { PgChoiceCards } from "@/components/sections/PgChoiceCards";
import { AmenitiesMarquee } from "@/components/sections/AmenitiesMarquee";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DayInLife } from "@/components/sections/DayInLife";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationContact } from "@/components/sections/LocationContact";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { organization, website } from "@/lib/schema";

export default function Home({ lang }: LocaleProps) {
  const t = translator(lang);
  const marqueeItems = amenities.map(({ icon, name }) => ({
    icon: icon as Parameters<typeof AmenitiesMarquee>[0]["items"][number]["icon"],
    name: t(name),
  }));

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={organization} />
      <JsonLd data={{ ...website, inLanguage: lang, url: lang === "te" ? website.url + "te/" : website.url }} />
      <Hero lang={lang} />
      <PgChoiceCards lang={lang} />
      <AmenitiesMarquee items={marqueeItems} label={t(sections.amenities)} />
      <WhyChooseUs lang={lang} />
      <DayInLife lang={lang} />
      <Testimonials />
      <LocationContact lang={lang} />
      <EnquiryForm />
      <FinalCta lang={lang} />
    </main>
  );
}
