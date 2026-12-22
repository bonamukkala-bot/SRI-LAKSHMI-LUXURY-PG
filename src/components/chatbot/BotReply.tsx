import { MapPin, MessageCircle } from "lucide-react";
import { chat } from "@/data/chatbot";
import { site } from "@/data/site";
import { labels, money } from "@/data/pg";
import { maintenance, terms } from "@/data/shared";
import type { Reply } from "@/lib/chatbot";
import { whatsappLink } from "@/lib/links";

const action = "mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-4 font-semibold text-white";

export function ReplyText({ text }: { text: string }) {
  return <span className="whitespace-pre-line">{text.replace(/^[*-] /gm, "\u2022 ").split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    i % 2 ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  )}</span>;
}

export function BotReply({ reply }: { reply: Reply }) {
  const { room, hostel, property, handoff, question } = reply;
  const number = site.whatsapp;
  const message = room && hostel && !handoff ? chat.booking(hostel, room.sharing) : [hostel, question].filter(Boolean).join(" - ");
  return (
    <div data-theme={reply.audience && `${reply.audience}s`} className="mr-2 rounded-3xl rounded-bl-md border border-border bg-white p-5 shadow-sm">
      <p><ReplyText text={reply.text} /></p>
      {reply.gallery && <a className={action} href={reply.gallery} target="_blank" rel="noopener noreferrer">{chat.photos}</a>}
      {property && <a className={action} href={property.googleMapsUrl} target="_blank" rel="noopener noreferrer">
        <MapPin size={18} aria-hidden />{chat.directions}
      </a>}
      {(room || handoff) && (
        <div className="mt-3 rounded-2xl bg-accent-soft p-4 text-accent">
          <p className="font-semibold">{hostel ?? chat.owner}</p>
          {room && <>
            <div className="my-3 flex flex-wrap items-baseline justify-between gap-1">
              <span>{room.sharing}</span>
              <span><strong className="text-2xl">{money(room.monthlyRent)}</strong>{labels.monthly}</span>
            </div>
            <dl className="space-y-2 border-y border-accent/20 py-3">
              {[
                [labels.deposit, money(room.securityDeposit)],
                [chat.advance, chat.askAmount],
                [chat.maintenance, money(maintenance)],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-1">
                  <dt>{label}</dt><dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">{terms.electricity}</p>
          </>}
          {handoff && <p>{number}</p>}
          <a className={action} href={whatsappLink(message, number)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden />{handoff ? chat.whatsapp : chat.book}
          </a>
        </div>
      )}
    </div>
  );
}
