"use client";

import { useLanguage } from "./useLanguage";
import { localPath, englishPath } from "@/data/language";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

type LogoProps = {
  placement: "header" | "menu" | "footer" | "chat";
  chatSubtitle?: string;
  onClick?: () => void;
};

export function Logo({ placement, chatSubtitle, onClick }: LogoProps) {
  const { t, lang } = useLanguage();
  const path = englishPath(usePathname()).replace(/\/$/, "") + "/";
  const pg = site.properties.find(property => property.href === path);
  const subtitle = placement === "chat" ? chatSubtitle ?? site.logoSubtitle : site.logoSubtitle;
  const compact = placement === "chat" || placement === "menu";
  const size = compact ? 36 : 40;

  return (
    <Link data-logo={placement} href={localPath("/", lang)} prefetch={false} onClick={onClick} aria-label={t(site.homeLabel)}
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-lg ${placement === "chat" ? "text-[#ffdda2] focus-visible:outline-white" : "text-[#061528]"}`}>
      <Image src="/sl.svg" alt="" width={size} height={size} loading="eager" unoptimized />
      <span className={`block ${placement === "chat" && chatSubtitle ? "w-32" : compact ? "w-40" : "w-40"}`}>
        <span className={`block font-heading leading-none font-semibold tracking-tight ${compact ? "text-[23px]" : "text-[28px]"}`}>{site.shortName}</span>
        <span className={`mt-1.5 block font-body leading-none font-bold whitespace-nowrap ${placement === "chat" ? "text-xs" : compact ? "text-[8px] tracking-[.08em] uppercase" : "text-[9px] tracking-[.04em] uppercase"}`}>{t(subtitle)}</span>
      </span>
      {placement === "header" && pg && <span className="hidden xl:inline rounded-full bg-accent-soft px-1.5 py-1 text-[10px] font-semibold text-accent">{t(pg.chip)}</span>}
    </Link>
  );
}
