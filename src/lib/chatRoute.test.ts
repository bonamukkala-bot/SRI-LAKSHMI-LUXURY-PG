import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/chat/route";
import { streamAnswer } from "./chatStream";
import { answerQuestion, conversation } from "./chatbot";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

function request(questions: string[], id = "test") {
  return new Request("http://localhost/api/chat/", {
    method: "POST", headers: { "content-type": "application/json", "x-vercel-forwarded-for": id },
    body: JSON.stringify({ questions }),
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
