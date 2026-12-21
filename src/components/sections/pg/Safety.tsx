import type { Rule } from "@/lib/types";
import { ShieldCheck } from "lucide-react";
import { labels } from "@/data/pg";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Safety({ points }: { points: Rule[] }) {
  return (
    <section id="safety" className="bg-accent-soft py-14">
      <Container>
        <ScrollReveal>
          <h2 className="text-accent">{labels.safety}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {points.map(point => (
              <div key={point.title}>
                <ShieldCheck aria-hidden className="text-accent" />
                <h3 className="my-3 text-2xl">{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
