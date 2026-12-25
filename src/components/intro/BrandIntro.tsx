"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion/mini";
import { englishPath } from "@/data/language";
import { site } from "@/data/site";
import { EASE, REDUCED_MOTION_QUERY } from "@/lib/motion";
import { useLanguage } from "@/components/useLanguage";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { LotusMark } from "@/components/ui/LotusMark";
import s from "./BrandIntro.module.css";

const SESSION_KEY = "sri-lakshmi-intro-seen";
const FROM_CHAT_KEY = "sri-lakshmi-from-chatbot";

/**
 * "The lamp is lit" timing contract:
 * - Fixed minimum total duration: 2.5s (2.1s sequence + 0.4s horizontal door split).
 * - If hero image or fonts aren't ready at 2.1s, hold up to 3.6s max -> 4.0s total cap.
 * - Quick exit on Skip / Escape / click / tap: ~0.3s.
 */
const SPLIT_DELAY_MIN_MS = 2100;
const SPLIT_DELAY_MAX_MS = 3600;
const SPLIT_DURATION_MS = 400;
const QUICK_EXIT_MS = 300;

/** Tagline shown at the end of the greeting cycle. */
const TAGLINE = "Safe · Comfortable · Homely Stay";

/** 9 lightweight CSS-animated gold specks drifting upward around the lotus. */
const GOLD_SPECKS = [
  { left: "24%", top: "68%", size: 3, delay: "0.90s", dur: "1.35s", dx: "-8px" },
  { left: "34%", top: "76%", size: 2.5, delay: "0.98s", dur: "1.25s", dx: "6px" },
  { left: "42%", top: "62%", size: 3.5, delay: "1.05s", dur: "1.40s", dx: "-5px" },
  { left: "50%", top: "74%", size: 2.5, delay: "0.92s", dur: "1.30s", dx: "4px" },
  { left: "58%", top: "64%", size: 3, delay: "1.10s", dur: "1.25s", dx: "9px" },
  { left: "66%", top: "76%", size: 2.5, delay: "0.96s", dur: "1.42s", dx: "-6px" },
  { left: "76%", top: "66%", size: 3.5, delay: "1.02s", dur: "1.35s", dx: "7px" },
  { left: "30%", top: "46%", size: 2, delay: "1.14s", dur: "1.20s", dx: "-7px" },
  { left: "70%", top: "44%", size: 2, delay: "1.18s", dur: "1.22s", dx: "8px" },
] as const;

/** Quick greeting cycle (1.5s -> 2.1s), then settles on the tagline. */
// TODO: native speaker to review — "స్వాగతం"
const PHRASE_SEQUENCE = [
  { text: "Welcome", isTagline: false },
  { text: "స్వాగతం", isTagline: false },
  { text: "स्वागत", isTagline: false },
  { text: TAGLINE, isTagline: true },
] as const;

/** Fallback guard when sessionStorage is unavailable. */
let introEvaluated = false;

function readSessionFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeSessionFlag(key: string) {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    /* Storage may be disabled; module flag prevents replays. */
  }
}

function waitForHeroAndFonts(): Promise<void> {
  const fontsReady =
    typeof document.fonts?.ready?.then === "function"
      ? document.fonts.ready.then(() => undefined)
      : Promise.resolve();

  const heroImg = document.querySelector<HTMLImageElement>(
    '#hero img[fetchpriority="high"], #hero picture img',
  );
  const imgReady =
    !heroImg || (heroImg.complete && heroImg.naturalWidth > 0)
      ? Promise.resolve()
      : new Promise<void>(resolve => {
          const done = () => {
            heroImg.removeEventListener("load", done);
            heroImg.removeEventListener("error", done);
            resolve();
          };
          heroImg.addEventListener("load", done, { once: true });
          heroImg.addEventListener("error", done, { once: true });
        });

  return Promise.all([fontsReady, imgReady]).then(() => undefined);
}

export function BrandIntro() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [active, setActive] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(-1);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const splittingRef = useRef(false);
  const mountedAtRef = useRef(0);

  const letters = Array.from(site.shortName);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const unmount = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    delete document.documentElement.dataset.slIntro;
    window.dispatchEvent(new CustomEvent("sl:intro-done"));
    resumeScroll();
    const focusedSkip = document.activeElement === skipBtnRef.current;
    setActive(false);
    if (focusedSkip) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, []);

  const triggerSplit = useCallback(
    (quick: boolean) => {
      if (splittingRef.current || finishedRef.current) return;
      splittingRef.current = true;
      clearTimers();

      const container = scope.current;
      const durSec = (quick ? QUICK_EXIT_MS : SPLIT_DURATION_MS) / 1000;
      document.documentElement.dataset.slIntro = "split";
      window.dispatchEvent(new CustomEvent("sl:intro-split"));

      if (container) {
        const crest = container.querySelector<HTMLElement>("[data-intro-crest]");
        const specks = container.querySelector<HTMLElement>("[data-intro-specks]");
        const leftPanel = container.querySelector<HTMLElement>("[data-intro-panel='left']");
        const rightPanel = container.querySelector<HTMLElement>("[data-intro-panel='right']");
        const seamLight = container.querySelector<HTMLElement>("[data-intro-seam]");
        const skipBtn = skipBtnRef.current;

        if (skipBtn) {
          animate(skipBtn, { opacity: 0 }, { duration: Math.min(0.14, durSec) });
        }
        if (crest) {
          animate(
            crest,
            { opacity: [1, 0], transform: ["scale(1)", "scale(0.96)"] },
            { duration: quick ? 0.06 : 0.09, ease: [...EASE.balanced] },
          );
        }
        if (specks) {
          animate(specks, { opacity: 0 }, { duration: 0.08 });
        }
        if (seamLight) {
          animate(
            seamLight,
            { opacity: [0, 1, 0.9, 0], transform: ["scaleY(0.25)", "scaleY(1)", "scaleY(1)", "scaleY(1)"] },
            { duration: durSec, delay: quick ? 0 : 0.04, ease: [...EASE.soft] },
          );
        }
        if (leftPanel) {
          animate(
            leftPanel,
            { transform: ["translateX(0%)", "translateX(-100%)"] },
            { duration: durSec, delay: quick ? 0 : 0.04, ease: [...EASE.soft] },
          );
        }
        if (rightPanel) {
          animate(
            rightPanel,
            { transform: ["translateX(0%)", "translateX(100%)"] },
            { duration: durSec, delay: quick ? 0 : 0.04, ease: [...EASE.soft] },
          );
        }
      }

      const endTimer = window.setTimeout(unmount, (quick ? QUICK_EXIT_MS : SPLIT_DURATION_MS) + 60);
      timersRef.current.push(endTimer);
    },
    [animate, scope, unmount],
  );

  // Decide once on initial client mount whether to play the intro.
  useEffect(() => {
    const forceIntro = new URLSearchParams(window.location.search).get("intro") === "1";
    if (introEvaluated && !forceIntro) return;
    introEvaluated = true;

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (reduced) {
      if (!forceIntro) writeSessionFlag(SESSION_KEY);
      return;
    }

    if (!forceIntro) {
      const isHome = englishPath(pathname) === "/";
      if (!isHome) {
        writeSessionFlag(SESSION_KEY);
        return;
      }

      const alreadySeen = readSessionFlag(SESSION_KEY);
      const fromChat =
        readSessionFlag(FROM_CHAT_KEY) ||
        new URLSearchParams(window.location.search).get("from") === "chatbot";
      const hasHash = window.location.hash.length > 0;

      writeSessionFlag(SESSION_KEY);
      if (alreadySeen || fromChat || hasHash) return;
    }

    finishedRef.current = false;
    splittingRef.current = false;
    mountedAtRef.current = performance.now();
    document.documentElement.dataset.slIntro = "playing";
    pauseScroll();

    const raf = window.requestAnimationFrame(() => setActive(true));
    return () => window.cancelAnimationFrame(raf);
    // Intentionally evaluated only once on initial page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Orchestrate "The lamp is lit" (2.5s min -> 4.0s max) using shared motion tokens.
  useEffect(() => {
    if (!active) return;
    const container = scope.current;
    if (!container) return;

    let disposed = false;
    let assetsReady = false;
    let minElapsed = false;

    const stage = container.querySelector<HTMLElement>("[data-intro-stage]");
    const strokes = container.querySelectorAll<SVGPathElement>("[data-lotus-stroke]");
    const fillWash = container.querySelector<SVGGElement>("[data-lotus-fill]");
    const dot = container.querySelector<SVGCircleElement>("[data-lotus-dot]");
    const glow = container.querySelector<HTMLElement>("[data-intro-glow]");
    const letterNodes = container.querySelectorAll<HTMLElement>("[data-intro-letter]");
    const subtitle = container.querySelector<HTMLElement>("[data-intro-subtitle]");

    // 1. 0.0 -> 0.3s: Deep brand-green stage fades in with grain & vignette
    if (stage) {
      animate(stage, { opacity: [0, 1] }, { duration: 0.3, ease: [...EASE.balanced] });
    }

    // 2. 0.2 -> 1.0s: LotusMark draws petal by petal in thin gold, center petal first
    strokes.forEach(path => {
      const tier = Number(path.dataset.lotusTier ?? 0);
      path.style.strokeDasharray = "1";
      path.style.strokeDashoffset = "1";
      animate(
        path,
        { strokeDashoffset: [1, 0] },
        { duration: 0.34, delay: 0.2 + tier * 0.13, ease: [...EASE.soft] },
      );
    });
    if (dot) {
      animate(
        dot,
        { opacity: [0, 1], transform: ["scale(0.3)", "scale(1)"] },
        { duration: 0.22, delay: 0.62, ease: [...EASE.soft] },
      );
    }

    // 3. 0.9 -> 1.4s: Warm gold gradient wash fills petals + soft radial glow pulses once
    if (fillWash) {
      animate(
        fillWash,
        { opacity: [0, 0.9] },
        { duration: 0.5, delay: 0.9, ease: [...EASE.settle] },
      );
    }
    if (glow) {
      animate(
        glow,
        {
          opacity: [0, 0.88, 0.45],
          transform: ["scale(0.55)", "scale(1.18)", "scale(1)"],
        },
        { duration: 0.55, delay: 0.9, ease: [...EASE.settle] },
      );
    }

    // 4. 1.0 -> 1.8s: "Sri Lakshmi" rises letter by letter; subtitle fades in tightening slightly
    letterNodes.forEach((node, i) => {
      animate(
        node,
        { opacity: [0, 1], transform: ["translateY(112%)", "translateY(0%)"] },
        { duration: 0.42, delay: 1.0 + i * 0.036, ease: [...EASE.settle] },
      );
    });
    if (subtitle) {
      animate(
        subtitle,
        { opacity: [0, 1], transform: ["scaleX(1.12)", "scaleX(1)"] },
        { duration: 0.5, delay: 1.32, ease: [...EASE.settle] },
      );
    }

    // 5. 1.5 -> 2.1s: Greeting cycles quickly, then settles on tagline
    const p0 = window.setTimeout(() => setPhraseIndex(0), 1500);
    const p1 = window.setTimeout(() => setPhraseIndex(1), 1650);
    const p2 = window.setTimeout(() => setPhraseIndex(2), 1800);
    const p3 = window.setTimeout(() => setPhraseIndex(3), 1960);

    // 6. 2.1 -> 2.5s minimum (or wait up to 3.6s -> 4.0s total cap if fonts/hero image pending)
    const elapsed = performance.now() - mountedAtRef.current;
    const minWait = Math.max(0, SPLIT_DELAY_MIN_MS - elapsed);
    const maxWait = Math.max(minWait, SPLIT_DELAY_MAX_MS - elapsed);

    waitForHeroAndFonts().then(() => {
      if (disposed) return;
      assetsReady = true;
      if (minElapsed) triggerSplit(false);
    });

    const tMin = window.setTimeout(() => {
      minElapsed = true;
      if (assetsReady) triggerSplit(false);
    }, minWait);

    const tMax = window.setTimeout(() => {
      triggerSplit(false);
    }, maxWait);

    timersRef.current = [p0, p1, p2, p3, tMin, tMax];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") triggerSplit(true);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      disposed = true;
      window.removeEventListener("keydown", onKeyDown);
      clearTimers();
      if (!finishedRef.current) {
        delete document.documentElement.dataset.slIntro;
        resumeScroll();
      }
    };
  }, [active, animate, scope, triggerSplit]);

  if (!active) return null;

  const activePhrase = phraseIndex >= 0 ? PHRASE_SEQUENCE[phraseIndex] : null;

  return (
    <div ref={scope} className={s.root} onClick={() => triggerSplit(true)}>
      {/* Decorative overlay — hidden from assistive tech, never traps focus */}
      <div aria-hidden="true" data-intro-stage className={s.stage}>
        <div data-intro-panel="left" className={`${s.panel} ${s.panelLeft}`} />
        <div data-intro-panel="right" className={`${s.panel} ${s.panelRight}`} />
        <div data-intro-seam className={s.seamLight} />

        {/* 9 subtle upward-drifting gold specks (CSS transform + opacity only) */}
        <div data-intro-specks className={s.specks}>
          {GOLD_SPECKS.map((speck, i) => (
            <span
              key={i}
              className={s.speck}
              style={
                {
                  left: speck.left,
                  top: speck.top,
                  width: speck.size,
                  height: speck.size,
                  "--speck-delay": speck.delay,
                  "--speck-dur": speck.dur,
                  "--speck-dx": speck.dx,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div data-intro-crest className={s.crest}>
          <div className={s.lotusWrap}>
            <span data-intro-glow className={s.lotusGlow} />
            <LotusMark size={94} draw className={s.lotus} />
          </div>

          <div className={s.wordmark} aria-hidden="true">
            {letters.map((char, i) => (
              <span key={i} className={s.letterMask}>
                <span data-intro-letter className={s.letterInner}>
                  {char === " " ? "\u00A0" : char}
                </span>
              </span>
            ))}
          </div>

          <p data-intro-subtitle className={s.subtitle}>
            {t(site.logoSubtitle)}
          </p>

          <div className={s.greetingSlot}>
            {activePhrase && (
              <span
                key={phraseIndex}
                className={`${s.greeting} ${activePhrase.isTagline ? s.tagline : ""}`}
              >
                {activePhrase.isTagline ? t(activePhrase.text) : activePhrase.text}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Keyboard-reachable Skip control visible from 0.3s, placed outside aria-hidden subtree */}
      <button
        ref={skipBtnRef}
        type="button"
        className={s.skipBtn}
        onClick={event => {
          event.stopPropagation();
          triggerSplit(true);
        }}
      >
        {t("Skip")}
      </button>
    </div>
  );
}
