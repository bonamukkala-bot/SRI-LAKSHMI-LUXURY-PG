import { KeyRound } from "lucide-react";
import SiteLayout from "@/views/SiteLayout";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton, Reveal } from "@/components/ui/motion";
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
          <Reveal variant="rise" y={12}>
            <p className="lost-key relative mx-auto mb-3 w-fit font-heading text-[clamp(4rem,14vw,7.5rem)] font-medium leading-none tracking-[-0.05em] text-brand">
              {copy.code}
              <KeyRound className="absolute -right-8 top-0" size={32} aria-hidden />
            </p>
            <SectionHeading as="h1"><Reveal variant="words">{copy.name}</Reveal></SectionHeading>
            <p className="mx-auto mt-5 max-w-md text-balance text-muted">{copy.intro}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {navigation.slice(0, 3).map(({ name, href }, index) => (
                <MagneticButton key={href} strength={6}>
                  <Link
                    prefetch={false}
                    href={href}
                    data-theme={index === 1 ? "mens" : index === 2 ? "womens" : undefined}
                    className="rounded-full bg-accent px-5 py-3 font-semibold text-accent-contrast shadow-sm hover:brightness-110"
                  >
                    {name}
                  </Link>
                </MagneticButton>
              ))}
            </div>
          </Reveal>
        </Container>
      </main>
    </SiteLayout>
  );
}
