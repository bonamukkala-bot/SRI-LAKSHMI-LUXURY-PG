import { cctv, cooling } from "./amenities";
import type { Commute, Pg, RoomType } from "@/lib/types";

export const commuteCopy = {
  heading: "Getting to IT hubs",
  route: "View route",
  note: "Distances and times are approximate and vary with traffic. Tap a card for live directions.",
  caption: "Illustration, not to scale. Tap a hub for live directions.",
  current: "Directions from my location",
  share: "Share on WhatsApp",
  map: "Map",
  satellite: "Satellite",
  badge: "SL",
};

export const commuteAnswer = (route: Commute) =>
  `${route.name} · ${route.distance} · ${route.time} ${route.mode}. Distances and times are approximate and vary with traffic.`;

export const sections = {
  rooms: "Rooms",
  amenities: "Amenities",
  food: "Food",
  gallery: "Gallery",
  location: "Location",
  faqs: "FAQs",
  enquiry: "Book a visit",
};

export const roomPhotoLabel = (sharing: RoomType["sharing"]) => `View photo of the ${sharing} room`;

export const labels = {
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",
  closeGallery: "Close gallery",
  contact: "Plan a visit",
  navigation: "Property sections",
  overview: "About",
  askAdvance: (name: string) => `Hi, how much is the advance for ${name}?`,
  facts: "Quick facts",
  address: "Address",
  rooms: "Rooms and pricing",
  monthly: "/month",
  deposit: "Security deposit",
  cooling: "AC and non-AC available",
  ask: "Ask us on WhatsApp",
  start: "Starting from",
  intro: `Shared rooms for students and working professionals, with tasty food, Wi-Fi, ${cctv.name}, room cleaning, and laundry.`,
  opened: "Since",
  audience: "Who can stay",
  enquire: "Enquire on WhatsApp",
};

export const mapTitle = (pg: Pg) => `Map of ${pg.name} in ${locationLabel(pg)}`;

export const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
export const startingPrice = (pg: Pg) =>
  `Starting from ${money(Math.min(...pg.roomTypes.map(room => room.monthlyRent)))}${labels.monthly}`;
export const hasGallery = (pg: Pg) => pg.gallery.filter(photo => photo.published).length >= 6;
export const headline = (pg: Pg) => pg.name.replace("Sri Lakshmi ", "") + " near DLF Cyber City, Gachibowli";
export const serviceSuffix = "+ years of service";
export const newOpening = "New in December 2026";
export const compactPrice = (price: number) => `From ${money(price)}${labels.monthly}`;
export const heroChips = [
  cooling, "Wi-Fi", cctv.name,
];
export const roomName = (room: RoomType) => room.sharing;
export const enquiry = (pg: Pg, room: RoomType) =>
  `Hi, is there a vacancy at ${pg.name} for ${roomName(room)}?`;

export function openingDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "long", timeZone: "UTC",
  }).format(new Date(date));
}

export function trustBadge(pg: Pg) {
  return pg.theme === "mens" ? "Serving residents since 2021" : "Opened December 2026";
}
export const locationLabel = (pg: Pg) => [pg.area, pg.city].filter(Boolean).join(", ");

export const buildingAlt = {
  mens: "Sri Lakshmi Men's Hostel building",
  womens: "Sri Lakshmi Women's Hostel building",
};

export const homeBuildingAlt = {
  mens: "Front view of the men's hostel building",
  womens: "Front view of the women's hostel building",
};
