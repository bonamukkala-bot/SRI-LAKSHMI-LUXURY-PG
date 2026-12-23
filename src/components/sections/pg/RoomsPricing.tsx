import { translator, type LocaleProps } from "@/data/language";
import { enquiry, labels, money } from "@/data/pg";
import { charges } from "@/data/shared";
import type { Pg } from "@/lib/types";
import { whatsappLink } from "@/lib/links";
import { PgSection } from "./PgSection";

export function RoomsPricing({ lang, pg }: LocaleProps & { pg: Pg }) {
  const t = translator(lang);
  return (
    <PgSection lang={lang} id="rooms" title={labels.rooms}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
        {pg.roomTypes.map(room => (
          <article key={room.sharing} className="rounded-2xl border border-border bg-white/70 p-5">
            <h3 className="text-accent">{t(room.sharing)}</h3>
            <p className="my-2"><strong className="text-2xl">{money(room.monthlyRent)}</strong>{t(labels.monthly)}</p>
            <p className="text-sm text-muted">{t(labels.cooling)}</p>
            <a className="mt-4 inline-block rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-contrast"
              href={whatsappLink(enquiry(pg, room), pg.whatsapp)}>{t(labels.ask)}</a>
          </article>
        ))}
      </div>
      <p className="mt-5 rounded-2xl bg-accent-soft p-5 text-sm leading-7">
        {charges.map((charge, i) => <span key={charge}>{i > 0 && " · "}{t(charge)}
          {i === 2 && <> (<a className="font-semibold text-accent underline" href={whatsappLink(labels.askAdvance(pg.name), pg.whatsapp)}>{t(labels.ask)}</a>)</>}
        </span>)}
      </p>
    </PgSection>
  );
}
