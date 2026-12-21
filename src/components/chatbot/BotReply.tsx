import { MapPin, MessageCircle, Phone } from "lucide-react";
import { chat } from "@/data/chatbot";
import { home } from "@/data/home";
import { site } from "@/data/site";
import type { Reply } from "@/lib/chatbot";
import { telLink, whatsappLink } from "@/lib/links";

export function BotReply({ reply, question }: { reply: Reply; question: string }) {
  const pg = reply.property;
  return (
    <div data-theme={pg?.theme} data-pg={pg?.theme ?? site.properties.find(item => item.name === reply.hostel)?.theme}
      className="mr-4 rounded-2xl rounded-bl-sm bg-accent-soft p-4">
      {pg ? (
        <>
          <p className="font-heading text-lg text-accent">{pg.name}</p>
          <p className="mt-2">{pg.fullAddress}</p>
          <p className="my-3">{pg.amenities.map(item => item.name).join(" · ")}</p>
          <p>{pg.phone}</p>
        </>
      ) : <p className="whitespace-pre-line">{reply.text}</p>}
      {(pg || reply.handoff) && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold *:inline-flex *:min-h-11 *:items-center *:gap-1 *:rounded-full *:bg-accent *:px-3 *:text-accent-contrast">
          {pg && <a href={telLink(pg.phone)}><Phone size={14} aria-hidden />{home.call}</a>}
          <button type="button" data-action="whatsapp"
            onClick={() => window.open(whatsappLink(reply.hostel ? `${reply.hostel} — ${question}` : question, pg?.whatsapp), "_blank", "noopener,noreferrer")}>
            <MessageCircle size={14} aria-hidden />{pg ? home.whatsapp : chat.whatsapp}
          </button>
          {pg && <a href={pg.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={14} aria-hidden />{chat.directions}
          </a>}
        </div>
      )}
    </div>
  );
}
