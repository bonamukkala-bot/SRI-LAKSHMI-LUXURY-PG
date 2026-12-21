import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { pages } from "@/data/pages";
import { pgs, site } from "@/data";
import { galleryPhotos } from "@/lib/gallery";
import { GalleryTabs } from "@/components/sections/GalleryTabs";

export const metadata = pageMetadata(pages.gallery);

export default function GalleryPage() {
  const groups = pgs.map(pg => {
    const label = site.properties.find(item => item.theme === pg.theme)!.shortName;
    return {
      label, theme: pg.theme,
      photos: galleryPhotos(pg).map(photo => ({ ...photo, caption: `${label} · ${photo.caption}` })),
    };
  });
  return (
    <main id="main-content" tabIndex={-1} data-location="gallery_page">
      <JsonLd data={breadcrumb(pages.gallery)} />
      <Container className="pb-20">
        <PageIntro {...pages.gallery} />
        <ScrollReveal><GalleryTabs groups={groups} /></ScrollReveal>
      </Container>
    </main>
  );
}
