import { type LocaleProps } from "@/data/language";
import { getPgBySlug } from "@/data";
import { PgPage } from "@/components/sections/pg/PgPage";

const pg = getPgBySlug("womens-pg")!;

export default function Page({ lang }: LocaleProps) {
  return <PgPage lang={lang} pg={pg} />;
}
