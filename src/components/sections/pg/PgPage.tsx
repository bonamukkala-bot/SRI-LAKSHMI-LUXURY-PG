import { EnquiryForm } from "@/components/sections/EnquiryForm";
import type { HostelPg } from "@/data/shared";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, lodging } from "@/lib/schema";
import { PgHero } from "./PgHero";
import { PgOverview } from "./PgOverview";
import { Safety } from "./Safety";
import { SectionNav } from "./SectionNav";
import { RoomsPricing } from "./RoomsPricing";
import { AmenitiesGrid } from "./AmenitiesGrid";
import { FoodMenu } from "./FoodMenu";
import { RulesPolicies } from "./RulesPolicies";
import { PgGallery } from "./PgGallery";
import { LocationSection } from "./LocationSection";
import { PgFaqs } from "./PgFaqs";
import { PgTestimonials } from "./PgTestimonials";
import { PgContactCta } from "./PgContactCta";

export function PgPage({ pg }: { pg: HostelPg }) {
  return (
    <main id="main-content" tabIndex={-1} data-theme={pg.theme}>
      <JsonLd data={lodging(pg)} />
      <JsonLd data={breadcrumb({ name: pg.name, href: `/${pg.slug}/` })} />
      <PgHero pg={pg} />
      <PgOverview pg={pg} />
      {pg.theme === "womens" && !!pg.safetyPoints?.length && <Safety points={pg.safetyPoints} />}
      <SectionNav />
      <RoomsPricing pg={pg} />
      <AmenitiesGrid pg={pg} />
      <FoodMenu pg={pg} />
      <RulesPolicies pg={pg} />
      <PgGallery pg={pg} />
      <LocationSection pg={pg} />
      <PgFaqs />
      <PgTestimonials pg={pg} />
      <EnquiryForm initialHostel={pg.theme} />
      <PgContactCta pg={pg} />
    </main>
  );
}
