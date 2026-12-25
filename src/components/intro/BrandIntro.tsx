"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion/mini";
import { englishPath } from "@/data/language";
import { site } from "@/data/site";
import { REDUCED_MOTION_QUERY } from "@/lib/motion";
import { useLanguage } from "@/components/useLanguage";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { LotusMark } from "@/components/ui/LotusMark";
import s from "./BrandIntro.module.css";

const SESSION_KEY = "sri-lakshmi-intro-seen";
const FROM_CHAT_KEY = "sri-lakshmi-from-chatbot";

/**
 * Timing contract:
 * - Split begins at 0.9s when hero image & fonts are ready -> 1.5s fixed minimum total.
 * - If not ready at 0.9s, wait up to 2.4s max before splitting -> 3.0s hard total cap.
 * - Quick exit on Skip / Escape / click / tap finishes in ~0.24s.
 */
const SPLIT_DELAY_MIN_MS = 900;
const SPLIT_DELAY_MAX_MS = 2400;
const SPLIT_DURATION_MS = 600;
const QUICK_EXIT_MS = 240;

/**
 * Fallback guard when sessionStorage is unavailable/throws:
 * guarantees the intro plays at most once per browser load and never on route changes.
 */
let introEvaluated = false;

/**
 * Quick multilingual greeting cycle (~0.2s each), ending on the active toggle language.
 */
const GREETING_SEQUENCE = {
  // TODO: native speaker to review — "స్వాగతం"
  en: ["స్వాగతం", "स्वागत", "Welcome"],
  // TODO: native speaker to review — "స్వాగతం"
  te: ["Welcome", "स्वागत", "స్వాగతం"],
} as const;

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
    /* Storage may be disabled; module flag still prevents replays. */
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
  const { lang, t } = useLanguage();
  const [active, setActive] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(-1);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const splittingRef = useRef(false);
  const mountedAtRef = useRef(0);

  const greetings = GREETING_SEQUENCE[lang];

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
      const root = document.documentElement;
      root.dataset.slIntro = "split";
      window.dispatchEvent(new CustomEvent("sl:intro-split"));

      if (container) {
        const crest = container.querySelector<HTMLElement>("[data-intro-crest]");
        const leftPanel = container.querySelector<HTMLElement>("[data-intro-panel='left']");
        const rightPanel = container.querySelector<HTMLElement>("[data-intro-panel='right']");
        const seamLight = container.querySelector<HTMLElement>("[data-intro-seam]");
        const skipBtn = skipBtnRef.current;

        if (skipBtn) {
          animate(skipBtn, { opacity: 0 }, { duration: Math.min(0.16, durSec) });
        }
        if (crest) {
          animate(
            crest,
            { opacity: [1, 0], transform: ["scale(1)", "scale(0.95)"] },
            { duration: quick ? 0.08 : 0.12, delay: 0, ease: [0.4, 0, 0.2, 1] },
          );
        }
        if (seamLight) {
          animate(
            seamLight,
            { opacity: [0, 1, 0.85, 0], transform: ["scaleY(0.25)", "scaleY(1)", "scaleY(1)", "scaleY(1)"] },
            { duration: durSec, ease: [0.22, 1, 0.36, 1] },
          );
        }
        if (leftPanel) {
          animate(
            leftPanel,
            { transform: ["translateX(0%)", "translateX(-100%)"] },
            { duration: durSec, ease: [0.22, 1, 0.36, 1] },
          );
        }
        if (rightPanel) {
          animate(
            rightPanel,
            { transform: ["translateX(0%)", "translateX(100%)"] },
            { duration: durSec, ease: [0.22, 1, 0.36, 1] },
          );
        }
      }

      const endTimer = window.setTimeout(unmount, (quick ? QUICK_EXIT_MS : SPLIT_DURATION_MS) + 20);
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

  // Orchestrate the 1.5s–3.0s sequence with Framer Motion mini.
  useEffect(() => {
    if (!active) return;
    const container = scope.current;
    if (!container) return;

    let disposed = false;
    let assetsReady = false;
    let minElapsed = false;

    const strokes = container.querySelectorAll<SVGPathElement>("[data-lotus-stroke]");
    const dot = container.querySelector<SVGCircleElement>("[data-lotus-dot]");
    const glow = container.querySelector<HTMLElement>("[data-intro-glow]");
    const wordmark = container.querySelector<HTMLElement>("[data-intro-wordmark]");

    // 1. 0.0 -> 0.5s: Thin gold LotusMark draws on with blooming radial glow
    if (glow) {
      animate(
        glow,
        { opacity: [0, 0.92], transform: ["scale(0.5)", "scale(1.06)"] },
        { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
      );
    }
    strokes.forEach((path, i) => {
      path.style.strokeDasharray = "1";
      path.style.strokeDashoffset = "1";
      animate(
        path,
        { strokeDashoffset: [1, 0] },
        { duration: 0.44, delay: i * 0.025, ease: [0.22, 1, 0.36, 1] },
      );
    });
    if (dot) {
      animate(
        dot,
        { opacity: [0, 1], transform: ["scale(0.35)", "scale(1)"] },
        { duration: 0.22, delay: 0.26, ease: [0.22, 1, 0.36, 1] },
      );
    }

    // 2. 0.3 -> 1.0s: Masked wordmark rise + rapid greeting cycle (~0.2s each)
    if (wordmark) {
      animate(
        wordmark,
        { opacity: [0, 1], transform: ["translateY(108%)", "translateY(0%)"] },
        { duration: 0.42, delay: 0.3, ease: [0.2, 0.75, 0.25, 1] },
      );
    }

    const g0 = window.setTimeout(() => setGreetingIndex(0), 300);
    const g1 = window.setTimeout(() => setGreetingIndex(1), 500);
    const g2 = window.setTimeout(() => setGreetingIndex(2), 700);

    // 3. 0.9 -> 1.5s minimum (or wait for hero image & fonts, hard cap 3.0s total)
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

    timersRef.current = [g0, g1, g2, tMin, tMax];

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

  return (
    <div ref={scope} className={s.root} onClick={() => triggerSplit(true)}>
      {/* Decorative visual overlay — hidden from assistive tech, never traps focus */}
      <div aria-hidden="true" className={s.stage}>
        <div data-intro-panel="left" className={`${s.panel} ${s.panelLeft}`} />
        <div data-intro-panel="right" className={`${s.panel} ${s.panelRight}`} />
        <div data-intro-seam className={s.seamLight} />
        <div data-intro-crest className={s.crest}>
          <div className={s.lotusWrap}>
            <span data-intro-glow className={s.lotusGlow} />
            <LotusMark size={80} strokeWidth={1.75} draw className={s.lotus} />
          </div>
          <div className={s.wordMask}>
            <span data-intro-wordmark className={s.wordmark}>
              {site.shortName}
            </span>
          </div>
          <div className={s.greetingSlot}>
            {greetingIndex >= 0 && (
              <span key={greetingIndex} className={s.greeting}>
                {greetings[greetingIndex]}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Keyboard-reachable Skip control fades in at 0.2s, placed outside aria-hidden subtree */}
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
