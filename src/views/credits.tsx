import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { creditsPage, foodItems } from "@/data/food";
import { foodImageCredits } from "@/data/food-image-credits";
import { translator, type LocaleProps } from "@/data/language";

export default function CreditsPage({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <main id="main-content" tabIndex={-1}>
      <Container className="pb-20">
        <PageIntro lang={lang} {...creditsPage} />
        <ul className="grid gap-5 md:grid-cols-2">
          {foodItems.map(item => {
            const credit = foodImageCredits[item.id];
            if (!credit) return null;
            const { title, author, source, license } = credit;
            return (
              <li key={item.id} className="flex flex-wrap items-start gap-4 rounded-2xl border border-border bg-white p-5">
                <Image src={item.images[0].src} alt={item.images[0].alt} width={96} height={72} loading="lazy"
                  className="h-18 rounded-xl object-cover" />
                <div className="flex-[1_1_13rem] text-sm leading-relaxed">
                  <a href={source} className="font-semibold text-brand underline underline-offset-2">{title}</a>
                  <p>{author} · <a className="underline" href={license.url}>{license.name}</a></p>
                  <p className="mt-2 text-xs text-muted">{t(creditsPage.changes)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </main>
  );
}
