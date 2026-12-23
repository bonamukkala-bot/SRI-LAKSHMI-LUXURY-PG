import { translator } from "@/data/language";
import { chatLimits } from "./chatLimits";
import { chat } from "@/data/chatbot";
import type { Reply } from "./chatbot";

export type ModelAnswer = Pick<Reply, "text" | "handoff" | "chips" | "pending">;

// Memory only, scoped to the same conversation context.
const cache = new Map<string, { expires: number; reply: ModelAnswer }>();

export async function streamAnswer(
  questions: string[], local: Reply, previous: string | undefined,
  signal: AbortSignal, update: (text: string) => void,
): Promise<ModelAnswer> {
  const question = questions.at(-1)!;
  const history = questions.slice(-chatLimits.turns);
  const repeated = history.at(-2) === question;
  const body = JSON.stringify({ questions: history, hostel: local.audience, previous, language: local.language ?? "en" });
  const key = JSON.stringify([local.audience, local.language, question]);
  const cached = cache.get(key);
  if (local.unknown && cached && cached.expires > Date.now() && (repeated || cache.get(body) === cached)) {
    update(cached.reply.text);
    return cached.reply;
  }
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 6000);
  try {
    const reply = await readAnswer(body, question, translator(local.language ?? "en"), AbortSignal.any([signal, controller.signal, AbortSignal.timeout(15000)]), text => {
      clearTimeout(deadline);
      update(text);
    });
    if (!local.unknown) return reply;
    if (cache.size >= 40) cache.clear();
    const entry = { expires: Date.now() + 60000, reply };
    cache.set(key, entry);
    cache.set(body, entry);
    return reply;
  } finally {
    clearTimeout(deadline);
    controller.abort();
  }
}

async function readAnswer(
  body: string, question: string, t: (text: string) => string,
  signal: AbortSignal, update: (text: string) => void,
): Promise<ModelAnswer> {
  const response = await fetch("/api/chat/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body, signal,
  });
  if (!response.ok || !response.body) throw new Error("Unavailable");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let output = "";
  let buffer = "";
  let complete = false;
  while (!complete) {
    const { done, value } = await reader.read();
    if (done) throw new Error("Interrupted");
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop()!;
    for (const line of lines) {
      const event = JSON.parse(line);
      if (event.done) complete = true;
      else if (typeof event.text === "string") output += event.text;
      const match = output.trimStart().match(/^\[(OK|CHOOSE|OWNER)\]\s*/);
      if (match?.[1] === "CHOOSE") {
        update(t(chat.choose));
        return { text: t(chat.choose), chips: [chat.men, chat.women], pending: question, handoff: false };
      }
      if (!complete && !match && /^\[[A-Z]{0,6}$/.test(output.trimStart())) continue;
      const text = output.trimStart().slice(match?.[0].length ?? 0);
      if (text) update(text);
      if (complete && text.trim()) {
        const chips = [chat.find, chat.rent, chat.food, chat.location].map(t);
        return { text: text.trim(), handoff: match?.[1] === "OWNER" || /\b(refund|vacancy|car parking|advance amount|visiting hours|id proof)\b/i.test(question), chips };
      }
    }
  }
  throw new Error("Invalid reply");
}
