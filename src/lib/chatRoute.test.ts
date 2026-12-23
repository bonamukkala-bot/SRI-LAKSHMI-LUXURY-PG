import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/chat/route";
import { streamAnswer } from "./chatStream";
import { answerQuestion, conversation } from "./chatbot";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

function request(questions: string[], id = "test") {
  return new Request("http://localhost/api/chat/", {
    method: "POST", headers: { "content-type": "application/json", "x-vercel-forwarded-for": id },
    body: JSON.stringify({ questions, hostel: "men" }),
  });
}

it("limits input and request frequency before calling Gemini", async () => {
  vi.stubEnv("GEMINI_API_KEY", "");
  expect((await POST(request(["x".repeat(501)]))).status).toBe(400);
  expect((await POST(request(Array(6).fill("hi")))).status).toBe(400);
  for (let i = 0; i < 8; i++) expect((await POST(request(["hi"], "burst"))).status).toBe(503);
  expect((await POST(request(["hi"], "burst"))).status).toBe(429);
});

it.each([429, 503])("does not forward provider errors (%i)", async status => {
  vi.stubEnv("GEMINI_API_KEY", "test-only");
  vi.stubGlobal("fetch", async () => new Response("private debug details", { status }));
  const result = await POST(request(["hi"]));
  expect(result.status).toBe(status);
  expect(await result.text()).toBe("");
});

it("streams only public text, preserves split tags and signals a handoff", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-only");
  const records = ["[OW", "NER] Hello", " there"].map((text,i) => "data: " + JSON.stringify({
    candidates: [{ content: { parts: [{ thought: true, text: "private" }, { text }] }, finishReason: i === 2 ? "STOP" : undefined }],
  }) + "\n\n").join("");
  vi.stubGlobal("fetch", async () => new Response(records));
  const result = await POST(request(["hi"]));
  vi.stubGlobal("fetch", async () => result);
  const chunks: string[] = [];
  const reply = await streamAnswer(["hi"], answerQuestion("hi"), undefined, new AbortController().signal, t => chunks.push(t));
  expect(chunks).toContain("Hello");
  expect(reply).toMatchObject({ handoff: true, text: "Hello there" });
});

it("rejects interrupted responses so the client can use local answers", async () => {
  vi.stubGlobal("fetch", async () => new Response(JSON.stringify({text:"[OK] partial"}) + "\n"));
  await expect(streamAnswer(["hi"], answerQuestion("hi"), undefined, new AbortController().signal, () => {})).rejects.toThrow();
});

it("uses listed rent to recommend a room and respects the budget", () => {
  expect(conversation(["budget 9k", "men"])[1].room?.monthlyRent).toBe(8000);
  expect(answerQuestion("ladies 10,000").room?.sharing).toBe("2 sharing");
  expect(answerQuestion("women 6000").room).toBeUndefined();
});

it("streams untagged text immediately and reuses an identical question briefly", async () => {
  const question = "How should I compare PGs before relocating?";
  const local = answerQuestion(question);
  expect(local.unknown).toBe(true);
  const fetcher = vi.fn(async () => new Response('{"text":"Compare"}\n{"text":" costs."}\n{"done":true}\n'));
  vi.stubGlobal("fetch", fetcher);
  const update = vi.fn();
  const ask = () => streamAnswer([question], local, undefined, new AbortController().signal, update);
  expect((await ask()).text).toBe("Compare costs.");
  expect(update).toHaveBeenNthCalledWith(1, "Compare");
  await ask();
  expect(fetcher).toHaveBeenCalledTimes(1);
});

it("times out when only the routing tag arrives", async () => {
  vi.useFakeTimers();
  try {
    vi.stubGlobal("fetch", async (_url: string, { signal }: RequestInit) => new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('{"text":"[OK] "}\n'));
        signal?.addEventListener("abort", () => controller.error(new Error("timeout")));
      },
    })));
    const reply = streamAnswer(["shuttle?"], answerQuestion("shuttle?"), undefined, new AbortController().signal, vi.fn());
    const check = expect(reply).rejects.toThrow("timeout");
    await vi.advanceTimersByTimeAsync(6000);
    await check;
  } finally {
    vi.useRealTimers();
  }
});

it.each(["men", "women"])("limits Gemini to the selected %s hostel and passes recent history", async hostel => {
  vi.stubEnv("GEMINI_API_KEY", "test-only");
  const upstream = vi.fn<(url: string, options: RequestInit) => Promise<Response>>().mockResolvedValue(new Response(null, { status: 429 }));
  vi.stubGlobal("fetch", upstream);
  const result = await POST(new Request("http://localhost/api/chat/", {
    method: "POST", headers: { "content-type": "application/json", "x-vercel-forwarded-for": hostel },
    body: JSON.stringify({ questions: ["rent", "Airport shuttle?"], hostel, previous: "Previous answer" }),
  }));
  expect(result.status).toBe(429);
  expect(upstream).toHaveBeenCalledOnce();
  const body = JSON.parse(String(upstream.mock.calls[0][1].body));
  const prompt = body.systemInstruction.parts[0].text;
  expect(prompt).toContain(hostel === "men" ? "Men's Hostel" : "Women's Hostel");
  expect(prompt).not.toContain(hostel === "men" ? "Women's Hostel" : "Men's Hostel");
  expect(JSON.parse(body.contents[0].parts[0].text)).toMatchObject({
    chosenHostel: hostel, priorQuestions: ["rent"], previousReply: "Previous answer", currentQuestion: "Airport shuttle?",
  });
});

it("requests a choice without sending an unscoped question to Gemini", async () => {
  const upstream = vi.fn();
  vi.stubGlobal("fetch", upstream);
  const response = await POST(new Request("http://localhost/api/chat/", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ questions: ["airport shuttle?"] }),
  }));
  expect(upstream).not.toHaveBeenCalled();
  vi.stubGlobal("fetch", async () => response);
  const reply = await streamAnswer(["airport shuttle?"], answerQuestion("airport shuttle?"), undefined, new AbortController().signal, vi.fn());
  expect(reply.pending).toBe("airport shuttle?");
  expect(reply.text).toBe("Which hostel are you asking about?");
});

it.each(["en", "te"] as const)("carries %s through the stream to Gemini", async language => {
  vi.stubEnv("GEMINI_API_KEY", "test-only");
  const content = language === "te" ? "సమాధానం" : "Answer";
  const records = "data: " + JSON.stringify({
    candidates: [{ content: { parts: [{ text: "[OK] " + content }] }, finishReason: "STOP" }],
  }) + "\n\n";
  let prompt = "";
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    if (url.startsWith("/api/chat")) return POST(new Request("http://localhost" + url, init));
    prompt = JSON.parse(String(init.body)).systemInstruction.parts[0].text;
    return new Response(records);
  });
  const result = await streamAnswer(["shuttle"], { language, text: "", chips: [], audience: "women" },
    undefined, new AbortController().signal, vi.fn());
  expect(prompt).toContain(language === "te" ? "Telugu script" : "Reply in English");
  expect(prompt).toContain("only from FACTS");
  expect(result.text).toBe(content);
});
