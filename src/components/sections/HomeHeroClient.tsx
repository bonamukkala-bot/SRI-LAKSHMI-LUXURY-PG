"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { ArrowUpRight, Brush, Utensils, Wifi } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localPath, type Language } from "@/data/language";
import { Reveal } from "@/components/ui/motion";
import s from "./HomeSections.module.css";

const HeroTravel = dynamic(() => import("./HeroTravel").then(module => module.HeroTravel), { ssr: false });
const icons = [Utensils, Brush, Wifi];

interface HeroChoice {
  theme: "mens" | "womens";
  href: string;
  label: string;
  photo: string;
}

export function HomeHeroClient({
  lang,
  location,
  smallPhoto,
  headingTop,
  headingBottom,
  subline,
  choices,
  trust,
}: {
  lang: Language;
  location: string;
  smallPhoto: string;
  headingTop: string;
  headingBottom: string;
  subline: string;
  choices: HeroChoice[];
  trust: string[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState<"mens" | "womens" | null>(null);
  const [heroEnter, setHeroEnter] = useState(false);

  const [travel, setTravel] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const desktop = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setTravel(desktop.matches);
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onIntroSplit = () => setHeroEnter(true);
    window.addEventListener("sl:intro-split", onIntroSplit);
    return () => window.removeEventListener("sl:intro-split", onIntroSplit);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-preview={preview ?? undefined}
      data-hero-intro={heroEnter ? "enter" : undefined}

      className={`${s.hero} relative isolate -mt-18 flex min-h-[max(42rem,calc(100svh-4rem))] items-center overflow-hidden pb-28 pt-28 text-center md:min-h-svh md:pb-36`}
    >
      <div aria-hidden className={`hero-mesh absolute -inset-[10%] -z-20 ${heroEnter ? s.heroScaleReveal : ""}`} />
      {travel && <HeroTravel target={sectionRef} />}
      <div data-facades aria-hidden className={`${s.facades} ${heroEnter ? s.heroScaleReveal : ""}`}>
        <picture>
          <source media="(max-width: 1023px)" srcSet={smallPhoto} type="image/avif" />
          <Image src={choices[0].photo} alt="" loading="eager" fetchPriority="high" fill />
        </picture>
        {choices.slice(1).map(choice => <span key={choice.theme} style={{ backgroundImage: "url(" + choice.photo + ")" }} />)}
      </div>
      <ChevronDown aria-hidden className={s.cue} />
      <div aria-hidden className={s.heroTint} />
      <div className={`mx-auto w-full max-w-6xl px-5 sm:px-12 ${heroEnter ? s.heroIntroEnter : ""}`}>
        <Reveal variant="fade" duration={0.4}>
          <p className="mb-6 flex items-center justify-center gap-3 font-bold uppercase tracking-wide text-brand md:text-xs md:tracking-[0.18em] before:h-px before:w-7 before:bg-brand/40 after:h-px after:w-7 after:bg-brand/40">
            {location}
          </p>
        </Reveal>
        <h1 className={`text-center text-brand [overflow-wrap:anywhere] ${heroEnter ? s.heroHeadlineEnter : ""}`}>
          <Reveal variant="words" step={0.055} duration={0.54}>
            {headingTop}
          </Reveal>
          <Reveal variant="words" delay={0.18} step={0.055} duration={0.54} className="block italic text-ink">
            {headingBottom}
          </Reveal>
        </h1>
        <Reveal variant="rise" delay={0.28} y={10}>
          <p className="mx-auto mt-5 max-w-lg text-balance text-muted sm:text-lg">{subline}</p>
        </Reveal>

        {/* Men | Women split choice — hovering/tapping expands active choice and tints page accent */}
        <Reveal variant="rise" delay={0.36} y={12}>
          <div
            className={s.splitGroup}
            data-preview={preview ?? undefined}
            onPointerLeave={() => setPreview(null)}
          >
            {choices.map(({ theme, href, label }) => (
              <Link
                prefetch={false}
                key={theme}
                data-theme={theme}
                data-split-item={theme}
                data-expanded={preview === theme ? "true" : undefined}
                href={localPath(href, lang)}
                onPointerEnter={e => {
                  if (e.pointerType === "mouse") setPreview(theme);
                }}
                onFocus={() => setPreview(theme)}
                onBlur={() => setPreview(null)}
                onTouchStart={() => setPreview(theme)}
                className={s.splitBtn}
              >
                <span>{label}</span>
                <ArrowUpRight size={18} aria-hidden className={s.splitArrow} />
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal variant="fade" delay={0.44}>
          <ul className="mt-8 flex justify-center gap-3 text-xs font-medium text-muted sm:gap-7 sm:text-sm">
            {trust.map((label, i) => {
              const Icon = icons[i];
              return (
                <li key={label} className="flex flex-col items-center gap-2 text-balance sm:flex-row">
                  <Icon className="text-brand" size={17} aria-hidden />
                  {label}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
