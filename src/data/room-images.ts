import type { RoomImage, RoomType } from "@/lib/types";
import sharing1 from "../../public/images/rooms/sharing-1.webp";
import sharing2 from "../../public/images/rooms/sharing-2.webp";
import sharing3 from "../../public/images/rooms/sharing-3.webp";
import sharing4 from "../../public/images/rooms/sharing-4.webp";

export interface RoomMediaConfig {
  images: RoomImage[];
  alt?: string;
  objectPosition?: string;
  note?: string;
}

/**
 * Shared room card photos keyed by sharing type.
 * Static ES imports ensure paths work under static export and any basePath.
 */
export const roomMedia: Record<RoomType["sharing"], RoomMediaConfig> = {
  "1 sharing": {
    images: [
      {
        src: sharing1,
        alt: "Single sharing room with one bed and yellow walls",
      },
    ],
    alt: "Single sharing room with one bed and yellow walls",
    objectPosition: "50% 82%",
    note: "Illustrative image",
  },
  "2 sharing": {
    images: [
      {
        src: sharing2,
        alt: "2 sharing room with a double bed and yellow walls",
      },
    ],
    alt: "2 sharing room with a double bed and yellow walls",
    objectPosition: "50% 65%",
  },
  "3 sharing": {
    images: [
      {
        src: sharing3,
        alt: "3 sharing room with three single beds in a row",
      },
    ],
    alt: "3 sharing room with three single beds in a row",
    objectPosition: "50% 70%",
  },
  "4 sharing": {
    images: [
      {
        src: sharing4,
        alt: "4 sharing room with two double beds and a wardrobe",
      },
    ],
    alt: "4 sharing room with two double beds and a wardrobe",
    objectPosition: "50% 55%",
  },
};
