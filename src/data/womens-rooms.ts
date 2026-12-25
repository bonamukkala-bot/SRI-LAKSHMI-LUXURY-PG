import type { GalleryImage } from "@/lib/types";
import yellowMirror from "../../public/images/womens/room-yellow-mirror.webp";
import twoDoubleBeds from "../../public/images/womens/room-two-double-beds.webp";
import blueBedsWardrobe from "../../public/images/womens/room-blue-beds-wardrobe.webp";
import purpleBedsWardrobe from "../../public/images/womens/room-purple-beds-wardrobe.webp";
import blueMaroonBeds from "../../public/images/womens/room-blue-maroon-beds.webp";
import bedsWallTv from "../../public/images/womens/room-beds-wall-tv.webp";
import threeSingleCots from "../../public/images/womens/room-three-single-cots.webp";
import threeBedsShelves from "../../public/images/womens/room-three-beds-shelves.webp";

function roomEntry(
  src: `/images/womens/${string}.webp`,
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

export const womensRoomPhotos: GalleryImage[] = [
  roomEntry(
    "/images/womens/room-yellow-mirror.webp",
    yellowMirror,
    "Yellow room with bed and wall mirror",
    "Bedroom with yellow walls, a panelled door, a vertical wall mirror, and a bed with maroon floral bedding",
  ),
  roomEntry(
    "/images/womens/room-two-double-beds.webp",
    twoDoubleBeds,
    "Room with two double beds and wardrobe",
    "Bright bedroom with two double beds in maroon floral and teal geometric bedding, a wooden wardrobe, a window, and a ceiling fan",
  ),
  roomEntry(
    "/images/womens/room-blue-beds-wardrobe.webp",
    blueBedsWardrobe,
    "Two blue-sheeted beds beside a wardrobe",
    "Bedroom with two beds in blue floral sheets beside a wooden wardrobe and two windows",
  ),
  roomEntry(
    "/images/womens/room-purple-beds-wardrobe.webp",
    purpleBedsWardrobe,
    "Purple floral beds beside a wardrobe",
    "Bedroom with purple floral bedding beside a wooden wardrobe and a window",
  ),
  roomEntry(
    "/images/womens/room-blue-maroon-beds.webp",
    blueMaroonBeds,
    "Room with blue and maroon floral beds",
    "Bedroom with blue floral beds, a maroon floral double bed, a wooden wardrobe, and a window",
  ),
  roomEntry(
    "/images/womens/room-beds-wall-tv.webp",
    bedsWallTv,
    "Two beds facing a wall-mounted TV",
    "Bedroom with two beds in beige floral sheets facing a wall-mounted TV beside a curtained window and wooden wardrobe",
  ),
  roomEntry(
    "/images/womens/room-three-single-cots.webp",
    threeSingleCots,
    "Three single cots with floral bedding",
    "Bedroom with three single cots in red and green floral sheets beside a teal curtain and ceiling fan",
  ),
  roomEntry(
    "/images/womens/room-three-beds-shelves.webp",
    threeBedsShelves,
    "Three beds beside wall shelves",
    "Bedroom with three single beds in floral bedding beside white wall shelves and a blue curtained window",
  ),
];
