import type { Pg, RoomType } from "@/lib/types";

export const sections = {
  rooms: "Rooms",
  amenities: "Amenities",
  food: "Food",
  rules: "Rules",
  gallery: "Gallery",
  location: "Location",
  faqs: "FAQs",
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
  cooling: "A/C and non-A/C available",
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

export function openingDate(date: string, monthOnly = false) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "long", day: monthOnly ? undefined : "numeric", timeZone: "UTC",
  }).format(new Date(date));
}

export function trustBadge(pg: Pg) {
  const month = openingDate(pg.openingDate, true);
  return pg.theme === "mens" ? `Serving residents since ${month}` : `Newly opened, ${month}`;
}
export const locationLabel = (pg: Pg) => [pg.area, pg.city].filter(Boolean).join(", ");
export const acSupplement = (room: RoomType) => `+${money(room.acExtra)}/month for A/C`;
