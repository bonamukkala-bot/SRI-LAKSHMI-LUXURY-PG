import type { GalleryImage } from "@/lib/types";
import frontImg from "../../public/images/womens/front.webp";
import buildingImg from "../../public/images/womens/building.webp";
import entranceImg from "../../public/images/womens/entrance.webp";

export const womensExteriorMedia = {
  "/images/womens/front.webp": frontImg,
  "/images/womens/building.webp": buildingImg,
  "/images/womens/entrance.webp": entranceImg,
} as const;

export const womensExteriorPhotos: GalleryImage[] = [
  {
    category: "Building",
    published: true,
    confirmed: true,
    src: "/images/womens/front.webp",
    card: {
      src: "/images/womens/front.webp",
      width: frontImg.width,
      height: frontImg.height,
      blurDataURL: frontImg.blurDataURL ?? "",
    },
    full: {
      src: "/images/womens/front.webp",
      width: frontImg.width,
      height: frontImg.height,
      blurDataURL: frontImg.blurDataURL ?? "",
    },
    caption: "Women's hostel front view",
    alt: "Wide front view of Sri Lakshmi Women's Hostel showing the yellow signboards with phone numbers and the main gate",
  },
  {
    category: "Building",
    published: true,
    confirmed: true,
    src: "/images/womens/building.webp",
    card: {
      src: "/images/womens/building.webp",
      width: buildingImg.width,
      height: buildingImg.height,
      blurDataURL: buildingImg.blurDataURL ?? "",
    },
    full: {
      src: "/images/womens/building.webp",
      width: buildingImg.width,
      height: buildingImg.height,
      blurDataURL: buildingImg.blurDataURL ?? "",
    },
    caption: "Our building",
    alt: "Portrait view of Sri Lakshmi Women's Hostel building facade with its yellow signboard and phone numbers",
  },
  {
    category: "Building",
    published: true,
    confirmed: true,
    src: "/images/womens/entrance.webp",
    card: {
      src: "/images/womens/entrance.webp",
      width: entranceImg.width,
      height: entranceImg.height,
      blurDataURL: entranceImg.blurDataURL ?? "",
    },
    full: {
      src: "/images/womens/entrance.webp",
      width: entranceImg.width,
      height: entranceImg.height,
      blurDataURL: entranceImg.blurDataURL ?? "",
    },
    caption: "Main entrance",
    alt: "Main entrance gate and steps of Sri Lakshmi Women's Hostel with the yellow information signboard",
  },
];
