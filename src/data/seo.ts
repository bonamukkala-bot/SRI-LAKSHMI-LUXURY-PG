import { creditsPage } from "./food";
import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { metaAmenities } from "./amenities";
import { headline, startingPrice } from "./pg";

export const seo: Record<string, { title: string; description: string }> = {
  [creditsPage.href]: { title: creditsPage.name, description: creditsPage.intro },
  "/privacy/": {
    title: "Privacy Policy",
    description: "Learn how Sri Lakshmi PGs handles website analytics, chatbot questions, and links to WhatsApp and maps.",
  },
  "/": {
    title: "Men’s and Women’s PGs in Hyderabad",
    description: `Men’s and women’s hostels near DLF Cyber City in Hyderabad for students and working professionals, with ${metaAmenities}.`,
  },
  "/mens-pg/": {
    title: headline(mensPg),
    description: `${headline(mensPg)}, Hyderabad. Shared rooms with ${metaAmenities}. ${startingPrice(mensPg)}.`,
  },
  "/womens-pg/": {
    title: headline(womensPg),
    description: `${headline(womensPg)}, Hyderabad. Shared rooms with ${metaAmenities}. ${startingPrice(womensPg)}.`,
  },
  "/gallery/": {
    title: "Hyderabad Hostel Gallery",
    description: "Browse published photos of rooms and common areas at Sri Lakshmi hostels in Hyderabad.",
  },
  "/faq/": {
    title: "Hyderabad PG FAQs: Meals and Amenities",
    description: `Find answers about ${metaAmenities} at Sri Lakshmi hostels in Hyderabad.`,
  },
  "/about/": {
    title: "About Our Hostels in Hyderabad",
    description: "Learn about Sri Lakshmi PGs, our values and the amenities at our men’s and women’s hostels in Hyderabad.",
  },
  "/contact/": {
    title: "Contact Our Hyderabad Hostels",
    description: "Call or WhatsApp Sri Lakshmi PGs to ask about rooms, confirm directions or schedule a visit to the men’s or women’s hostel in Hyderabad.",
  },
  "/404/": {
    title: "Page Not Found",
    description: "This page could not be found. Return to Sri Lakshmi PGs or explore our men’s and women’s hostels in Hyderabad.",
  },
};
