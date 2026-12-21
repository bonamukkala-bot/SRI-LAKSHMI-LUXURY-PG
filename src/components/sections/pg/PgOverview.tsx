import type { Pg } from "@/lib/types";
import { labels, openingDate } from "@/data/pg";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PgOverview({ pg }: { pg: Pg }) {
  const facts = [
    { title: labels.opened, description: openingDate(pg.openingDate) },
    { title: labels.address, description: pg.fullAddress || pg.city },
    ...pg.rules.filter(rule => labels.factRules.includes(rule.title)),
  ];
  return (
    <section id="overview" className="py-14 md:py-20">
      <Container>
        <ScrollReveal className="grid gap-9 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-6 text-accent">{labels.overview}</h2>
            {pg.overview.map(text => <p key={text} className="mb-4 leading-relaxed text-muted lg:text-lg">{text}</p>)}
          </div>
          <aside className="rounded-3xl bg-accent-soft p-6 lg:p-8">
            <h3 className="mb-3 text-accent">{labels.facts}</h3>
            <dl className="divide-y divide-accent/15 text-sm">
              {facts.map(({ title, description }) => (
                <div key={title} className="grid gap-1 py-3 lg:grid-cols-[8rem_1fr]">
                  <dt className="font-semibold text-accent">{title}</dt><dd>{description}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </ScrollReveal>
      </Container>
    </section>
  );
}
