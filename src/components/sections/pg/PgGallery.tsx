import { translator, type LocaleProps } from "@/data/language";
import { sections } from "@/data/pg";
import { galleryPhotos } from "@/lib/gallery";
import type { Pg } from "@/lib/types";
import { PgGalleryHeader } from "./PgGalleryHeader";
import { GalleryViewer } from "./GalleryViewer";

export function PgGallery({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const photos = galleryPhotos(pg);
  return (
    <PgGalleryHeader title={t(sections.gallery)}>
      <GalleryViewer belowFold photos={photos} />
    </PgGalleryHeader>
  );
}
