import { chatLimits } from "./chatLimits";
import { chat } from "@/data/chatbot";
import type { Reply } from "./chatbot";

export type ModelAnswer = Pick<Reply, "text" | "handoff" | "chips">;

export async function streamAnswer(
  questions: string[], local: Reply, previous: string | undefined,
  signal: AbortSignal, update: (text: string) => void,
): Promise<ModelAnswer> {
  const response = await fetch("/api/chat/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questions: questions.slice(-chatLimits.turns), hostel: local.audience, previous }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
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
      if (!match) continue;
      const text = output.trimStart().slice(match[0].length);
      if (text) update(text);
      if (complete && text.trim()) {
        const chips = match[1] === "CHOOSE" ? [chat.men, chat.women] : [chat.find, chat.rent, chat.food, chat.location];
        return { text: text.trim(), handoff: match[1] === "OWNER" || /\b(refund|vacancy|car parking|advance amount|visiting hours|id proof)\b/i.test(questions.at(-1) ?? ""), chips };
      }
    }
  }
  throw new Error("Invalid reply");
}
