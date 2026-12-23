"use client";

import { useLanguage } from "../useLanguage";
import { englishPath } from "@/data/language";
import { useEffect, useState } from "react";
import { visitMessage } from "@/data/home";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { directionsLink, telLink, whatsappLink } from "@/lib/links";

export function MobileActionBar() {
  const { t } = useLanguage();
  const path = englishPath(usePathname()).replace(/\/$/, "");
  const current = site.properties.find(pg => pg.href === path + "/");
  const [status, setStatus] = useState({ path: "", hidden: false, price: "" });

  useEffect(() => {
    const hero = document.getElementById("hero");
    const enquiry = document.getElementById("enquiry");
    const footer = document.querySelector("footer");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const hidden = !!((enquiry && visible.has(enquiry)) || (footer && visible.has(footer)));
      const price = current && hero && hero.getBoundingClientRect().bottom <= 0
        ? hero.dataset.price ?? "" : "";
      setStatus({ path, hidden, price });
    });
    for (const element of [hero, enquiry, footer]) {
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [path, current]);

  if (status.path === path && status.hidden) return null;
  const price = status.path === path && status.price;
  return (
    <nav data-location="mobile_bar" aria-label={t("Quick actions")} className="fixed left-0 bottom-0 right-14 z-30 bg-brand pb-[env(safe-area-inset-bottom)] text-accent-contrast shadow-lg md:hidden">
      {price && current ? (
        <div className="flex h-12 items-center justify-around gap-1 px-1 text-sm font-semibold">
          <span>{price}</span>
          <a href={whatsappLink(visitMessage(current.name), current.whatsapp)}
            className="flex min-h-11 items-center gap-1 rounded-full bg-cream px-3 text-brand">
            <MessageCircle size={16} aria-hidden />WhatsApp
          </a>
        </div>
      ) : (
        <div className="grid h-12 grid-cols-3 divide-x divide-white/20">
        {[
          { label: "Call", href: telLink(), Icon: Phone },
          { label: "WhatsApp", href: whatsappLink(), Icon: MessageCircle },
          { label: "Directions", href: current ? directionsLink(current) : "#directions", Icon: MapPin },
        ].map(({ label, href, Icon }) => (
          <a key={label} href={href} className="flex flex-col items-center justify-center gap-1 text-xs font-semibold focus-visible:outline-white focus-visible:-outline-offset-4">
            <Icon size={20} aria-hidden />{t(label)}
          </a>
        ))}
        </div>
      )}
    </nav>
  );
}
