import type { GalleryImage } from "@/lib/types";
import { photos } from "./mens-pg-photos.generated";
import { foodItems } from "./food";
import { directionsLink } from "@/lib/links";
import { site } from "./site";
import { amenities, landmarks, policies, room, type HostelPg } from "./shared";

function roomPhoto(key: keyof typeof photos, caption: string): GalleryImage {
  const photo = photos[key];
  return { ...photo, confirmed: true, category: "Rooms", src: photo.full.src, caption, alt: caption };
}

export const mensTwin = roomPhoto("mens-room-twin", "Room with two cots and a window");

const property = site.properties[0];

export const mensPg: HostelPg = {
  name: property.name,
  displayName: property.displayName,
  openingDate: property.openingDate,
  slug: "mens-pg",
  theme: property.theme,
  tagline: "Home-style South and North Indian food and daily room cleaning.",
  shortDescription: "Men’s hostel in Hyderabad with 2, 3 and 4 sharing.",
  overview: [
    "Sri Lakshmi Men’s Hostel welcomes working professionals and students. Choose from 2, 3 or 4 sharing, with A/C and non-A/C options.",
    "Residents have access to hot water, free Wi-Fi, power backup and bike parking. Laundry options include a washing machine and a dhobi service.",
  ],
  addressConfirmed: false,
  fullAddress: property.address,
  area: "",
  city: "Hyderabad",
  // TODO: confirm with client — street, area and PIN code.
  latitude: property.latitude,
  longitude: property.longitude,
  googleMapsUrl: directionsLink(property),
  phone: site.phone,
  secondaryPhone: property.secondaryPhone,
  whatsapp: site.whatsapp,
  landmarks,
  rentsConfirmed: true,
  roomTypes: [
    room("4 sharing", 8000),
    room("3 sharing", 10000),
    room("2 sharing", 12000),
  ],
  amenities: [
    ...amenities,
    { name: "Hot Water", description: "Hot water is available.", icon: "Droplets" },
  ],
  food: foodItems,
  rules: policies,
  gallery: [
    roomPhoto("mens-room-wardrobe", "Room with beds and a six-door wardrobe"),
    mensTwin,
  ],
  // TODO: confirm with client — genuine resident testimonials approved for publication.
  testimonials: [],
};
