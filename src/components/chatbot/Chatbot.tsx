"use client";

import { useLanguage } from "../useLanguage";
import { englishPath } from "@/data/language";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ModelAnswer } from "@/lib/chatStream";
import { chat } from "@/data/chatbot";
import { trackEvent } from "@/lib/analytics";
import dynamic from "next/dynamic";
import { useMotionReduced } from "@/lib/motion";
import s from "./ChatbotLauncher.module.css";

const ChatLayer = dynamic(() => import("./ChatPanel").then(module => module.ChatLayer), { ssr: false });
const TEASER_KEY = "sri-lakshmi-chat-teaser-dismissed";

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
  const [showTeaser, setShowTeaser] = useState(false);
  const [pulse, setPulse] = useState(true);
  const launcher = useRef<HTMLButtonElement>(null);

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
          setShowTeaser(true);
        }, 8000);
    return () => {
      clearTimeout(stopPulse);
      if (showTimer) clearTimeout(showTimer);
    };
  }, [reduced]);

  function dismissTeaser() {
    setShowTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch { /* ignore */ }
  }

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

  return (
    <>
      {showTeaser && !open && (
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
            <X size={14} aria-hidden />
          </button>
        </div>
      )}
      <button
        type="button"
        ref={launcher}
        aria-label={t(chat.launch)}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-pulse={pulse && !open && !reduced ? "true" : undefined}
        className={`${s.launcher} fixed font-body right-1 bottom-[env(safe-area-inset-bottom)] max-md:size-12 max-md:justify-center max-md:p-0 z-30 flex items-center gap-2 rounded-full border-2 border-cream bg-brand p-4 font-semibold text-white shadow-lg hover:brightness-110 md:right-6 md:bottom-6 md:px-5`}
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
