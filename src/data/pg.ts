import type { Pg, RoomType } from "@/lib/types";

export const sections = {
  rooms: "Rooms",
  amenities: "Amenities",
  food: "Food",
  rules: "Rules",
  gallery: "Gallery",
  location: "Location",
  faqs: "FAQs",
  enquiry: "Enquire",
};

export const labels = {
  policies: "Rules and policies",
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",
  closeGallery: "Close gallery",
  contact: "Plan a visit",
  navigation: "Property sections",
  overview: "About this PG",
  facts: "Quick facts",
  address: "Address",
  factRules: ["Notice period", "Security deposit", "Electricity"],
  safety: "Safety and security",
  rooms: "Rooms and pricing",
  monthly: "/month",
  deposit: "Security deposit",
  cooling: "AC and non-AC rooms are available. Confirm room options and prices with the owner.",
  opened: "Opened",
  enquire: "Enquire on WhatsApp",
};

export const mapTitle = (pg: Pg) => `Map of ${pg.name} in ${locationLabel(pg)}`;

export const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
export const startingPrice = (pg: Pg) =>
  `Starting from ${money(Math.min(...pg.roomTypes.map(room => room.monthlyRent)))}${labels.monthly}`;
export const switchPrompt = (name: string) => `Looking for the ${name}?`;
export const roomName = (room: RoomType) => room.sharing;
export const enquiry = (pg: Pg, room: RoomType) =>
  `Hi, is there a vacancy at ${pg.name} for ${roomName(room)}?`;

export function openingDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  }).format(new Date(date));
}

export function trustBadge(pg: Pg) {
  const date = openingDate(pg.openingDate);
  return pg.theme === "mens" ? `Serving residents since ${date}` : `Opened ${date}`;
}
export const locationLabel = (pg: Pg) => [pg.area, pg.city].filter(Boolean).join(", ");
