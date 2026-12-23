import SiteLayout from "@/views/SiteLayout";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { navigation, pages } from "@/data";
import { pageMetadata } from "@/lib/metadata";

const copy = pages.missing;
// Next.js automatically emits noindex for the exported not-found document.
export const metadata = pageMetadata(copy);

export default function NotFound() {
  return (
    <SiteLayout lang="en">
    <main id="main-content" tabIndex={-1} className="grid min-h-[65svh] place-items-center bg-linear-to-b from-accent-soft/60 to-cream">
      <Container className="py-16 text-center">
        <ScrollReveal>
          <p className="mb-5 font-bold tracking-[0.3em] text-brand">{copy.code}</p>
          <SectionHeading as="h1">{copy.name}</SectionHeading>
          <p className="mx-auto mt-5 max-w-md text-balance text-muted">{copy.intro}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {navigation.slice(0, 3).map(({ name, href }, index) => (
              <Link prefetch={false} key={href} href={href} data-theme={index === 1 ? "mens" : index === 2 ? "womens" : undefined}
                className="rounded-full bg-accent px-5 py-3 font-semibold text-accent-contrast">{name}</Link>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </main>
    </SiteLayout>
  );
}
