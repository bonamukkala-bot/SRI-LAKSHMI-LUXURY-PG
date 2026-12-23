import { type LocaleProps } from "@/data/language";
import { hasGallery } from "@/data/pg";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import type { HostelPg } from "@/data/shared";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, lodging } from "@/lib/schema";
import { PgHero } from "./PgHero";
import { PgOverview } from "./PgOverview";
import { SectionNav } from "./SectionNav";
import { RoomsPricing } from "./RoomsPricing";
import { AmenitiesGrid } from "./AmenitiesGrid";
import { FoodMenu } from "./FoodMenu";
import { PgGallery } from "./PgGallery";
import { LocationSection } from "./LocationSection";
import { PgFaqs } from "./PgFaqs";
import { PgTestimonials } from "./PgTestimonials";
import { PgContactCta } from "./PgContactCta";

export function PgPage({ lang, pg }: LocaleProps & { pg: HostelPg }) {
  return (
    <main id="main-content" tabIndex={-1} data-theme={pg.theme}>
      <JsonLd data={lodging(pg, lang)} />
      <JsonLd data={breadcrumb({ name: pg.name, href: `/${pg.slug}/` }, lang)} />
      <PgHero lang={lang} pg={pg} />
      <PgOverview lang={lang} pg={pg} />
      <SectionNav gallery={hasGallery(pg)} />
      <RoomsPricing lang={lang} pg={pg} />
      <AmenitiesGrid lang={lang} />
      <FoodMenu lang={lang} pg={pg} />
      {hasGallery(pg) && <PgGallery lang={lang} pg={pg} />}
      <LocationSection lang={lang} pg={pg} />
      <PgFaqs lang={lang} />
      <PgTestimonials pg={pg} />
      <EnquiryForm initialHostel={pg.theme} />
      <PgContactCta lang={lang} pg={pg} />
    </main>
  );
}
