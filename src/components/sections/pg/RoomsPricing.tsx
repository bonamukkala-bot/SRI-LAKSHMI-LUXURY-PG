import Image from "next/image";
import type { Pg } from "@/lib/types";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { terms } from "@/data/shared";
import { acSupplement, enquiry, labels, money, roomName } from "@/data/pg";
import { whatsappLink } from "@/lib/links";
import { PgSection } from "./PgSection";

export function RoomsPricing({ pg }: { pg: Pg }) {
  return (
    <PgSection id="rooms" title={labels.rooms}>
      <div className={`grid gap-4 md:grid-cols-2 ${pg.roomTypes.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
        {pg.roomTypes.map(room => (
          <article key={room.sharing} className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white/60 p-5">
            {room.image?.published && room.image.card && (
              <div className="-mx-5 -mt-5 mb-5">
                <Image {...room.image.card} alt={room.image.alt} placeholder="blur" loading="lazy"
                  sizes="(min-width: 1280px) 252px, (min-width: 1152px) 520px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 40px)"
                  className="aspect-[4/3] w-full object-cover" />
              </div>
            )}
            <div className="flex flex-col items-start gap-3">
              <h3 className="text-2xl">{roomName(room)}</h3>
              <span className="rounded-full bg-accent-soft px-2 py-1 text-xs font-semibold text-accent">{labels.cooling}</span>
            </div>
            <p className="mt-6 text-sm text-muted">
              <strong className="text-3xl text-accent">{money(room.monthlyRent)}</strong>{labels.monthly}
            </p>
            <p className="mt-2 text-sm">{labels.deposit} · {money(room.securityDeposit)}</p>
            {site.showAcExtra && <p className="mt-2 text-sm">{acSupplement(room)}</p>}
            <div className="mb-6 mt-5 grow space-y-3 border-t border-border pt-4 text-sm text-muted">
              <p>{terms.maintenance}</p>
              <p>{terms.advance}</p>
              <p>{terms.electricity}</p>
              <p>{terms.notice}</p>
            </div>
            <a data-location="room_card" data-room={room.sharing} href={whatsappLink(enquiry(pg, room), pg.whatsapp)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-accent-contrast hover:brightness-110">
              <MessageCircle size={16} aria-hidden />{labels.enquire}
            </a>
          </article>
        ))}
      </div>
    </PgSection>
  );
}
