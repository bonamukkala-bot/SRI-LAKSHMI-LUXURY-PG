import { navigation, site } from "@/data/site";
import { seo } from "@/data/seo";
import { siteFaqs } from "@/data/faqs";
import type { HostelPg } from "@/data/shared";
import { localPath, translator, type Language } from "@/data/language";
import { absoluteUrl } from "./metadata";

// Resolve against the document until a real deployment origin is configured.
const url = (path: string) => site.siteUrl === "https://example.com" ? path : absoluteUrl(path);

export const organization = {
  "@type": "Organization",
  "@id": url("/#organization"),
  name: site.name,
  url: url("/"),
  logo: url("/icon"),
  contactPoint: { "@type": "ContactPoint", telephone: site.phone },
  sameAs: site.socialLinks.length ? site.socialLinks : undefined,
};

export const website = {
  "@type": "WebSite",
  name: site.name,
  url: url("/"),
  publisher: { "@id": organization["@id"] },
};

export function breadcrumb({ name, href }: { name: string; href: string }, lang: Language = "en") {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [navigation[0], { name, href }].map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: translator(lang)(item.name), item: url(localPath(item.href, lang)),
    })),
  };
}

export function lodging(pg: HostelPg, lang: Language = "en") {
  const t = translator(lang);
  const href = `/${pg.slug}/`;
  const rents = pg.roomTypes.map(room => room.monthlyRent);
  const photos = pg.gallery.filter(photo => photo.published && photo.confirmed).map(photo => url(photo.src));
  return {
    "@type": "LodgingBusiness",
    name: pg.name,
    url: url(localPath(href, lang)),
    description: t(seo[href].description),
    telephone: pg.phone,
    makesOffer: pg.roomTypes.map(room => ({
      "@type": "Offer",
      name: t(room.sharing),
      priceSpecification: {
        "@type": "UnitPriceSpecification", price: room.monthlyRent, priceCurrency: "INR", unitCode: "MON",
      },
    })),
    address: pg.addressConfirmed ? {
      "@type": "PostalAddress",
      streetAddress: pg.streetAddress,
      addressLocality: pg.city,
      postalCode: pg.pincode,
      addressCountry: "IN",
    } : undefined,
    hasMap: pg.googleMapsUrl,
    geo: {
      "@type": "GeoCoordinates", latitude: pg.latitude, longitude: pg.longitude,
    },
    priceRange: pg.rentsConfirmed ? `₹${Math.min(...rents)}–₹${Math.max(...rents)}` : undefined,
    image: photos.length ? photos : undefined,
    amenityFeature: pg.amenities.map(({ name }) => ({
      "@type": "LocationFeatureSpecification", name: t(name), value: true,
    })),
  };
}

export function faqSchema(lang: Language = "en") {
  const t = translator(lang);
  const mainEntity = siteFaqs.filter(item => !item.needsConfirmation && item.answer.trim())
    .map(({ question, answer }) => ({
      "@type": "Question", name: t(question),
      acceptedAnswer: { "@type": "Answer", text: t(answer) },
    }));
  return mainEntity.length ? { "@type": "FAQPage", inLanguage: lang, mainEntity } : null;
}
