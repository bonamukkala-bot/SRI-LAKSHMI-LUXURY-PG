import type { FoodItem } from "@/data/food";
import type { icons } from "lucide-react";
import type { StaticImageData } from "next/image";

export interface RoomImage {
  src: StaticImageData;
  alt: string;
}

export interface RoomType {
  sharing: "1 sharing" | "2 sharing" | "3 sharing" | "4 sharing";
  monthlyRent: number;
  securityDeposit: number;
  images?: RoomImage[];
  alt?: string;
  objectPosition?: string;
  note?: string;
  confirmed?: boolean;
}

export interface Amenity {
  name: string;
  description: string;
  icon: keyof typeof icons;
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
  hold?: boolean;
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

export interface Commute {
  distanceVerified?: boolean;
  name: string;
  aliases: string[];
  distance: string;
  time: string;
  mode: "walk" | "drive";
  mapsUrl: string;
}

export type RoomPhotos = Partial<Record<RoomType["sharing"], {
  photo: GalleryImage["src"];
  confirmed: boolean;
  note: string;
}>>;

export interface Pg {
  roomPhotos: RoomPhotos;
  commute?: Commute[];
  slug: "mens-pg" | "womens-pg";
  name: string;
  theme: "mens" | "womens";
  openingDate: string;
  tagline: string;
  shortDescription: string;
  overview: string[];
  fullAddress: string;
  area: string;
  city: string;
  pincode?: string;
  googleMapsUrl: string;
  mapsUrl?: string;
  latitude: number;
  longitude: number;
  phone: string;
  whatsapp: string;
  landmarks: Landmark[];
  roomTypes: [RoomType, ...RoomType[]];
  amenities: Amenity[];
  food: FoodItem[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
}
