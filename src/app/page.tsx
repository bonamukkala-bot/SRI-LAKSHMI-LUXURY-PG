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
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ href: "/" });

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={organization} />
      <JsonLd data={website} />
      <Hero />
      <PgChoiceCards />
      <WhyChooseUs />
      <DayInLife />
      <Testimonials />
      <LocationContact />
      <EnquiryForm />
      <FinalCta />
    </main>
  );
}
