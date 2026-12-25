import { overviewAmenities } from "./amenities";
import type { GalleryImage } from "@/lib/types";
import { mensPhotoReview } from "./mens-photo-review";
import { mensExteriorPhotos } from "./mens-exterior";
import { mensRoomPhotos } from "./mens-rooms";
import { mensBathroomPhotos } from "./mens-bathrooms";
import { mensThreeSharingPhoto } from "./mens-3-sharing-photo.generated";
import threeSharingYellow from "../../public/images/mens/3-sharing-yellow-room-800.webp";
import { mensFourSharingPhoto } from "./mens-4-sharing-photo.generated";
import fourSharingYellow from "../../public/images/mens/4-sharing-yellow-room-800.webp";
import { photos } from "./mens-pg-photos.generated";
import { foodItems } from "./food";
import { directionsLink } from "@/lib/links";
import { site } from "./site";
import { amenities, landmarks, room, type HostelPg } from "./shared";

function roomPhoto(key: keyof typeof photos, caption: string): GalleryImage {
  const photo = photos[key];
  return { ...photo, confirmed: false, category: "Rooms", src: photo.full.src, caption, alt: caption };
}

const reviewed: GalleryImage[] = Object.entries(mensPhotoReview).flatMap(([key, review]) => {
  if (!review.published) return [];
  const asset = photos[key as keyof typeof photos];
  return [{ ...asset, confirmed: true, category: review.category, src: asset.full.src,
    caption: review.caption, alt: review.caption }];
});

const property = site.properties[0];
const origin = `${property.latitude},${property.longitude}`;

const roomTypes: HostelPg["roomTypes"] = [
  {
    ...room("4 sharing", 8000, false),
    confirmed: true,
    alt: "Two double beds with floral and geometric bedspreads and a wooden wardrobe in a bright yellow room",
    objectPosition: "50% 55%",
    images: [
      {
        src: {
          ...fourSharingYellow,
          blurDataURL: mensFourSharingPhoto.blurDataURL,
        },
        alt: "Two double beds with floral and geometric bedspreads and a wooden wardrobe in a bright yellow room",
      },
    ],
  },
  {
    ...room("3 sharing", 10000, false),
    confirmed: true,
    alt: "Three single beds with floral bedspreads in a bright yellow room",
    objectPosition: "50% 60%",
    images: [
      {
        src: {
          ...threeSharingYellow,
          blurDataURL: mensThreeSharingPhoto.blurDataURL,
        },
        alt: "Three single beds with floral bedspreads in a bright yellow room",
      },
    ],
  },
  room("2 sharing", 12000),
];
const sharing = roomTypes.map(room => room.sharing.split(" ")[0]).reverse().join(", ");

export const mensPg: HostelPg = {
  name: property.name,
  displayName: property.displayName,
  openingDate: property.openingDate,
  slug: "mens-pg",
  // Approximate, verify in Google Maps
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
  tagline: "Since 2021",
  shortDescription: `${property.name} near DLF Cyber City, Gachibowli, Hyderabad with ${sharing} sharing.`,
  overview: [`${property.name} has housed students and working professionals near DLF Cyber City since May 2021. Choose 2, 3 or 4 sharing rooms, AC or non-AC, with ${overviewAmenities}.`],
  addressConfirmed: false,
  fullAddress: property.address,
  area: "Gachibowli",
  city: "Hyderabad",
  // TODO: client to confirm — street, area and PIN code.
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
  // TODO: confirm with client that these are photos of the real men's hostel rooms
  roomPhotos: {
    "2 sharing": {
      photo: photos["mens-room-two-cots"].full.src,
      confirmed: false,
      note: "Two individual cot frames. Awaiting hostel confirmation.",
    },
  },
  amenities,
  food: foodItems,
  gallery: [
    ...mensExteriorPhotos,
    ...mensRoomPhotos,
    ...mensBathroomPhotos,
    ...reviewed,
    // Earlier photos await confirmation that they are genuine and current.
    roomPhoto("mens-room-wardrobe", "Room with beds and a six-door wardrobe"),
    roomPhoto("mens-room-twin", "Room with two cots and a window"),
  ],
  // TODO: client to confirm — genuine resident testimonials approved for publication.
  testimonials: [],
};
