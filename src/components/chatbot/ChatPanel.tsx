"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Send, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { chat, initialChips } from "@/data/chatbot";
import { site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { conversation, detectPg } from "@/lib/chatbot";
import { pauseScroll, resumeScroll } from "@/components/layout/SmoothScroll";
import { BotReply } from "./BotReply";
import { containTab } from "@/lib/dialogFocus";

type Props = {
  questions: string[];
  save: (questions: string[]) => void;
  close: () => void;
};

export function ChatLayer({ open, restore, ...props }: Props & { open: boolean; restore: () => void }) {
  return <AnimatePresence onExitComplete={restore}>{open && <ChatPanel {...props} />}</AnimatePresence>;
}

function ChatPanel({ questions, save, close }: Props) {
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [typing, setTyping] = useState(true);
  const [draft, setDraft] = useState("");
  const replies = useMemo(() => conversation(questions), [questions]);

  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    pauseScroll();
    return () => {
      panel.close();
      resumeScroll();
    };
  }, []);

  useEffect(() => {
    if (!typing) return;
    const timer = window.setTimeout(() => setTyping(false), 400);
    return () => clearTimeout(timer);
  }, [typing, questions]);

  useLayoutEffect(() => {
    const list = log.current!;
    list.scrollTop = list.scrollHeight;
  }, [typing, questions]);

  function send(value: string, chip = false) {
    const question = value.trim();
    if (!question || typing) return;
    const audience = detectPg(question) ?? questions.map(detectPg).reverse().find(Boolean);
    const context: Record<string, string> = audience ? { pg: audience === "men" ? "mens" : "womens" } : {};
    if (chip) trackEvent("chatbot_chip_click", { ...context, label: question });
    trackEvent("chatbot_question", { ...context, source: chip ? "chip" : "input" });
    save([...questions, question]);
    setDraft("");
    setTyping(true);
    if (chip) log.current?.focus({ preventScroll: true });
    else input.current?.focus();
  }

  const hidden = reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 };
  return (
    <motion.dialog data-location="chatbot" data-clarity-mask="true" ref={dialog} aria-labelledby="chat-title" data-lenis-prevent
      initial={hidden} animate={{ opacity: 1, y: 0, scale: 1 }} exit={hidden}
      transition={{ duration: reduced ? 0 : 0.2 }}
      className="fixed inset-auto right-2 bottom-[max(.5rem,env(safe-area-inset-bottom))] m-0 h-[94dvh] max-h-[94dvh] w-[calc(100%-1rem)] max-w-none overflow-hidden rounded-3xl bg-cream text-ink shadow-2xl backdrop:bg-black/25 md:right-6 md:bottom-6 md:h-[min(640px,90dvh)] md:w-[380px]"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={containTab}>
      <div className="flex h-full flex-col">
        <div className="flex items-center bg-brand px-4 py-3 text-white">
          <h2 id="chat-title" className="mr-auto text-xl">{site.name}</h2>
          <button type="button" aria-label={chat.restart} className="grid size-11 place-items-center rounded-full hover:bg-white/10"
            onClick={() => { save([]); setDraft(""); setTyping(true); }}>
            <RotateCcw aria-hidden size={19} />
          </button>
          <button type="button" aria-label={chat.close} className="grid size-11 place-items-center rounded-full hover:bg-white/10" onClick={close}>
            <X aria-hidden />
          </button>
        </div>
        <div ref={log} role="log" aria-live="polite" aria-label={chat.launch} tabIndex={0}
          className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm wrap-anywhere focus-visible:-outline-offset-4">
          {(!typing || questions.length > 0) && <p className="mr-4 rounded-2xl rounded-bl-sm bg-accent-soft p-4">{chat.greeting}</p>}
          {questions.map((question, i) => (
            <div key={i} className="space-y-3">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-white">{question}</p>
              {(!typing || i < questions.length - 1) && <BotReply reply={replies[i]} question={question} />}
            </div>
          ))}
          {typing ? <p className="text-muted motion-safe:animate-pulse">{chat.typing}</p> : (
            <div className="flex flex-wrap gap-2">
              {(replies.at(-1)?.chips ?? initialChips).map(label => (
                <button key={label} type="button" onClick={() => send(label, true)}
                  className="min-h-11 rounded-full border border-brand/50 px-3 font-semibold text-brand hover:bg-accent-soft">
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <form className="flex items-center gap-2 border-t border-border p-3"
          onSubmit={event => { event.preventDefault(); send(draft); }}>
          <input ref={input} value={draft} onChange={event => setDraft(event.target.value)}
            aria-label={chat.input} placeholder={chat.input} maxLength={500}
            className="min-w-0 flex-1 rounded-full border border-muted bg-white px-4 py-3" />
          <button type="submit" disabled={typing || !draft.trim()} aria-label={chat.send}
            className="grid size-12 place-items-center rounded-full bg-brand text-white disabled:opacity-50">
            <Send size={19} aria-hidden />
          </button>
        </form>
      </div>
    </motion.dialog>
  );
}
