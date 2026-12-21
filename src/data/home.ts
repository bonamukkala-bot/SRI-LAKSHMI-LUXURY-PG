import { mensPg, mensTwin } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { locationLabel, startingPrice, trustBadge } from "./pg";
import { site } from "./site";

export const home = {
  whyHeading: "Why choose us?",
  dayHeading: "A day at Sri Lakshmi",
  reviewsHeading: "Life through our residents’ eyes",
  previous: "Previous testimonial",
  next: "Next testimonial",
  showReview: "Show testimonials starting at",
  locationsHeading: "Visit our PGs",
  nearby: "Nearby landmarks",
  distanceUnit: "km",
  call: "Call",
  whatsapp: "WhatsApp",
  directions: "Get Directions",
  ctaHeading: "Interested in a room? Contact us.",
  location: "PG accommodation in Hyderabad",
  heading: ["Sri Lakshmi PGs", "in Hyderabad"],
  subline: "Hostels for working professionals and students near DLF Cyber City, with A/C and non-A/C rooms.",
  trust: ["Home-style food", "Daily room cleaning", "Free Wi-Fi"],
  choiceHeading: "Choose your PG",
  details: "View details",
};

export const testimonials = [...mensPg.testimonials, ...womensPg.testimonials];

export const visitMessage = (name: string) =>
  `Hi, I’d like to arrange a visit to ${site.name} (${name}).`;

export const choices = [mensPg, womensPg].map((pg) => {
  const property = site.properties.find(({ theme }) => theme === pg.theme)!;
  return {
    ...property,
    image: pg.theme === "mens" ? mensTwin : pg.roomTypes.find(room => room.image?.published)?.image,
    name: pg.name,
    explore: `Explore ${property.shortName}`,
    price: startingPrice(pg),
    badge: trustBadge(pg),
    location: locationLabel(pg),
    amenities: pg.amenities.slice(0, 3).map(({ name }) => name),
  };
});
