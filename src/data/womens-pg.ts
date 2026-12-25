import { overviewAmenities } from "./amenities";
import type { GalleryImage } from "@/lib/types";
import { photos } from "./womens-pg-photos.generated";
import { womensExteriorPhotos } from "./womens-exterior";
import { womensRoomPhotos } from "./womens-rooms";
import { womensTwoSharingPhoto } from "./womens-2-sharing-photo.generated";
import twoSharingBlue from "../../public/images/womens/2-sharing-blue-room-800.webp";
import { womensOneSharingPhoto } from "./womens-1-sharing-photo.generated";
import oneSharingBurgundy from "../../public/images/womens/1-sharing-burgundy-room-800.webp";
import { foodItems } from "./food";
import { directionsLink } from "@/lib/links";
import { site } from "./site";
import { amenities, landmarks, room, type HostelPg } from "./shared";

function photo(key: keyof typeof photos, category: GalleryImage["category"], caption: string): GalleryImage {
  const asset = photos[key];
  return { ...asset, src: asset.full.src, confirmed: true, category, caption, alt: caption };
}

const property = site.properties[1];
const origin = `${property.latitude},${property.longitude}`;

const roomTypes: HostelPg["roomTypes"] = [
  room("4 sharing", 7000),
  room("3 sharing", 8000),
  {
    ...room("2 sharing", 10000, false),
    confirmed: true,
    alt: "Two single beds with blue floral bedspreads and a wooden wardrobe in a bright white room",
    objectPosition: "50% 60%",
    images: [
      {
        src: {
          ...twoSharingBlue,
          blurDataURL: womensTwoSharingPhoto.blurDataURL,
        },
        alt: "Two single beds with blue floral bedspreads and a wooden wardrobe in a bright white room",
      },
    ],
  },
  {
    ...room("1 sharing", 17000, false),
    confirmed: true,
    alt: "Single bed with a maroon leaf-pattern bedspread and curtains in a bright white room",
    objectPosition: "50% 65%",
    images: [
      {
        src: {
          ...oneSharingBurgundy,
          blurDataURL: womensOneSharingPhoto.blurDataURL,
        },
        alt: "Single bed with a maroon leaf-pattern bedspread and curtains in a bright white room",
      },
    ],
  },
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
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=DLF+Cyber+City,+Gachibowli,+Hyderabad&travelmode=walking`,
    },
    {
      name: "HITEC City", aliases: ["hitec city", "hi tech city", "hitech city"],
      distance: "~3.5 km", mode: "drive", time: "~15 min",
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=HITEC+City,+Hyderabad&travelmode=driving`,
    },
    {
      name: "Mindspace Madhapur", aliases: ["mindspace", "mind space"],
      distance: "~5 km", mode: "drive", time: "~20 min",
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=Raheja+Mindspace,+HITEC+City,+Madhapur,+Hyderabad&travelmode=driving`,
    },
    {
      name: "Financial District", aliases: ["financial district"],
      distance: "~5 km", mode: "drive", time: "~20 min",
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=Financial+District,+Nanakramguda,+Hyderabad&travelmode=driving`,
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
  mapsUrl: property.mapsUrl,
  googleMapsUrl: directionsLink(property),
  phone: site.phone,
  secondaryPhone: property.secondaryPhone,
  whatsapp: property.whatsapp,
  landmarks,
  rentsConfirmed: true,
  roomTypes,
  roomPhotos: {},
  amenities,
  food: foodItems,
  gallery: [
    ...womensExteriorPhotos,
    ...womensRoomPhotos,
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
