"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Send, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { chat, initialChips } from "@/data/chatbot";
import { Logo } from "@/components/Logo";
import { trackEvent } from "@/lib/analytics";
import { chatLimits } from "@/lib/chatLimits";
import { streamAnswer, type ModelAnswer } from "@/lib/chatStream";
import { conversation, detectPg } from "@/lib/chatbot";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { BotReply } from "./BotReply";
import { containTab } from "@/lib/dialogFocus";
import { chatFont } from "./font";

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
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [shown, setShown] = useState(questions.length ? Infinity : 0);
  const [draft, setDraft] = useState("");
  const request = useRef<AbortController | null>(null);
  const [partial, setPartial] = useState<string | null>(null);
  const replies = useMemo(() => conversation(questions).map((reply, i) =>
    answers[i] ? { ...reply, ...answers[i], question: reply.question ?? questions[i] } : reply
  ), [questions, answers]);

  const latest = replies.at(-1);
  const words = useMemo(() => (partial ?? latest?.text ?? chat.greeting).match(/\S+\s*/g) ?? [], [partial, latest]);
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
    if (!typing || reduced || shown >= words.length) return;
    const timer = window.setTimeout(() => setShown(n => n + 1), shown ? 58 : 320);
    return () => clearTimeout(timer);
  }, [typing, shown, questions, words.length, reduced]);

  useLayoutEffect(() => {
    const list = log.current!;
    list.scrollTop = list.scrollHeight;
  }, [typing, shown, questions, partial]);

  function send(value: string, chip = false) {
    const question = value.trim();
    if (!question || typing) return;
    const audience = detectPg(question) ?? questions.map(detectPg).reverse().find(Boolean);
    const context: Record<string, string> = audience ? { pg: audience === "men" ? "mens" : "womens" } : {};
    if (chip) trackEvent("chatbot_chip_click", { ...context, label: question });
    trackEvent("chatbot_question", { ...context, source: chip ? "chip" : "input" });
    const next = [...questions, question];
    const local = conversation(next).at(-1)!;
    save(next);
    // Keep the guided picker deterministic, including the selection buttons.
    const picker = local.pending === chat.find || latest?.pending === chat.find || latest?.text === chat.share;
    if (!picker && !local.budget) {
      const controller = new AbortController();
      request.current = controller;
      setPartial("");
      streamAnswer(next, local, latest?.text, controller.signal, setPartial)
        .then(answer => {
          if (!controller.signal.aborted) setAnswers({ ...answers, [questions.length]: answer });
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setShown(0);
            if (!local.pending) setAnswers({ ...answers, [questions.length]: {
              text: local.text, handoff: true, chips: local.chips,
            } });
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setPartial(null);
        });
    }
    setDraft("");
    setShown(0);
    if (chip) log.current?.focus({ preventScroll: true });
    else input.current?.focus();
  }

  const hidden = reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 };
  return (
    <motion.dialog data-location="chatbot" data-clarity-mask="true" ref={dialog} aria-labelledby="chat-title" data-lenis-prevent
      initial={hidden} animate={{ opacity: 1, y: 0, scale: 1 }} exit={hidden}
      transition={{ duration: reduced ? 0 : 0.2 }}
      data-theme={theme && theme + "s"}
      className={chatFont.className + " fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-cream text-[15px] leading-relaxed text-ink shadow-2xl backdrop:bg-black/30 md:inset-auto md:right-6 md:bottom-6 md:h-[min(720px,90dvh)] md:w-[424px] md:rounded-3xl"}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={containTab}>
      <div className="flex h-full flex-col">
        <div className="flex items-center bg-[#061528] px-4 py-3 pt-[max(.75rem,env(safe-area-inset-top))] text-white">
          <h2 id="chat-title" className="sr-only">{latest?.hostel ?? chat.launch}</h2>
          <div className="mr-auto flex"><Logo placement="chat" onClick={close} /></div>
          <button type="button" aria-label={chat.restart} className="grid size-11 place-items-center rounded-full hover:bg-white/10"
            onClick={() => { request.current?.abort(); setAnswers({}); setPartial(null); save([]); setDraft(""); setShown(0); }}>
            <RotateCcw aria-hidden size={19} />
          </button>
          <button type="button" aria-label={chat.close} className="grid size-11 place-items-center rounded-full hover:bg-white/10" onClick={close}>
            <X aria-hidden />
          </button>
        </div>
        <div ref={log} role="log" aria-busy={typing} aria-live="polite" aria-label={chat.launch} tabIndex={0}
          className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 wrap-anywhere focus-visible:-outline-offset-4">
          {(!typing || questions.length > 0) && <p className="mr-4 rounded-2xl rounded-bl-sm bg-accent-soft p-4">{chat.greeting}</p>}
          {questions.map((question, i) => (
            <div key={i} className="space-y-3">
              <p data-theme={replies[i].audience && replies[i].audience + "s"} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-white">{question}</p>
              {(!typing || i < questions.length - 1) && <BotReply reply={replies[i]} />}
            </div>
          ))}
          {typing ? (
            <button type="button" aria-label={chat.reveal} onClick={() => {
              setShown(Infinity);
              input.current?.focus({ preventScroll: true });
            }} className="block min-h-11 rounded-3xl rounded-bl-md bg-white px-4 py-3 text-left whitespace-pre-line shadow-sm">
              <span aria-hidden>{words.length && (reduced || shown) ? words.slice(0, reduced ? undefined : shown).join("") : chat.typing}</span>
              <span aria-hidden className="ml-1 inline-block size-2 rounded-full bg-accent motion-safe:animate-pulse" />
            </button>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(replies.at(-1)?.chips ?? initialChips).map(label => (
                <button key={label} type="button" onClick={() => send(label, true)}
                  className="min-h-11 rounded-full border border-accent/35 bg-white px-4 font-semibold text-accent hover:bg-accent-soft">
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="px-4 py-2 text-center text-[15px] text-muted">{chat.service} <strong>{chat.privacy}</strong></p>
        <form className="flex items-center gap-2 border-t border-border bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]"
          onSubmit={event => { event.preventDefault(); send(draft); }}>
          <input ref={input} value={draft} onChange={event => setDraft(event.target.value)}
            aria-label={chat.input} placeholder={chat.input} maxLength={chatLimits.length}
            className="min-w-0 flex-1 rounded-full border border-muted bg-white px-4 py-3 text-base" />
          <button type="submit" disabled={typing || !draft.trim()} aria-label={chat.send}
            className="grid size-12 place-items-center rounded-full bg-accent text-white disabled:opacity-50">
            <Send size={19} aria-hidden />
          </button>
        </form>
      </div>
    </motion.dialog>
  );
}
