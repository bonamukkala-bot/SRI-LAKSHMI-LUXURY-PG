import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { LocationMap } from "@/components/sections/LocationMap";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { pages } from "@/data/pages";
import { Clock, MessageCircle, Phone } from "lucide-react";
import { pgs, home, visitMessage } from "@/data";
import { telLink, whatsappLink } from "@/lib/links";

const copy = pages.contact;
export const metadata = pageMetadata(copy);

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} data-location="contact_page">
      <JsonLd data={breadcrumb(pages.contact)} />
      <Container className="pb-20">
        <PageIntro {...copy} />
        <div className="grid gap-8">
          {pgs.map(pg => (
            <ScrollReveal key={pg.slug}>
              <article data-theme={pg.theme} className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_2fr]">
                <div className="rounded-3xl bg-accent-soft p-5">
                  <h2 className="text-3xl text-accent lg:text-4xl">{pg.name}</h2>
                  <div className="my-4 flex flex-col items-start border-y border-accent/20 py-2">
                    {[pg.phone, pg.secondaryPhone].map(phone => (
                      <a key={phone} href={telLink(phone)} className="flex min-h-11 items-center gap-3 font-semibold text-accent hover:underline">
                        <Phone aria-hidden size={17} />{phone}
                      </a>
                    ))}
                  </div>
                  <p className="flex items-center gap-2 text-sm">
                    <Clock aria-hidden className="shrink-0" size={17} />{copy.hours} · {copy.visitingHours[pg.theme]}
                  </p>
                  <div className="my-5 grid gap-3 text-sm font-semibold text-accent *:flex *:min-h-12 *:items-center *:justify-center *:gap-2 *:rounded-full">
                    <a href={whatsappLink(visitMessage(pg.name), pg.whatsapp)} className="bg-accent text-accent-contrast">
                      <MessageCircle aria-hidden size={17} />{home.whatsapp}
                    </a>
                  </div>
                  <p className="mb-4 text-sm">{copy.notices[pg.theme]}</p>
                </div>
                <LocationMap pg={pg} />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
      <EnquiryForm />
    </main>
  );
}
