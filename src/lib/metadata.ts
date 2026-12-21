import type { Metadata } from "next";
import { site } from "@/data/site";
import { seo } from "@/data/seo";

export function absoluteUrl(path: string) {
  return new URL(path, site.siteUrl).href;
}

export function pageMetadata({ href }: { href: string }): Metadata {
  const { title, description } = seo[href];
  const fullTitle = `${title} | ${site.name}`;
  const url = absoluteUrl(href);
  const image = { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: site.name };
  return {
    title: href === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle, description, url, siteName: site.name,
      type: "website", locale: "en_IN", images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
