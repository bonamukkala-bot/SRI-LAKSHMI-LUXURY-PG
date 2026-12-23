import { translator, type Language } from "@/data/language";
import { chat } from "@/data/chatbot";
import { requestGemini, readGemini } from "./gemini";
import { chatLimits } from "@/lib/chatLimits";

const windows = new Map<string, { until: number; count: number }>();

// Instance-local protection. Vercel sets x-vercel-forwarded-for at the edge.
function allowed(request: Request) {
  const now = Date.now();
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "local";
  const entry = windows.get(ip);
  if (entry && entry.until > now) return ++entry.count <= 8;
  for (const [key, slot] of windows) if (slot.until <= now) windows.delete(key);
  if (windows.size >= 2000) return false;
  windows.set(ip, { count: 1, until: now + 60000 });
  return true;
}

async function readInput(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return;
  let bytes = 0;
  let body = "";
  const decoder = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 12000) {
      await reader.cancel();
      return;
    }
    body += decoder.decode(value, { stream: true });
  }
  const { questions, previous, hostel, language } = JSON.parse(body + decoder.decode());
  if (!Array.isArray(questions) || !questions.length || questions.length > chatLimits.turns ||
    questions.some(q => typeof q !== "string" || !q.trim() || q.length > chatLimits.length)) return;
  const input = JSON.stringify({
    chosenHostel: hostel === "men" || hostel === "women" ? hostel : undefined,
    priorQuestions: questions.slice(0, -1),
    previousReply: typeof previous === "string" ? previous.slice(0, 600) : undefined,
    currentQuestion: questions.at(-1),
  }).replace(/[\w.+-]+@[\w.-]+\.[a-z]+/gi, "[email]").replace(/(?:\+?91[ -]?)?[6-9](?:[ -]?\d){9}\b/g, "[phone]");
  const lang: Language = language === "te" ? "te" : "en";
  return { input, hostel, lang };
}

export async function POST(req: Request) {
  const fail = (status: number) => new Response(null, { status });
  if (req.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  if (!allowed(req)) return fail(429);
  const parsed = await readInput(req).catch(() => undefined);
  if (!parsed) return fail(400);
  const { input, hostel, lang } = parsed;
  if (hostel !== "men" && hostel !== "women") {
    const choice = JSON.stringify({ text: "[CHOOSE] " + translator(lang)(chat.choose) });
    return new Response(choice + '\n{"done":true}\n', { headers: { "Content-Type": "application/x-ndjson" } });
  }
  const abort = new AbortController();
  const signal = AbortSignal.any([req.signal, abort.signal, AbortSignal.timeout(15000)]);
  const deadline = setTimeout(() => abort.abort(), 6000);
  const response = await requestGemini(input, hostel, signal, lang).catch(() => null);
  if (!response?.ok || !response.body) {
    clearTimeout(deadline);
    return fail(response?.status === 429 ? 429 : 503);
  }
  const source = readGemini(response.body);
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await source.next();
        if (done || value.trim()) clearTimeout(deadline);
        // A final record distinguishes completion from an interrupted connection.
        controller.enqueue(new TextEncoder().encode(JSON.stringify(done ? { done } : { text: value }) + "\n"));
        if (done) controller.close();
      } catch {
        clearTimeout(deadline);
        controller.close();
      }
    },
    cancel() { clearTimeout(deadline); abort.abort(); },
  });
  return new Response(stream, { headers: {
    "Content-Type": "application/x-ndjson; charset=utf-8",
    "Cache-Control": "no-store, no-transform",
    "X-Content-Type-Options": "nosniff",
  } });
}
