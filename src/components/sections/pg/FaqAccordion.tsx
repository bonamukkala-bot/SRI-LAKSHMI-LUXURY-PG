"use client";

import { useLanguage } from "@/components/useLanguage";

import { useState } from "react";
import { Plus } from "lucide-react";
import { whatsappLink } from "@/lib/links";
import { pages } from "@/data/pages";
import type { SiteFaq } from "@/lib/types";

export function FaqAccordion({ items }: { items: SiteFaq[] }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="divide-y divide-border">
      {items.map(({ id, question, answer, needsConfirmation, fallbackAnswer }) => {
        const expanded = open === id;
        return (
          <div key={id}>
            <h3 className="font-body text-base font-semibold tracking-normal">
              <button data-question={id} type="button" aria-expanded={expanded} aria-controls={`answer-${id}`}
                className="flex w-full items-center justify-between gap-4 py-5 text-left leading-relaxed text-accent"
                onClick={() => setOpen(expanded ? null : id)}>
                {t(question)}
                <Plus aria-hidden size={19} className={`shrink-0 motion-safe:transition-transform ${expanded ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <div id={`answer-${id}`} hidden={!expanded} className="faq-answer">
              <p className="max-w-3xl pb-5 text-muted">{t(needsConfirmation ? fallbackAnswer : answer)}</p>
              {needsConfirmation && (
                <a href={whatsappLink(question)} className="mb-5 inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast">
                  {t(pages.faq.ask)}
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
