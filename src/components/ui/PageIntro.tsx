import { translator, type LocaleProps } from "@/data/language";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function PageIntro({ lang, name, intro }: LocaleProps & { name: string; intro?: string }) {
  const t = translator(lang);
  return (
    <ScrollReveal className="mx-auto max-w-4xl pb-10 pt-14 text-center md:pb-14 md:pt-20">
      <SectionHeading as="h1">{t(name)}</SectionHeading>
      {intro && <p className="mx-auto mt-5 max-w-xl text-balance text-muted sm:text-lg">{t(intro)}</p>}
    </ScrollReveal>
  );
}
