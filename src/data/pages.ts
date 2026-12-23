import { cctv, water } from "./amenities";
import { site } from "./site";

export const pages = {
  gallery: {
    href: "/gallery/", name: "Gallery",
    intro: "Explore published photos of our hostel rooms and common areas.",
    filters: "Filter photos by hostel",
    note: "Photo placeholders are shown until the hostel photos are available.",
  },
  faq: {
    href: "/faq/", name: "Frequently asked questions",
    intro: "Find answers about meals, Wi-Fi, laundry and other hostel amenities.",
    ask: "Ask on WhatsApp",
    cta: "Still have questions?", chat: "Chat on WhatsApp",
  },
  about: {
    href: "/about/", name: `About ${site.name}`,
    storyTitle: "Our story",
    story: `${site.name} brings together two properties in Hyderabad, ${site.properties[0].name} and ${site.properties[1].name}. Both offer Wi-Fi, power backup, ${cctv.name} and ${water.name.toLowerCase()}.`,
    valuesTitle: "Our values",
    values: ["Bike parking", "Room cleaning", "Tasty food", "Wi-Fi"],
    properties: "Our hostels",
    ownerTitle: "A message from the owner",
    // TODO: client to confirm
    owner: "The owner’s welcome message will appear here.",
  },
  contact: {
    href: "/contact/", name: "Contact us",
    intro: "Choose your hostel to call, send a message or get directions.",
    notices: {
      mens: "Call to confirm the exact address before travelling.",
      womens: "Use the map for directions.",
    },
  },
  missing: {
    href: "/404/", name: "Page not found", code: "404",
    intro: "We couldn’t find that page. Head home or choose a hostel below.",
  },
};

export const allLabel = "All";
