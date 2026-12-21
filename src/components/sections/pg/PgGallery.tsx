import { galleryPhotos } from "@/lib/gallery";
import type { Pg } from "@/lib/types";
import { PgSection } from "./PgSection";
import { GalleryViewer } from "./GalleryViewer";

export function PgGallery({ pg }: { pg: Pg }) {
  const photos = galleryPhotos(pg);
  return (
    <PgSection id="gallery">
      <GalleryViewer photos={photos} />
    </PgSection>
  );
}
