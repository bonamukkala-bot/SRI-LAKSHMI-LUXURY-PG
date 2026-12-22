"use client";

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
  const path = usePathname().replace(/\/$/, "") + "/";
  const pg = site.properties.find(property => property.href === path);
  const subtitle = placement === "chat" ? chatSubtitle ?? site.logoSubtitle : pg?.name ?? site.logoSubtitle;
  const compact = placement === "chat" || placement === "menu";
  const size = compact ? 40 : 48;

  return (
    <Link href="/" prefetch={false} onClick={onClick} aria-label={site.homeLabel}
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-lg ${placement === "chat" ? "text-[#ffdda2] focus-visible:outline-white" : "text-[#061528]"}`}>
      <Image src="/sl.svg" alt="" width={size} height={size} loading="eager" unoptimized />
      <span className={`${placement === "header" ? "hidden lg:block" : "block"} ${placement === "chat" && chatSubtitle ? "w-32" : compact ? "w-40" : "w-48"}`}>
        <span className={`block font-heading leading-none font-semibold tracking-tight ${compact ? "text-[23px]" : "text-[28px]"}`}>{site.shortName}</span>
        <span className={`mt-1.5 block font-body leading-none font-bold whitespace-nowrap ${placement === "chat" ? "text-xs" : compact ? "text-[8px] tracking-[.08em] uppercase" : "text-[9px] tracking-[.12em] uppercase"}`}>{subtitle}</span>
      </span>
    </Link>
  );
}
