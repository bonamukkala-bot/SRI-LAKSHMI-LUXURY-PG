"use client";

import { useLanguage } from "../useLanguage";
import { englishPath } from "@/data/language";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ModelAnswer } from "@/lib/chatStream";
import { chat } from "@/data/chatbot";
import { trackEvent } from "@/lib/analytics";
import dynamic from "next/dynamic";
import { useMotionReduced } from "@/lib/motion";
import s from "./ChatbotLauncher.module.css";

const ChatLayer = dynamic(() => import("./ChatPanel").then(module => module.ChatLayer), { ssr: false });
const TEASER_KEY = "sri-lakshmi-chat-teaser-dismissed";
const TEASER_DELAY_MS = 8000;
const TEASER_DURATION_MS = 8000;

function readHistory(key: string): string[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (Array.isArray(saved) && saved.every(q => typeof q === "string")) return saved;
  } catch { /* Storage may be disabled. */ }
  return [];
}

export function Chatbot() {
  const path = englishPath(usePathname());
  return <PageChat key={path} storageKey={"sri-lakshmi-chat-v2:" + path} />;
}

function PageChat({ storageKey }: { storageKey: string }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [questions, setQuestions] = useState<string[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, ModelAnswer>>({});
  const reduced = useMotionReduced();
  const greeted = useRef(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [modalLocked, setModalLocked] = useState(false);
  const [mapInView, setMapInView] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  const dismissTeaser = useCallback(() => {
    greeted.current = true;
    setShowTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch { /* ignore */ }
  }, []);

  // Watch html.scroll-locked so launcher & bubble hide while chatbot, lightbox, or mobile menu are open.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setModalLocked(root.classList.contains("scroll-locked"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Hide greeting bubble while any Google Map is visible so attribution is never covered.
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll('iframe[src*="google.com/maps"], .atlas-window, [data-location-map]'),
    );
    if (!targets.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setMapInView(visible.size > 0);
    }, { threshold: 0.05 });
    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Breathing pulse for first 10s, teaser bubble after ~8s (once per session).
  useEffect(() => {
    if (reduced) return;
    const stopPulse = window.setTimeout(() => setPulse(false), 10000);
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(TEASER_KEY) === "1";
    } catch { /* ignore */ }
    const showTimer = dismissed
      ? 0
      : window.setTimeout(() => {
          if (greeted.current) return;
          greeted.current = true;
          try { sessionStorage.setItem(TEASER_KEY, "1"); } catch { /* In-memory fallback. */ }
          setShowTeaser(true);
        }, TEASER_DELAY_MS);
    return () => {
      clearTimeout(stopPulse);
      if (showTimer) clearTimeout(showTimer);
    };
  }, [reduced]);

  // Auto-dismiss greeting bubble after ~8 seconds and remember dismissal for the session.
  useEffect(() => {
    if (!showTeaser) return;
    const hideTimer = window.setTimeout(dismissTeaser, TEASER_DURATION_MS);
    return () => clearTimeout(hideTimer);
  }, [showTeaser, dismissTeaser]);

  function save(next: string[]) {
    setQuestions(next);
    try {
      if (next.length) sessionStorage.setItem(storageKey, JSON.stringify(next));
      else sessionStorage.removeItem(storageKey);
    } catch { /* Retain the in-memory history. */ }
  }

  function openChat() {
    dismissTeaser();
    setPulse(false);
    if (questions === null) setQuestions(readHistory(storageKey));
    setOpen(true);
    trackEvent("chatbot_open");
  }

  const hidden = open || modalLocked;
  const desktopHidden = modalLocked && !open;

  return (
    <>
      {showTeaser && !reduced && !hidden && !mapInView && (
        <div className={s.teaser} role="status" aria-live="polite">
          <button type="button" className={s.teaserText} onClick={openChat}>
            {t(chat.greeting)}
          </button>
          <button
            type="button"
            className={s.teaserClose}
            aria-label={t(chat.close)}
            onClick={dismissTeaser}
          >
            <span className={s.teaserCloseDot} aria-hidden>
              <X size={14} />
            </span>
          </button>
        </div>
      )}
      <button
        type="button"
        ref={launcher}
        aria-label={t(chat.launch)}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-pulse={pulse && !hidden && !reduced ? "true" : undefined}
        data-hidden={hidden ? "true" : undefined}
        data-desktop-hidden={desktopHidden ? "true" : undefined}
        data-chat-open={open ? "true" : undefined}
        className={`${s.launcher} fixed z-30 flex items-center gap-2 rounded-full border-2 border-cream bg-brand font-body font-semibold text-white shadow-lg hover:brightness-110 max-md:size-12 max-md:justify-center max-md:p-0 md:p-4 md:px-5`}
        onClick={openChat}
      >
        <MessageCircle aria-hidden />
        <span className="hidden md:inline">{t(chat.launch)}</span>
      </button>
      {questions !== null && (
        <ChatLayer
          answers={answers}
          setAnswers={setAnswers}
          open={open}
          questions={questions}
          save={save}
          close={() => setOpen(false)}
          restore={() => launcher.current?.focus({ preventScroll: true })}
        />
      )}
    </>
  );
}
