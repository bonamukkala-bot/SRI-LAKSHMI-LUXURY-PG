import type { FoodItem } from "@/data/food";
import type { icons } from "lucide-react";

export interface RoomType {
  image?: GalleryImage;
  sharing: "1 sharing" | "2 sharing" | "3 sharing" | "4 sharing";
  acExtra: number;
  monthlyRent: number;
  securityDeposit: number;
}

export interface Amenity {
  name: string;
  description: string;
  icon: keyof typeof icons;
}


export interface Rule {
  checklist?: string[];
  title: string;
  description: string;
}

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
  appliesTo: "men" | "women" | "both";
  keywords: string[];
}

export interface SiteFaq extends FaqEntry {
  needsConfirmation: boolean;
  fallbackAnswer: string;
}

export interface ChatbotFaq extends FaqEntry {
  chatbotOnly: true;
  confirmed: boolean;
}

export type Faq = SiteFaq | ChatbotFaq;

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

interface PhotoAsset {
  src: `/images/${string}.webp`;
  width: number;
  height: number;
  blurDataURL: string;
}

export interface GalleryImage {
  category: "Building" | "Common areas" | "Rooms" | "Bathrooms" | "Facilities";
  published: boolean;
  card?: PhotoAsset;
  full?: PhotoAsset;
  confirmed?: boolean;
  src: `/images/${string}.webp`;
  alt: string;
  caption: string;
}

export interface Landmark {
  name: string;
  type: string;
  approximateDistanceKm?: number;
}

export interface Pg {
  slug: "mens-pg" | "womens-pg";
  name: string;
  theme: "mens" | "womens";
  openingDate: string;
  tagline: string;
  shortDescription: string;
  overview: [string, string];
  fullAddress: string;
  area: string;
  city: string;
  pincode?: string;
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
  phone: string;
  whatsapp: string;
  landmarks: Landmark[];
  roomTypes: [RoomType, ...RoomType[]];
  amenities: Amenity[];
  food: FoodItem[];
  rules: Rule[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  safetyPoints?: Rule[];
}
