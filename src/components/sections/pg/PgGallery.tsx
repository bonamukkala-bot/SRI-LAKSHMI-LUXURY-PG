import { translator, type LocaleProps } from "@/data/language";
import { sections } from "@/data/pg";
import { galleryPhotos } from "@/lib/gallery";
import type { Pg } from "@/lib/types";
import { PgGalleryHeader } from "./PgGalleryHeader";
import { GalleryViewer } from "./GalleryViewer";
import { WomensExterior } from "./WomensExterior";

export function PgGallery({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  const photos = galleryPhotos(pg);

  if (pg.theme === "womens") {
    const exterior = photos.filter(photo => photo.category === "Building");
    const rest = photos.filter(photo => photo.category !== "Building");
    return (
      <PgGalleryHeader title={t(sections.gallery)}>
        {exterior.length > 0 && <WomensExterior exterior={exterior} allPhotos={photos} />}
        <GalleryViewer belowFold photos={rest} />
      </PgGalleryHeader>
    );
  }

  return (
    <PgGalleryHeader title={t(sections.gallery)}>
      <GalleryViewer belowFold photos={photos} />
    </PgGalleryHeader>
  );
}
