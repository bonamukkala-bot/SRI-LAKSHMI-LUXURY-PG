import { translator, type LocaleProps } from "@/data/language";
import type { HostelPg } from "@/data/shared";
import { labels, trustBadge, site, sections, visitMessage } from "@/data";
import { whatsappLink } from "@/lib/links";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PgOverview({ lang, pg }: LocaleProps & { pg: HostelPg }) {
  const t = translator(lang);
  const facts = [
    { title: labels.opened, description: trustBadge(pg) },
    { title: labels.address, description: pg.fullAddress || pg.city },
    { title: labels.audience, description: site.residents },
    { title: sections.rooms, description: pg.roomTypes.map(room => t(room.sharing)).reverse().join(", ") },
  ];
  return (
    <section id="overview" className="py-14 md:py-20">
      <Container>
        <ScrollReveal className="grid gap-9 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-6 text-accent">{lang === "te" ? t("About this hostel") : `${labels.overview} ${pg.displayName}`}</h2>
            {pg.overview.map(text => <p key={text} className="mb-4 leading-relaxed text-muted lg:text-lg">{t(text)}</p>)}
            <a className="font-semibold text-accent underline" href={whatsappLink(visitMessage(pg.name), pg.whatsapp)}>{t(labels.ask)}</a>
          </div>
          <aside className="rounded-3xl bg-accent-soft p-6 lg:p-8">
            <h3 className="mb-3 text-accent">{t(labels.facts)}</h3>
            <dl className="divide-y divide-accent/15 text-sm">
              {facts.map(({ title, description }) => (
                <div key={title} className="grid gap-1 py-3 lg:grid-cols-[8rem_1fr]">
                  <dt className="font-semibold text-accent">{t(title)}</dt><dd>{t(description)}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </ScrollReveal>
      </Container>
    </section>
  );
}
