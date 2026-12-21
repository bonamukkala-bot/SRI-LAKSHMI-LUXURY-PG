import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { brandColors } from "@/data/brand";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: site.shortName,
    start_url: "/", display: "standalone", lang: "en-IN",
    theme_color: brandColors.navy, background_color: brandColors.navy,
    icons: [
      { src: "/sl.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
