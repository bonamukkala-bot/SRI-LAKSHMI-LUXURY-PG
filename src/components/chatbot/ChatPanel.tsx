"use client";

import { useLanguage } from "../useLanguage";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Send, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { chat, initialChips } from "@/data/chatbot";
import { Logo } from "@/components/Logo";
import { trackEvent } from "@/lib/analytics";
import { chatLimits } from "@/lib/chatLimits";
import { streamAnswer, type ModelAnswer } from "@/lib/chatStream";
import { conversation, nextReply } from "@/lib/chatbot";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { BotReply, ReplyText } from "./BotReply";
import { containTab } from "@/lib/dialogFocus";

type Props = {
  answers: Record<number, ModelAnswer>;
  setAnswers: (answers: Record<number, ModelAnswer>) => void;
  questions: string[];
  save: (questions: string[]) => void;
  close: () => void;
};

export function ChatLayer({ open, restore, ...props }: Props & { open: boolean; restore: () => void }) {
  return <AnimatePresence onExitComplete={restore}>{open && <ChatPanel {...props} />}</AnimatePresence>;
}

function ChatPanel({ questions, save, close, answers, setAnswers }: Props) {
  const { lang, t } = useLanguage();
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [shown, setShown] = useState(Infinity);
  const [draft, setDraft] = useState("");
  const request = useRef<AbortController | null>(null);
  const [partial, setPartial] = useState<string | null>(null);
  const [localReplies, setLocalReplies] = useState(() => conversation(questions, lang));
  const replies = useMemo(() => localReplies.map((reply, i) =>
    answers[i] ? { ...reply, ...answers[i], question: reply.question ?? questions[i] } : reply
  ), [questions, answers, localReplies]);

  const latest = replies.at(-1);
  const words = useMemo(() => (latest?.text ?? t(chat.greeting)).match(/\S+\s*/g) ?? [], [latest, t]);
  const typing = partial !== null || (!reduced && shown < words.length);
  const theme = latest?.audience;

  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    pauseScroll();
    return () => {
      request.current?.abort();
      panel.close();
      resumeScroll();
    };
  }, []);

  useEffect(() => {
    if (!typing || reduced || partial !== null) return;
    const timer = window.setInterval(() => setShown(n => n + 1), 16);
    return () => clearInterval(timer);
  }, [typing, partial, reduced, questions]);

  useLayoutEffect(() => {
    const list = log.current!;
    list.scrollTop = list.scrollHeight;
  }, [typing, shown, questions, partial]);

  function send(value: string, chip = false) {
    const question = value.trim();
    if (!question || typing) return;
    const local = nextReply(question, latest, lang);
    const audience = local.audience;
    const context: Record<string, string> = audience ? { pg: audience === "men" ? "mens" : "womens" } : {};
    if (chip) trackEvent("chatbot_chip_click", { ...context, label: question });
    trackEvent("chatbot_question", { ...context, source: chip ? "chip" : "input" });
    const next = [...questions, question];
    setLocalReplies([...localReplies, local]);
    save(next);
    if (local.unknown && process.env.NODE_ENV === "development") {
      const controller = new AbortController();
      request.current = controller;
      setPartial("");
      streamAnswer([...questions, local.question || question], local, latest?.audience === audience ? latest?.text : undefined, controller.signal, setPartial)
        .then(answer => {
          if (!controller.signal.aborted) setAnswers({ ...answers, [questions.length]: answer });
        })
        .catch(() => {
          // The local reply already contains the owner handoff.
          if (!controller.signal.aborted) setShown(Infinity);
        })
        .finally(() => {
          if (!controller.signal.aborted) setPartial(null);
        });
    }
    setDraft("");
    setShown(local.unknown ? Infinity : 1);
    if (chip) log.current?.focus({ preventScroll: true });
    else input.current?.focus();
  }

  const hidden = reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 };
  return (
    <motion.dialog data-location="chatbot" data-clarity-mask="true" ref={dialog} aria-labelledby="chat-title"
      initial={hidden} animate={{ opacity: 1, y: 0, scale: 1 }} exit={hidden}
      transition={{ duration: reduced ? 0 : 0.2 }}
      data-theme={theme && theme + "s"}
      className={"fixed font-body inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-cream text-base leading-relaxed text-ink shadow-2xl backdrop:bg-black/30 md:inset-auto md:right-6 md:bottom-[172px] md:h-[min(640px,calc(100dvh-196px))] md:w-[424px] md:rounded-3xl"}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={containTab}>
      <div className="flex h-full flex-col">
        <div className="flex items-center bg-[#061528] px-2 py-3 pt-[max(.75rem,env(safe-area-inset-top))] text-white">
          <h2 id="chat-title" className="sr-only">{latest?.hostel ?? t(chat.launch)}</h2>
          <div className="mr-auto flex"><Logo placement="chat" chatSubtitle={theme === "men" ? chat.men : theme === "women" ? chat.women : undefined} onClick={close} /></div>
          {theme && <button type="button" disabled={typing} onClick={() => send(t(chat.switch), true)}
            className="px-1 text-sm font-semibold underline underline-offset-4 hover:bg-white/10">{t(chat.switch)}</button>}
          <button type="button" aria-label={t(chat.restart)} className="grid size-11 place-items-center rounded-full hover:bg-white/10"
            onClick={() => { request.current?.abort(); setAnswers({}); setLocalReplies([]); setPartial(null); save([]); setDraft(""); setShown(Infinity); }}>
            <RotateCcw aria-hidden size={19} />
          </button>
          <button type="button" aria-label={t(chat.close)} className="grid size-11 place-items-center rounded-full hover:bg-white/10" onClick={close}>
            <X aria-hidden />
          </button>
        </div>
        <div ref={log} role="log" aria-busy={typing} aria-live="polite" aria-label={t(chat.launch)} tabIndex={0}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 wrap-anywhere focus-visible:-outline-offset-4">
          <p className="mr-4 rounded-2xl rounded-bl-sm bg-accent-soft p-4">{t(chat.greeting)}</p>
          {questions.map((question, i) => (
            <div key={i} className="space-y-3">
              <p data-theme={replies[i].audience && replies[i].audience + "s"} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-5 py-4 font-medium text-white shadow-sm">{question}</p>
              {(!typing || i < questions.length - 1) && <BotReply reply={replies[i]} />}
            </div>
          ))}
          {typing ? (
            <button type="button" aria-label={t(chat.reveal)} onClick={() => {
              setShown(Infinity);
              input.current?.focus({ preventScroll: true });
            }} className="mr-2 block min-h-11 rounded-3xl rounded-bl-md border border-border bg-white p-5 text-left shadow-sm">
              <ReplyText text={partial !== null ? partial || t(chat.typing) : words.slice(0, shown).join("")} />
              <span aria-hidden className="ml-1 inline-block size-2 rounded-full bg-accent motion-safe:animate-pulse" />
            </button>
          ) : null}
        </div>
        <div key={questions.length} className="flex shrink-0 gap-2 overflow-x-auto border-t border-border px-3 py-2">
          {(latest?.pending ? (typing ? [] : latest.chips) : [...new Set([...(typing ? [] : latest?.chips ?? []), ...initialChips.map(t)])]).map(label => (
            <button key={label} type="button" disabled={typing} onClick={() => send(label, true)}
              className="min-h-11 shrink-0 rounded-full border border-accent/35 bg-white px-3 font-semibold text-accent hover:bg-accent-soft disabled:text-muted">
              {label}
            </button>
          ))}
        </div>
        <form className="flex shrink-0 items-center gap-2 border-t border-border bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]"
          onSubmit={event => { event.preventDefault(); send(draft); }}>
          <input ref={input} value={draft} onChange={event => setDraft(event.target.value)}
            aria-label={t(chat.input)} placeholder={t(chat.input)} maxLength={chatLimits.length}
            className="min-w-0 flex-1 rounded-full border border-muted bg-white px-4 py-3 text-base placeholder:text-muted" />
          <button type="submit" disabled={typing || !draft.trim()} aria-label={t(chat.send)}
            className="grid size-12 place-items-center rounded-full bg-accent text-white disabled:bg-muted hover:brightness-110">
            <Send size={19} aria-hidden />
          </button>
        </form>
      </div>
    </motion.dialog>
  );
}
