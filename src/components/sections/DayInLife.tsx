import { translator, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";

export function DayInLife({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading>{t(home.dayHeading)}</SectionHeading>
        <ol className="relative mt-12 flex flex-col lg:flex-row">
          {site.dayInLife.map(({ time, label }, i) => (
            <li key={time} className="relative flex items-baseline gap-4 pb-7 pl-7 last:pb-0 lg:block lg:flex-1 lg:px-1 lg:pb-0 lg:pt-8 lg:text-center">
              {i < site.dayInLife.length - 1 && (
                <span aria-hidden className="timeline-line absolute left-2 top-3 h-full w-px origin-top bg-brand/60 lg:left-1/2 lg:h-px lg:w-full lg:origin-left" />
              )}
              <span aria-hidden className="absolute left-2 top-3 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-accent-soft lg:left-1/2" />
              <span className="min-w-17 text-sm font-bold tabular-nums text-brand">{t(time)}</span>
              <span className="block text-balance font-heading text-lg leading-snug lg:mt-2">{label}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
