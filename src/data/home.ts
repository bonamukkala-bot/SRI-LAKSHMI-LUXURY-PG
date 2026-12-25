import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { homeBuildingAlt, locationLabel, startingPrice, trustBadge } from "./pg";
import { homeRibbons, site } from "./site";

export const home = {
  whyHeading: "Why choose us?",
  reviewsHeading: "Life through our residents’ eyes",
  previous: "Previous testimonial",
  next: "Next testimonial",
  showReview: "Show testimonials starting at",
  locationsHeading: "Visit our hostels",
  nearby: "Nearby",
  distanceUnit: "km",
  call: "Call",
  whatsapp: "WhatsApp",
  directions: "Get Directions",
  ctaHeading: "Interested in a room? Contact us.",
  location: "PG accommodation in Hyderabad",
  heading: ["Sri Lakshmi PGs", "in Hyderabad"],
  subline: "Hostels for working professionals and students near DLF Cyber City, with A/C and non-A/C rooms.",
  trust: ["Tasty food", "Room cleaning", "Wi-Fi"],
  choiceHeading: "Choose your hostel",
  details: "View details",
};

export const testimonials = [...mensPg.testimonials, ...womensPg.testimonials];

export const visitMessage = (name: string) =>
  `Hi, I’d like to arrange a visit to ${site.name} (${name}).`;

export const choices = [mensPg, womensPg].map((pg) => {
  const property = site.properties.find(({ theme }) => theme === pg.theme)!;
  return {
    ...property,
    image: {
      published: true,
      alt: homeBuildingAlt[pg.theme],
      card: {
        src: `/images/${pg.slug}/hero-card.webp` as const,
        width: 1152,
        height: 864,
      },
    },
    name: pg.name,
    explore: `Explore ${property.shortName}`,
    price: startingPrice(pg),
    badge: trustBadge(pg),
    location: locationLabel(pg),
    ribbon: pg.theme === "womens" && homeRibbons.womens.enabled ? homeRibbons.womens.label : undefined,
    amenities: pg.amenities.slice(0, 3).map(({ name }) => name),
  };
});
