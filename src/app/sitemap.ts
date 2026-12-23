import type { MetadataRoute } from "next";
import { navigation } from "@/data/site";
import { creditsPage } from "@/data/food";
import { privacy } from "@/data/privacy";
import { localPath } from "@/data/language";
import { absoluteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [...navigation, privacy, creditsPage].flatMap(({ href }) => (["en", "te"] as const).map(lang => ({
    url: absoluteUrl(localPath(href, lang)),
    alternates: { languages: { en: absoluteUrl(href), te: absoluteUrl(localPath(href, "te")) } },
    lastModified,
    priority: href === "/" ? 1 : href.endsWith("-pg/") ? 0.9 : href === "/contact/" ? 0.8 : 0.7,
  })));
}
