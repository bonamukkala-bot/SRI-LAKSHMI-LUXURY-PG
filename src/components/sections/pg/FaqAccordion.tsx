"use client";

import { useLanguage } from "@/components/useLanguage";

import { actions } from "@/data/pgActions";
import { chat } from "@/data/chatbot";
import { useEntrance } from "./useEntrance";
import { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { whatsappLink } from "@/lib/links";
import { pages } from "@/data/pages";
import type { SiteFaq } from "@/lib/types";

export function FaqAccordion({
  items,
  hostel = false,
}: {
  items: SiteFaq[];
  hostel?: boolean;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>(hostel ? items[0]?.id : null);
  const root = useEntrance<HTMLDivElement>(hostel);
  return (
    <div
      ref={root}
      className={hostel ? "pg-questions" : "divide-y divide-border"}
    >
      {items.map(
        (
          { id, question, answer, needsConfirmation, fallbackAnswer },
          index,
        ) => {
          const expanded = open === id;
          return (
            <div key={id} data-motion={hostel || undefined}>
              <div
                className={hostel ? "query" : undefined}
                data-active={expanded}
              >
                <h3 className="font-body text-base font-semibold tracking-normal">
                  <button
                    data-question={id}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`answer-${id}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left leading-relaxed text-accent"
                    onKeyDown={
                      hostel
                        ? (e) => {
                            if (e.key !== "ArrowDown" && e.key !== "ArrowUp")
                              return;
                            e.preventDefault();
                            const next =
                              index + (e.key === "ArrowDown" ? 1 : -1);
                            const buttons =
                              root.current?.querySelectorAll<HTMLButtonElement>(
                                "[data-question]",
                              );
                            buttons?.[
                              (next + items.length) % items.length
                            ].focus();
                          }
                        : undefined
                    }
                    onClick={() => setOpen(expanded ? null : id)}
                  >
                    {hostel ? (
                      <>
                        <span aria-hidden className="ordinal">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{t(question)}</span>
                      </>
                    ) : (
                      t(question)
                    )}
                    <Plus
                      aria-hidden
                      size={19}
                      className={`shrink-0 motion-safe:transition-transform ${expanded ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`answer-${id}`}
                  hidden={!hostel && !expanded}
                  className={hostel ? "response" : "faq-answer"}
                >
                  <div className={hostel ? "overflow-hidden" : undefined}>
                    <p className="max-w-3xl pb-5 text-muted">
                      {t(needsConfirmation ? fallbackAnswer : answer)}
                    </p>
                    {needsConfirmation && (
                      <a
                        tabIndex={expanded ? 0 : -1}
                        href={whatsappLink(question)}
                        className="mb-5 inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast"
                      >
                        {t(pages.faq.ask)}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        },
      )}
      {hostel && (
        <div className="pg-ticket flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 text-accent">
          <p className="font-semibold">
            {t(actions.question)}{" "}
            <a className="underline underline-offset-4" href={whatsappLink()}>
              {t(actions.ask)}
            </a>
          </p>
          <button
            type="button"
            className="pg-go"
            onClick={() =>
              Array.from(
                document.querySelectorAll<HTMLButtonElement>(
                  'button[aria-haspopup="dialog"]',
                ),
              )
                .find((b) => b.ariaLabel === t(chat.launch))
                ?.click()
            }
          >
            <MessageCircle size={18} aria-hidden />
            {t(chat.launch)}
          </button>
        </div>
      )}
    </div>
  );
}
