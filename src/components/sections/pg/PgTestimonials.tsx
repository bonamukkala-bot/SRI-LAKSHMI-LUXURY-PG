import type { Pg } from "@/lib/types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Testimonials } from "../Testimonials";

export function PgTestimonials({ pg }: { pg: Pg }) {
  if (!pg.testimonials.length) return null;
  return (
    <ScrollReveal>
      <Testimonials testimonials={pg.testimonials} />
    </ScrollReveal>
  );
}
