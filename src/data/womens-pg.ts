import type { GalleryImage } from "@/lib/types";
import { photos } from "./womens-pg-photos.generated";
import { foodItems } from "./food";
import { directionsLink } from "@/lib/links";
import { site } from "./site";
import { amenities, landmarks, policies, room, type HostelPg } from "./shared";

function photo(key: keyof typeof photos, category: GalleryImage["category"], caption: string): GalleryImage {
  const asset = photos[key];
  return { ...asset, src: asset.full.src, confirmed: true, category, caption, alt: caption };
}

const threeCots = photo("room-three-cots", "Rooms", "Room with three single cots, wardrobe space, and a window");

const property = site.properties[1];

export const womensPg: HostelPg = {
  name: property.name,
  displayName: property.displayName,
  openingDate: property.openingDate,
  slug: "womens-pg",
  theme: property.theme,
  tagline: "Safe • Comfortable • Homely Stay",
  shortDescription: "Women’s hostel in Gachibowli with 1, 2, 3 and 4 sharing.",
  overview: [
    "Sri Lakshmi Women’s Hostel in Gachibowli welcomes working professionals and students. Choose from 1, 2, 3 or 4 sharing, with A/C and non-A/C options.",
    "The hostel offers spacious rooms, 24x7 security and CCTV. Residents have access to free Wi-Fi, power backup and bike parking.",
  ],
  addressConfirmed: true,
  fullAddress: property.address,
  area: "Gachibowli",
  city: "Hyderabad",
  streetAddress: property.streetAddress,
  pincode: "500032",
  latitude: property.latitude,
  longitude: property.longitude,
  googleMapsUrl: directionsLink(property),
  phone: site.phone,
  secondaryPhone: property.secondaryPhone,
  whatsapp: site.whatsapp,
  landmarks,
  rentsConfirmed: true,
  roomTypes: [
    room("4 sharing", 7000),
    { ...room("3 sharing", 8000), image: threeCots },
    room("2 sharing", 10000),
    room("1 sharing", 17000),
  ],
  amenities: [
    ...amenities,
    { name: "24x7 Security", description: "Security is available around the clock.", icon: "ShieldCheck" },
    { name: "Spacious Rooms", description: "Spacious rooms with 1 to 4 sharing.", icon: "BedDouble" },
  ],
  food: foodItems,
  rules: policies,
  safetyPoints: [
    { title: "24x7 Security", description: "Security is available around the clock." },
    { title: "CCTV", description: "The hostel has CCTV surveillance." },
  ],
  gallery: [
    threeCots,
    photo("room-double-bed", "Rooms", "Room with a double bed and a wardrobe"),
    photo("lobby", "Common areas", "Ground-floor reception and seating area"),
    photo("bathroom-shower", "Bathrooms", "Bathroom with shower and water heater"),
    photo("bathroom-basin", "Bathrooms", "Bathroom wash basin with mirror"),
    photo("utility-generator", "Facilities", "Ground-floor utility area with backup generator and drinking water dispenser"),
    photo("bathroom-toilet", "Bathrooms", "Toilet and tap area"),
    photo("room-wardrobes", "Rooms", "Room with three wardrobes and cots"),
  ],
  // TODO: confirm with client — genuine resident testimonials approved for publication.
  testimonials: [],
};
