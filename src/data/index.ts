import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";

export * from "./site";
export * from "./pages";
export * from "./home";
export * from "./pg";
export * from "./faqs";
export { mensPg, womensPg };
export type * from "@/lib/types";

export const pgs = [mensPg, womensPg] as const;

export function getPgBySlug(slug: string) {
  return pgs.find((pg) => pg.slug === slug);
}

export * from "./food";
