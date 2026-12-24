import { FinalCta } from "@/components/sections/FinalCta";
import { translator, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { pages } from "@/data/pages";
import { hasGallery, pgs, site } from "@/data";
import { galleryPhotos } from "@/lib/gallery";
import { GalleryTabs } from "@/components/sections/GalleryTabs";


export default function GalleryPage({ lang }: LocaleProps) {
  const t = translator(lang);
  const groups = pgs.filter(hasGallery).map(pg => {
    const label = site.properties.find(item => item.theme === pg.theme)!.shortName;
    return {
      label, theme: pg.theme,
      photos: galleryPhotos(pg).map(photo => ({ ...photo, caption: `${label} · ${t(photo.caption)}` })),
    };
  }).filter(group => group.photos.length > 0);
  const cover = groups[0]?.photos[0];
  return (
    <main id="main-content" tabIndex={-1} data-location="gallery_page">
      {cover?.thumbnail && <link rel="preload" as="image" fetchPriority="high" media="(max-width: 767px)" href={cover.thumbnail} />}
      <JsonLd data={breadcrumb(pages.gallery, lang)} />
      <Container className="pb-20">
        <PageIntro lang={lang} {...pages.gallery} />
        <ScrollReveal><GalleryTabs groups={groups} /></ScrollReveal>
      </Container>
      <FinalCta lang={lang} />
    </main>
  );
}
