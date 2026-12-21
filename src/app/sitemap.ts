import type { MetadataRoute } from "next";
import { navigation } from "@/data/site";
import { privacy } from "@/data/privacy";
import { absoluteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [...navigation, privacy].map(({ href }) => ({
    url: absoluteUrl(href),
    lastModified,
    priority: href === "/" ? 1 : href.endsWith("-pg/") ? 0.9 : href === "/contact/" ? 0.8 : 0.7,
  }));
}
