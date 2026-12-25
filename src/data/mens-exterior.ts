import type { GalleryImage } from "@/lib/types";
import entranceImg from "../../public/images/mens/mens-entrance.webp";
import buildingFrontImg from "../../public/images/mens/mens-building-front.webp";

function exteriorEntry(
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
    category: "Building",
    published: true,
    confirmed: true,
    src,
    card: imageAsset,
    full: imageAsset,
    caption,
    alt,
  };
}

export const mensExteriorPhotos: GalleryImage[] = [
  exteriorEntry(
    "/images/mens/mens-entrance.webp",
    entranceImg,
    "Men's hostel main entrance",
    "Main entrance of Sri Lakshmi Men's Hostel showing the blue and yellow signboard with phone numbers, black gate, and parked bikes",
  ),
  exteriorEntry(
    "/images/mens/mens-building-front.webp",
    buildingFrontImg,
    "Men's hostel building view",
    "Front exterior view of Sri Lakshmi Men's Hostel pink and grey building facade with white window frames above the entrance gate",
  ),
];
