import { getPgBySlug } from "@/data";
import { pageMetadata } from "@/lib/metadata";
import { PgPage } from "@/components/sections/pg/PgPage";

const pg = getPgBySlug("womens-pg")!;
export const metadata = pageMetadata({ href: `/${pg.slug}/` });

export default function Page() {
  return <PgPage pg={pg} />;
}
