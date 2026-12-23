import { type LocaleProps } from "@/data/language";
import { galleryPhotos } from "@/lib/gallery";
import type { Pg } from "@/lib/types";
import { PgSection } from "./PgSection";
import { GalleryViewer } from "./GalleryViewer";

export function PgGallery({ lang, pg }: LocaleProps & { pg: Pg }) {
  const photos = galleryPhotos(pg);
  return (
    <PgSection lang={lang} id="gallery">
      <GalleryViewer photos={photos} />
    </PgSection>
  );
}
