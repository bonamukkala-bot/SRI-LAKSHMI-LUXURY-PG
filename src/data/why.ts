import type { Amenity } from "@/lib/types";
import { water } from "./amenities";
import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { foodCopy, foodItems } from "./food";
import { choices, home } from "./home";

const categories = [
  { title: "Safe and secure", icons: ["Cctv"] },
  { title: "Comfortable days", icons: ["Wifi", "Zap", "Brush", "AirVent"] },
  { title: "Easy living", icons: ["WashingMachine", "Shirt", "Motorbike", "Utensils"] },
] as const;

export type FacilityIcon = typeof categories[number]["icons"][number];
export type HostelFilter = "both" | "men" | "women";

const summaries: Partial<Record<FacilityIcon, string>> = {
  Cctv: "Security cameras at the hostel.",
  Wifi: "Internet access for residents.",
  Zap: "Backup power during outages.",
  Brush: "Cleaning service for your room.",
  AirVent: "Choose a room with or without AC.",
  Shirt: "Laundry service for your clothes.",
  Motorbike: "Space to park your bike.",
};

export function groupFacilities(men: Amenity[], women: Amenity[]) {
  const unique = new Map([...men, ...women].map(item => [item.name, item]));
  unique.delete(water.name);
  return categories.map(({ title, icons }) => ({
    title,
    rows: icons.flatMap(icon => Array.from(unique.values()).filter(item => item.icon === icon).map(item => {
      const inMen = men.some(a => a.name === item.name);
      const inWomen = women.some(a => a.name === item.name);
      const coverage: HostelFilter = inMen && inWomen ? "both" : inMen ? "men" : "women";
      return { icon, name: item.name, description: summaries[icon] ?? item.description, coverage };
    })),
  })).filter(group => group.rows.length);
}

export function whyContent(t: (text: string) => string) {
  const groups = groupFacilities(mensPg.amenities, womensPg.amenities);
  return {
    heading: t(home.whyHeading),
    intro: t("Everything you need, in one place."),
    unit: t("facilities"),
    filters: { both: t("Both hostels"), men: t("Men's"), women: t("Women's") },
    badges: { both: t("Both"), men: t("Men's only"), women: t("Women's only") },
    groups: groups.map(group => ({
      title: t(group.title),
      rows: group.rows.map(row => ({ ...row, name: t(row.name), description: t(row.description) })),
    })),
  };
}

export const whyTiles = {
  photo: foodItems.find(food => food.id === "dosa")!.images[0],
  caption: foodCopy.subline,
  location: "Near DLF Cyber City",
  directions: "Get directions",
  buildings: choices.map(choice => choice.image.card.src),
  links: [mensPg, womensPg].map(pg => ({
    theme: pg.theme, href: pg.googleMapsUrl, label: pg.theme === "mens" ? "Men's" : "Women's",
  })),
};
