import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function PageIntro({ name, intro }: { name: string; intro?: string }) {
  return (
    <ScrollReveal className="mx-auto max-w-4xl pb-10 pt-14 text-center md:pb-14 md:pt-20">
      <SectionHeading as="h1">{name}</SectionHeading>
      {intro && <p className="mx-auto mt-5 max-w-xl text-balance text-muted sm:text-lg">{intro}</p>}
    </ScrollReveal>
  );
}
