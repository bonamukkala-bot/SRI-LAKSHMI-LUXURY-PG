"use client";

import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "../useLanguage";
import { englishPath, localPath } from "@/data/language";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion/mini";
import { MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation } from "@/data/site";
import { telLink, whatsappLink } from "@/lib/links";
import { pauseScroll, resumeScroll } from "./SmoothScroll";
import { containTab } from "@/lib/dialogFocus";

function NavLinks({ close }: { close?: () => void }) {
  const { lang, t } = useLanguage();
  const path = englishPath(usePathname()).replace(/\/$/, "");
  return (
    <nav data-primary={close ? "drawer" : "bar"} aria-label={t("Primary")} className={close ? "flex flex-col py-6" : "hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-5"}>
      {navigation.map(({ name, href }, index) => {
        const active = path === href.slice(0, -1);
        return (
          <Link prefetch={false} key={href} href={localPath(href, lang)} onClick={close} aria-current={active ? "page" : undefined}
            style={close ? { animationDelay: `${index * 35}ms` } : undefined}
            className={`${close ? "rounded-xl px-4 py-3 font-heading text-2xl motion-safe:transition-transform motion-safe:hover:translate-x-1" : "border-b-2 py-2 text-sm font-semibold motion-safe:transition-colors"}
              ${active ? "border-brand text-brand " + (close ? "bg-accent-soft" : "") : "border-transparent text-muted hover:text-brand"}`}>
            {t(name)}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenu() {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [drawer, animate] = useAnimate<HTMLDivElement>();
  async function close() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await animate(drawer.current, { transform: "translateX(100%)" }, { duration: 0.2 });
    }
    dialog.current?.close();
    setOpen(false);
  }

  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    const element = dialog.current;
    function resize() {
      if (desktop.matches) {
        setOpen(false);
        element?.close();
      }
    }
    desktop.addEventListener("change", resize);
    return () => {
      desktop.removeEventListener("change", resize);
      if (element?.open) resumeScroll();
    };
  }, []);

  return (
    <>
      <button type="button" className="grid size-12 place-items-center rounded-full text-brand lg:hidden"
        aria-label={t("Open menu")} aria-expanded={open} aria-controls="mobile-menu"
        onClick={() => {
          dialog.current?.showModal();
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            animate(drawer.current, { transform: ["translateX(100%)", "translateX(0%)"] }, { duration: 0.25, ease: "easeOut" });
          }
          dialog.current?.querySelector("button")?.focus({ preventScroll: true });
          pauseScroll();
          setOpen(true);
        }}>
        <span className="menu-lines" aria-hidden><i /><i /><i /></span>
      </button>
      <dialog id="mobile-menu" ref={dialog} aria-label={t("Site menu")} onKeyDown={containTab}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent backdrop:bg-black/35"
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClose={resumeScroll}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div ref={drawer} tabIndex={-1}
          className="ml-auto flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-cream p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Logo placement="menu" onClick={close} />
            <button type="button" className="grid size-12 place-items-center rounded-full bg-accent-soft text-brand" aria-label={t("Close menu")} onClick={close}>
              <X aria-hidden />
            </button>
          </div>
          <LanguageToggle menu />
          <NavLinks close={close} />
          <div className="mt-auto flex gap-2 text-sm font-semibold *:flex *:min-h-12 *:flex-1 *:items-center *:justify-center *:gap-2 *:rounded-full">
            <a href={telLink()} onClick={close} className="bg-accent-soft text-brand"><Phone size={16} aria-hidden />{t("Call")}</a>
            <a href={whatsappLink()} onClick={close} className="bg-brand text-accent-contrast"><MessageCircle size={16} aria-hidden />WhatsApp</a>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function reset() {
      document.documentElement.style.removeProperty("--nav-offset");
    }
    reduced.addEventListener("change", reset);
    const update = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 12);
      if (last !== y) document.documentElement.style.setProperty("--nav-offset", y > 72 && y > last && !reduced.matches ? "0px" : "4.5rem");
      last = y;
    };
    const bar = document.querySelector<HTMLElement>('[data-primary="bar"]')!;
    function underline(target?: EventTarget | null) {
      const link = (target instanceof Element && target.closest("a")) || bar.querySelector("a[aria-current]");
      if (!link) { bar.style.removeProperty("--line"); return; }
      bar.style.setProperty("--line", "translateX(" + (link.getBoundingClientRect().left - bar.getBoundingClientRect().left) + "px) scaleX(" + link.clientWidth + ")");
    }
    const follow = (event: Event) => underline(event.target);
    const restore = () => underline();
    const size = new ResizeObserver(restore);
    size.observe(bar);
    const events = new AbortController();
    for (const type of ["pointerover", "focusin", "click"]) bar.addEventListener(type, follow, { signal: events.signal });
    for (const type of ["pointerleave", "focusout"]) bar.addEventListener(type, restore, { signal: events.signal });
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      events.abort();
      size.disconnect();
      reduced.removeEventListener("change", reset);
      window.removeEventListener("scroll", update);
      reset();
    };
  }, [pathname]);

  return (
    <header data-location="navbar" className={`sticky top-0 z-40 ${scrolled ? "bg-cream/95 shadow-sm backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-3 sm:px-8">
        <Logo placement="header" />
        <NavLinks />
        <LanguageToggle />
        <MobileMenu />
      </div>
    </header>
  );
}
