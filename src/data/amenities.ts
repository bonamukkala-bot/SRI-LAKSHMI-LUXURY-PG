import type { Pg } from "@/lib/types";

export const cctv = { name: "CCTV", description: "CCTV is available.", icon: "Cctv" } as const;
export const water = { name: "Water supply", description: "Water supply is available.", icon: "Droplets" } as const;
export const cooling = "AC and non-AC rooms";

export const amenities: Pg["amenities"] = [
  { name: "Wi-Fi", description: "Wi-Fi is available for residents.", icon: "Wifi" },
  { name: "Power backup", description: "Power backup is available.", icon: "Zap" },
  { name: "Room cleaning", description: "Room cleaning is available.", icon: "Brush" },
  water,
  cctv,
  { name: "Bike parking", description: "Parking is available for bikes.", icon: "Motorbike" },
  { name: "Dhobi", description: "A dhobi service is available for laundry.", icon: "Shirt" },
  { name: "Washing machines", description: "Residents can use a washing machine.", icon: "WashingMachine" },
  { name: "Tasty food", description: "Breakfast, lunch and dinner.", icon: "Utensils" },
  { name: cooling, description: "AC and non-AC available", icon: "AirVent" },
];

export const groups = [
  { title: "Comfort", icons: ["Wifi", "Zap", "Brush", "Droplets"] },
  { title: "Laundry", icons: ["WashingMachine", "Shirt"] },
  { title: "Food", icons: ["Utensils"] },
  { title: "Safety and parking", icons: ["Cctv", "Motorbike"] },
] as const;

export const overviewAmenities = `tasty food, Wi-Fi, power backup, ${cctv.name}, ${water.name.toLowerCase()}, bike parking, and laundry`;
export const metaAmenities = `Wi-Fi, ${cctv.name}, ${water.name.toLowerCase()}, tasty food and laundry`;
