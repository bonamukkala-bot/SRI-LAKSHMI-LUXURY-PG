"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "../useLanguage";
import { englishPath } from "@/data/language";
import { pgs, site } from "@/data";
import { home, visitMessage } from "@/data/home";
import { whatsappLink } from "@/lib/links";
import s from "./FloatingWhatsApp.module.css";

/** Desktop-only (>= 768px) round floating WhatsApp button at bottom-right. */
export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const path = englishPath(usePathname()).replace(/\/$/, "");
  const currentPg = pgs.find(pg => `/${pg.slug}` === path);
  const [hidden, setHidden] = useState(false);

  // Hide while chatbot panel, lightbox, or modal menu is open (html.scroll-locked).
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setHidden(root.classList.contains("scroll-locked"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const number = currentPg ? currentPg.whatsapp : site.whatsapp;
  const message = currentPg ? visitMessage(currentPg.name) : site.message;
  const label = t(home.whatsapp);

  return (
    <a
      href={whatsappLink(message, number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-location="floating_whatsapp"
      data-theme={currentPg?.theme}
      data-hidden={hidden ? "true" : undefined}
      className={s.root}
    >
      <span className={s.label} aria-hidden="true">
        {label}
      </span>
      <span className={s.circle} aria-hidden="true">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          focusable="false"
        >
          <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2.2 21.8l4.9-1.28A9.9 9.9 0 1 0 12.04 2Zm0 18.08a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.91.76.78-2.83-.2-.31a8.2 8.2 0 1 1 6.81 3.7Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12s-.63.8-.78.96c-.14.17-.28.19-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.24-.02-.38.1-.5.11-.11.25-.28.37-.43.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.65 4.2 3.71.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.48-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z" />
        </svg>
      </span>
    </a>
  );
}
