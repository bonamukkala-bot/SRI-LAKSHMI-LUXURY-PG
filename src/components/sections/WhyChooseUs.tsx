import { Brush, Cctv, Droplets, MapPin, Motorbike, Utensils, Wifi, Zap } from "lucide-react";
import { translator, type LocaleProps } from "@/data/language";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger } from "@/components/ui/motion";
import { home } from "@/data/home";
import { site } from "@/data/site";
import s from "./HomeSections.module.css";

const icons = { Brush, Cctv, Droplets, MapPin, Motorbike, Utensils, Wifi, Zap };

// Varied 4-column editorial bento spans with zero empty gaps:
// Row 1: [2, 1, 1], Row 2: [1, 1, 2], Row 3: [2, 2]
const BENTO_SPANS = [
  "lg:col-span-2",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function WhyChooseUs({ lang }: LocaleProps) {
  const t = translator(lang);
  return (
    <section className="bg-accent-soft/55 py-16 md:py-24">
      <Container>
        <SectionHeading>{t(home.whyHeading)}</SectionHeading>
        <Stagger step={0.06} className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {site.whyChooseUs.map(({ icon, title, description }, index) => {
            const Icon = icons[icon];
            return (
              <div key={title} className={BENTO_SPANS[index] ?? ""}>
                <div className={s.bentoCard}>
                  <span className={s.bentoIcon} aria-hidden="true">
                    <Icon size={21} strokeWidth={2} />
                  </span>
                  <h3 className="text-2xl">{t(title)}</h3>
                  <p className="mt-2 text-sm text-muted">{t(description)}</p>
                </div>
              </div>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
