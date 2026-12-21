import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/data/site";
import { Brush, MapPin, ShieldCheck, Utensils, Wifi, Zap } from "lucide-react";

const icons = { Brush, MapPin, ShieldCheck, Utensils, Wifi, Zap };

export function WhyChooseUs() {
  return (
    <section className="bg-accent-soft/55 py-16 md:py-24">
      <Container>
        <SectionHeading>{home.whyHeading}</SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.whyChooseUs.map(({ icon, title, description }, index) => {
            const Icon = icons[icon];
            return (
              <ScrollReveal key={title} delay={(index % 3) * 0.07}>
                <div className="h-full rounded-2xl bg-cream p-6 motion-safe:transition-transform motion-safe:hover:-translate-y-1">
                  <Icon aria-hidden className="mb-5 text-brand" />
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
