import type { GalleryImage } from "@/lib/types";
import twoDoubleBeds from "../../public/images/mens/room-two-double-beds.webp";
import blueBedsWardrobe from "../../public/images/mens/room-blue-beds-wardrobe.webp";
import blueMaroonBeds from "../../public/images/mens/room-blue-maroon-beds.webp";
import yellowNavyBed from "../../public/images/mens/room-yellow-navy-bed.webp";
import bedsWallTv from "../../public/images/mens/room-beds-wall-tv.webp";
import yellowSixDoorWardrobe from "../../public/images/mens/room-yellow-six-door-wardrobe.webp";
import yellowThreeBeds from "../../public/images/mens/room-yellow-three-beds.webp";
import yellowBlueBed from "../../public/images/mens/room-yellow-blue-bed.webp";

function roomEntry(
  src: `/images/mens/${string}.webp`,
  asset: { width: number; height: number; blurDataURL?: string },
  caption: string,
  alt: string,
): GalleryImage {
  const imageAsset = {
    src,
    width: asset.width,
    height: asset.height,
    blurDataURL: asset.blurDataURL ?? "",
  };
  return {
    category: "Rooms",
    published: true,
    confirmed: true,
    src,
    card: imageAsset,
    full: imageAsset,
    caption,
    alt,
  };
}

export const mensRoomPhotos: GalleryImage[] = [
  roomEntry(
    "/images/mens/room-two-double-beds.webp",
    twoDoubleBeds,
    "Room with two double beds and wardrobe",
    "Bright bedroom with two double beds in maroon floral and teal geometric bedding, a wooden wardrobe, a window, and a ceiling fan",
  ),
  roomEntry(
    "/images/mens/room-blue-beds-wardrobe.webp",
    blueBedsWardrobe,
    "Two blue-sheeted beds beside a wardrobe",
    "Bedroom with two beds in blue floral sheets beside a wooden wardrobe and two windows",
  ),
  roomEntry(
    "/images/mens/room-blue-maroon-beds.webp",
    blueMaroonBeds,
    "Room with blue and maroon floral beds",
    "Bedroom with blue floral beds, a maroon floral double bed, a wooden wardrobe, and a window",
  ),
  roomEntry(
    "/images/mens/room-yellow-navy-bed.webp",
    yellowNavyBed,
    "Yellow room with navy floral double bed",
    "Bedroom with yellow walls, a curtained window, and a double bed with navy and white floral bedding",
  ),
  roomEntry(
    "/images/mens/room-beds-wall-tv.webp",
    bedsWallTv,
    "Two beds facing a wall-mounted TV",
    "Bedroom with two beds in beige floral sheets facing a wall-mounted TV beside a curtained window and wooden wardrobe",
  ),
  roomEntry(
    "/images/mens/room-yellow-six-door-wardrobe.webp",
    yellowSixDoorWardrobe,
    "Yellow room with beds and wardrobe",
    "Bedroom with yellow walls, a six-door wooden wardrobe, a window, and three single beds in maroon, light blue, and cream sheets",
  ),
  roomEntry(
    "/images/mens/room-yellow-three-beds.webp",
    yellowThreeBeds,
    "Yellow room with three single beds",
    "Bedroom with yellow walls, two windows, and three single beds with maroon, blue, and teal floral bedding",
  ),
  roomEntry(
    "/images/mens/room-yellow-blue-bed.webp",
    yellowBlueBed,
    "Yellow room with blue floral double bed",
    "Bedroom with yellow walls, patterned window curtains, and a double bed with blue and red floral bedding",
  ),
];
