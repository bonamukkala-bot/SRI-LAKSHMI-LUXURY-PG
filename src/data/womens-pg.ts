import type { GalleryImage } from "@/lib/types";
import { photos } from "./womens-pg-photos.generated";
import { labels } from "./pg";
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

const roomTypes: HostelPg["roomTypes"] = [
  room("4 sharing", 7000),
  { ...room("3 sharing", 8000), image: threeCots },
  room("2 sharing", 10000),
  room("1 sharing", 17000),
];
const sharing = roomTypes.map(room => room.sharing.split(" ")[0]).reverse().join(", ");

export const womensPg: HostelPg = {
  name: property.name,
  displayName: property.displayName,
  openingDate: property.openingDate,
  slug: "womens-pg",
  theme: property.theme,
  tagline: "Safe • Comfortable • Homely Stay",
  shortDescription: `${property.name} near DLF Cyber City, Gachibowli, Hyderabad with ${sharing} sharing.`,
  overview: [
    `${property.name} welcomes students and working professionals. Choose from ${sharing} sharing. ${labels.cooling}`,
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
  roomTypes,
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
