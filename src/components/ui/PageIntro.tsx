import { translator, type LocaleProps } from "@/data/language";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./motion/Reveal";

export function PageIntro({ lang, name, intro }: LocaleProps & { name: string; intro?: string }) {
  const t = translator(lang);
  return (
    <div className="mx-auto max-w-4xl pb-10 pt-14 text-center md:pb-14 md:pt-20">
      <SectionHeading as="h1"><Reveal variant="words">{t(name)}</Reveal></SectionHeading>
      {intro && <Reveal delay={.14}><p className="mx-auto mt-5 max-w-xl text-balance text-muted sm:text-lg">{t(intro)}</p></Reveal>}
    </div>
  );
}
