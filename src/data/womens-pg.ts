import { overviewAmenities } from "./amenities";
import type { GalleryImage } from "@/lib/types";
import { photos } from "./womens-pg-photos.generated";
import { foodItems } from "./food";
import { directionsLink } from "@/lib/links";
import { site } from "./site";
import { amenities, landmarks, room, type HostelPg } from "./shared";

function photo(key: keyof typeof photos, category: GalleryImage["category"], caption: string): GalleryImage {
  const asset = photos[key];
  return { ...asset, src: asset.full.src, confirmed: true, category, caption, alt: caption };
}

const threeCots = photo("room-three-cots", "Rooms", "Room with three single cots, wardrobe space, and a window");

const property = site.properties[1];

const roomTypes: HostelPg["roomTypes"] = [
  room("4 sharing", 7000),
  room("3 sharing", 8000),
  room("2 sharing", 10000),
  room("1 sharing", 17000),
];
const sharing = roomTypes.map(room => room.sharing.split(" ")[0]).reverse().join(", ");

export const womensPg: HostelPg = {
  name: property.name,
  displayName: property.displayName,
  openingDate: property.openingDate,
  slug: "womens-pg",
  // Approximate estimates, verify in Google Maps before launch.
  commute: [
    {
      name: "DLF Cyber City", aliases: ["dlf"],
      distance: "~0.7 km", mode: "walk", time: "~10 min",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=17.4468629,78.360022&destination=DLF+Cyber+City,+Gachibowli,+Hyderabad&travelmode=walking",
    },
    {
      name: "HITEC City", aliases: ["hitec city", "hi tech city", "hitech city"],
      distance: "~3.5 km", mode: "drive", time: "~15 min",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=17.4468629,78.360022&destination=HITEC+City,+Hyderabad&travelmode=driving",
    },
    {
      name: "Mindspace Madhapur", aliases: ["mindspace", "mind space"],
      distance: "~5 km", mode: "drive", time: "~20 min",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=17.4468629,78.360022&destination=Raheja+Mindspace,+HITEC+City,+Madhapur,+Hyderabad&travelmode=driving",
    },
    {
      name: "Financial District", aliases: ["financial district"],
      distance: "~5 km", mode: "drive", time: "~20 min",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=17.4468629,78.360022&destination=Financial+District,+Nanakramguda,+Hyderabad&travelmode=driving",
    },
  ],
  theme: property.theme,
  tagline: "Opened December 2026",
  shortDescription: `${property.name} near DLF Cyber City, Gachibowli, Hyderabad with ${sharing} sharing.`,
  overview: [`${property.name} opened in December 2026 near DLF Cyber City for students and working professionals. Choose 1, 2, 3 or 4 sharing rooms, AC or non-AC, with ${overviewAmenities}.`],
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
  whatsapp: property.whatsapp,
  landmarks,
  rentsConfirmed: true,
  roomTypes,
  roomPhotos: {
    "3 sharing": {
      photo: threeCots.src,
      confirmed: true,
      note: "Three separate single cots visible.",
    },
    // TODO: confirm with client that this room is the 2-sharing type
    "2 sharing": {
      photo: photos["room-double-bed"].full.src,
      confirmed: false,
      note: "One double bed. Sharing capacity is unverified.",
    },
  },
  amenities,
  food: foodItems,
  gallery: [
    photo("exterior-tall", "Building", "Women’s hostel exterior"),
    photo("exterior-gate", "Building", "Women’s hostel entrance"),
    threeCots,
    photo("room-double-bed", "Rooms", "Room with a double bed and a wardrobe"),
    photo("lobby", "Common areas", "Ground-floor reception and seating area"),
    photo("bathroom-shower", "Bathrooms", "Bathroom with shower"),
    photo("bathroom-basin", "Bathrooms", "Bathroom wash basin with mirror"),
    photo("utility-generator", "Facilities", "Ground-floor utility area with backup generator"),
    photo("bathroom-toilet", "Bathrooms", "Toilet and tap area"),
    { ...photo("room-wardrobes", "Rooms", "Room with three wardrobes and cots"), hold: true }, // HOLD for room cards and their lightbox
  ],
  // TODO: client to confirm — genuine resident testimonials approved for publication.
  testimonials: [],
};
