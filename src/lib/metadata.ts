import type { Metadata } from "next";
import { site } from "@/data/site";
import { localPath, translator, type Language } from "@/data/language";
import { seo } from "@/data/seo";

export function absoluteUrl(path: string) {
  return new URL(path, site.siteUrl).href;
}

export function pageMetadata({ href }: { href: string }, lang: Language = "en"): Metadata {
  const t = translator(lang);
  const title = t(seo[href].title);
  const description = t(seo[href].description);
  const fullTitle = `${title} | ${site.name}`;
  const url = absoluteUrl(localPath(href, lang));
  const image = { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: site.name };
  return {
    metadataBase: new URL(site.siteUrl),
    title: href === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url, languages: href === "/404/" ? undefined : {
      en: absoluteUrl(href), te: absoluteUrl(localPath(href, "te")), "x-default": absoluteUrl(href),
    } },
    openGraph: {
      title: fullTitle, description, url, siteName: site.name,
      type: "website", locale: lang === "te" ? "te_IN" : "en_IN", images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
