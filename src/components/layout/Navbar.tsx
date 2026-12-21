"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion/mini";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { navigation, site } from "@/data/site";
import { telLink, whatsappLink } from "@/lib/links";
import { pauseScroll, resumeScroll } from "./SmoothScroll";
import { containTab } from "@/lib/dialogFocus";

function NavLinks({ close }: { close?: () => void }) {
  const path = usePathname().replace(/\/$/, "");
  return (
    <nav aria-label="Primary" className={close ? "flex flex-col py-6" : "hidden items-center gap-5 md:flex lg:gap-8"}>
      {navigation.map(({ name, href }) => {
        const active = path === href.slice(0, -1);
        return (
          <Link prefetch={false} key={href} href={href} onClick={close} aria-current={active ? "page" : undefined}
            className={`${close ? "rounded-xl px-4 py-3 font-heading text-2xl" : "border-b-2 py-2 text-sm font-semibold"}
              ${active ? "border-brand text-brand " + (close ? "bg-accent-soft" : "") : "border-transparent text-muted hover:text-brand"}`}>
            {name}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenu() {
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
    const desktop = matchMedia("(min-width: 48rem)");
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
      <button type="button" className="grid size-12 place-items-center rounded-full text-brand md:hidden"
        aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
        onClick={() => {
          dialog.current?.showModal();
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            animate(drawer.current, { transform: ["translateX(100%)", "translateX(0%)"] }, { duration: 0.25, ease: "easeOut" });
          }
          dialog.current?.querySelector("button")?.focus({ preventScroll: true });
          pauseScroll();
          setOpen(true);
        }}>
        <Menu aria-hidden />
      </button>
      <dialog id="mobile-menu" ref={dialog} aria-label="Site menu" onKeyDown={containTab}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent backdrop:bg-black/35"
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClose={resumeScroll}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div ref={drawer} data-lenis-prevent tabIndex={-1}
          className="ml-auto flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-cream p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-heading text-xl text-brand">{site.name}</span>
            <button type="button" className="grid size-12 place-items-center rounded-full bg-accent-soft text-brand" aria-label="Close menu" onClick={close}>
              <X aria-hidden />
            </button>
          </div>
          <NavLinks close={close} />
          <div className="mt-auto flex gap-2 text-sm font-semibold *:flex *:min-h-12 *:flex-1 *:items-center *:justify-center *:gap-2 *:rounded-full">
            <a href={telLink()} onClick={close} className="bg-accent-soft text-brand"><Phone size={16} aria-hidden />Call</a>
            <a href={whatsappLink()} onClick={close} className="bg-brand text-accent-contrast"><MessageCircle size={16} aria-hidden />WhatsApp</a>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header data-location="navbar" className={`sticky top-0 z-40 ${scrolled ? "bg-cream/95 shadow-sm backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 sm:px-12">
        <Link prefetch={false} href="/" className="font-heading text-xl font-semibold tracking-tight text-brand lg:text-2xl">{site.name}</Link>
        <NavLinks />
        <MobileMenu />
      </div>
    </header>
  );
}
