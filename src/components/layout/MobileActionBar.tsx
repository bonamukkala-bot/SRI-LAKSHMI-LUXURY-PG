"use client";

import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { directionsLink, telLink, whatsappLink } from "@/lib/links";

export function MobileActionBar() {
  const path = usePathname().replace(/\/$/, "");
  const current = site.properties.find(pg => pg.href === path + "/");
  return (
    <nav data-location="mobile_bar" aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 bg-brand pb-[env(safe-area-inset-bottom)] text-accent-contrast shadow-lg md:hidden">
      <div className="grid h-16 grid-cols-3 divide-x divide-white/20">
        {[
          { label: "Call", href: telLink(), Icon: Phone },
          { label: "WhatsApp", href: whatsappLink(), Icon: MessageCircle },
          { label: "Directions", href: current ? directionsLink(current) : "#directions", Icon: MapPin },
        ].map(({ label, href, Icon }) => (
          <a key={label} href={href} className="flex flex-col items-center justify-center gap-1 text-xs font-semibold focus-visible:outline-white focus-visible:-outline-offset-4">
            <Icon size={20} aria-hidden />{label}
          </a>
        ))}
      </div>
    </nav>
  );
}
