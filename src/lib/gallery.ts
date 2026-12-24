import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Pg } from "./types";

export function galleryPhotos(pg: Pg) {
  return pg.gallery.filter(photo => photo.published).map(photo => ({
    ...photo,
    theme: pg.theme,
    thumbnail: photo.card?.src.replace("-card.webp", "-thumb.webp"),
    available: existsSync(join(process.cwd(), "public", photo.src)),
  }));
}
