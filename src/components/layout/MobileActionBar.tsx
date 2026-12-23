"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../useLanguage";
import { englishPath } from "@/data/language";
import { pgs, site } from "@/data";
import { home, visitMessage } from "@/data/home";
import { telLink, whatsappLink } from "@/lib/links";

export function MobileActionBar() {
  const { t } = useLanguage();
  const path = englishPath(usePathname()).replace(/\/$/, "");
  const currentPg = pgs.find(pg => `/${pg.slug}` === path);
  const [state, setState] = useState({ path: "", visible: false });

  useEffect(() => {
    const hero = document.getElementById("hero");
    const enquiry = document.getElementById("enquiry");
    const footer = document.querySelector("footer");
    const root = document.documentElement;
    const intersecting = new Set<Element>();
    let enquiryFocused = false;

    const compute = () => {
      const pastHero = !hero || hero.getBoundingClientRect().bottom <= 0;
      const modalOpen = root.classList.contains("scroll-locked");
      const enquiryInView = Boolean(enquiry && intersecting.has(enquiry));
      const footerInView = Boolean(footer && intersecting.has(footer));
      const visible = pastHero && !modalOpen && !enquiryInView && !enquiryFocused && !footerInView;
      root.dataset.mobileBar = visible ? "visible" : "hidden";
      setState(prev =>
        prev.path === path && prev.visible === visible ? prev : { path, visible },
      );
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) intersecting.add(entry.target);
        else intersecting.delete(entry.target);
      }
      compute();
    });
    for (const el of [hero, enquiry, footer]) {
      if (el) observer.observe(el);
    }

    const classObserver = new MutationObserver(compute);
    classObserver.observe(root, { attributes: true, attributeFilter: ["class"] });

    const onFocusIn = (e: FocusEvent) => {
      if (enquiry && e.target instanceof Node && enquiry.contains(e.target)) {
        enquiryFocused = true;
        compute();
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        enquiryFocused = Boolean(enquiry && document.activeElement && enquiry.contains(document.activeElement));
        compute();
      }, 0);
    };

    window.addEventListener("scroll", compute, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    compute();

    return () => {
      observer.disconnect();
      classObserver.disconnect();
      window.removeEventListener("scroll", compute);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      root.dataset.mobileBar = "hidden";
    };
  }, [path]);

  if (state.path !== path || !state.visible) return null;

  const phone = currentPg ? currentPg.phone : site.phone;
  const whatsapp = currentPg ? currentPg.whatsapp : site.whatsapp;
  const waMessage = currentPg ? visitMessage(currentPg.name) : site.message;

  return (
    <nav
      data-location="mobile_bar"
      data-theme={currentPg?.theme}
      aria-label={t("Quick actions")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-cream/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_24px_-16px_rgba(20,83,63,0.35)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={telLink(phone)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm active:scale-[0.97] focus-visible:outline-accent focus-visible:-outline-offset-2 motion-safe:transition-transform"
        >
          <Phone size={18} aria-hidden />
          <span>{t(home.call)}</span>
        </a>
        <a
          href={whatsappLink(waMessage, whatsapp)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-accent bg-white px-4 text-sm font-semibold text-accent active:scale-[0.97] focus-visible:outline-accent focus-visible:-outline-offset-2 motion-safe:transition-transform"
        >
          <MessageCircle size={18} aria-hidden />
          <span>{t(home.whatsapp)}</span>
        </a>
      </div>
    </nav>
  );
}
