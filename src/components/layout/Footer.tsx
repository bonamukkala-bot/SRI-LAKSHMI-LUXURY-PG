import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/data/site";
import { privacy } from "@/data/privacy";
import { directionsLink, telLink, whatsappLink } from "@/lib/links";

export function Footer() {
  return (
    <footer data-location="footer" className="mt-auto border-t border-border bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-12">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <p className="font-heading text-2xl font-semibold text-brand">{site.name}</p>
            <p className="mb-5 mt-2 text-muted">{site.tagline}</p>
            <div className="flex flex-col items-start text-brand *:py-2 hover:*:underline">
              <a href={telLink()}>{site.phone}</a>
              <a href={whatsappLink()}>WhatsApp</a>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
          </div>
          <section id="directions" tabIndex={-1} className="space-y-5">
            <h2 className="text-xl">Our locations</h2>
            {site.properties.map(({ name, theme, address, latitude, longitude }) => (
              <div key={theme} data-theme={theme}>
                <h3 className="font-body text-base font-semibold tracking-normal text-accent">{name}</h3>
                <address className="mt-1 not-italic text-muted">{address || site.addressPending}</address>
                <a className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-accent hover:underline" href={directionsLink({ latitude, longitude })} aria-label={`Get Directions to ${name}`}>
                  Get Directions <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            ))}
          </section>
          <nav aria-label="Quick links" className="flex flex-col items-start">
            <h2 className="mb-3 text-xl">Quick links</h2>
            {[...navigation, privacy].map(({ name, href }) => (
              <Link prefetch={false} key={href} href={href} className="py-2 text-sm text-muted hover:text-brand hover:underline">{name}</Link>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
