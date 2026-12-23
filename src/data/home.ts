import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { homeBuildingAlt, locationLabel, startingPrice, trustBadge } from "./pg";
import { site } from "./site";

const homeCardBlurs = {
  mens: "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoQAAwABABsJYgCdADRCj1NEAAA/t2w/awOrRYFqFJIoosI8tNpR+x/qslZ4z8iTgXKmonkEUdIAA==",
  womens: "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAQCdASoQAAwABABsJYwCdADDRnYWAAD+6jCpO4VErOn1k64txMTB8VVPK0fihRFNL8yyWjcadM+qxHbFj4fOwngwZx/bH8DvkwK/F7HdC7SPrKpdX0jTiQl+QAAA",
} as const;

export const home = {
  whyHeading: "Why choose us?",
  dayHeading: "A day at Sri Lakshmi",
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
        blurDataURL: homeCardBlurs[pg.theme],
      },
    },
    name: pg.name,
    explore: `Explore ${property.shortName}`,
    price: startingPrice(pg),
    badge: trustBadge(pg),
    location: locationLabel(pg),
    amenities: pg.amenities.slice(0, 3).map(({ name }) => name),
  };
});
