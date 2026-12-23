import { translator, type LocaleProps } from "@/data/language";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { sections } from "@/data/pg";

export function PgSection({ lang, id, title, children }: LocaleProps & {
  id: keyof typeof sections;
  title?: string;
  children: ReactNode;
}) {
  const t = translator(lang);
  return (
    <section id={id} className="scroll-mt-14 border-t border-border py-14 md:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="mb-8 text-accent">{t(title ?? sections[id])}</h2>
          {children}
        </ScrollReveal>
      </Container>
    </section>
  );
}
