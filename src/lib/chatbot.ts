import { siteFaqs, chatbotKnowledge, rentFor } from "@/data/faqs";
import { mensPg } from "@/data/mens-pg";
import { womensPg } from "@/data/womens-pg";
import { terms } from "@/data/shared";
import { chat } from "@/data/chatbot";
import type { Faq } from "./types";

const hostels = { men: mensPg, women: womensPg };
export type Audience = keyof typeof hostels;
const pool = [...siteFaqs, ...chatbotKnowledge];

export function normalize(text: string) {
  return text.toLowerCase().replace(/['’]/g, "").replace(/wi[- ]fi/g, "wifi").replace(/\ba\/c\b/g, "ac")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function detectPg(input: string): Audience | undefined {
  const text = normalize(input);
  const men = /\b(mens?|boys?|male|gents)\b/.test(text);
  const women = /\b(womens?|girls?|female|ladies)\b/.test(text);
  return men === women ? undefined : men ? "men" : "women";
}

const ignored = new Set("a an the is are in at how what which can i do you to of have does for my much will pg hostel mens men womens women boys girls kya hai".split(" "));

function score(faq: Faq, text: string, audience?: Audience) {
  if (audience && faq.appliesTo !== "both" && faq.appliesTo !== audience) return 0;
  const phrase = (term: string) => (" " + text + " ").includes(" " + normalize(term) + " ");
  const words = new Set(normalize(faq.question).split(" ").filter(word => !ignored.has(word)));
  let points = normalize(faq.question) === text ? 20 : 0;
  for (const term of faq.keywords) {
    if (phrase(term)) points += term.includes(" ") ? 9 : 5;
  }
  for (const word of words) if (phrase(word)) points += 2;
  if (phrase(faq.category)) points += 4;
  if (faq.id === "notice" && text === "rules") points += 5;
  if (faq.id === "rent" && /\b(rent|price|kiraya|adde)\b/.test(text)) points += 2;
  if (faq.id === "advance" && phrase("advance")) points += 3;
  if (phrase("advance") && /\b(amount|much|cost)\b/.test(text)) {
    return faq.id === "advance-amount" ? 30 : 0;
  }
  if (faq.id === "maintenance-cycle" && phrase("maintenance") && /\b(monthly|frequency|often|once|one time)\b/.test(text)) points += 15;
  if (faq.id === "ac-price" && phrase("ac") && /\b(price|cost|charges?|extra|rate|surcharge)\b/.test(text)) points += 18;
  if (faq.id === "safety" && text === "security") points += 5;
  if (faq.id === "chicken-days" && phrase("chicken") && /\b(when|days?|date)\b/.test(text)) points += 15;
  if (faq.id === "electricity" && phrase("electricity")) points += 5;
  if (faq.id === "cooling" && phrase("ac")) points += 3;
  if (points >= 4 && audience === faq.appliesTo) points += 3;
  return points;
}

export function matchFaq(input: string, audience = detectPg(input)) {
  const text = normalize(input);
  const ranked = pool.map(faq => ({ faq, score: score(faq, text, audience) }))
    .filter(item => item.score >= 4)
    .sort((a, b) => b.score - a.score || Number(b.faq.appliesTo === "both") - Number(a.faq.appliesTo === "both"));
  return ranked[0]?.faq;
}

export type Reply = {
  text: string;
  hostel?: string;
  chips: string[];
  property?: typeof mensPg;
  handoff?: boolean;
};

export function answerQuestion(input: string, context?: Audience): Reply {
  const text = normalize(input);
  const audience = detectPg(text) ?? context;
  const pick = [chat.men, chat.women];
  const follow = audience ? [chat.visit, chat.food, chat.rules, ...pick] : pick;
  const hostel = audience ? hostels[audience].name : undefined;
  const summary = /\b(location|address|directions|phone|contact)\b/.test(text)
    || /^(sri lakshmi )?(mens?|womens?|boys?|girls?|ladies|gents)( pg| hostel)?$/.test(text);
  if (summary) {
    if (!audience) return { text: chat.choose, chips: pick };
    const property = hostels[audience];
    return { text: property.name, property, chips: [chat.rent, chat.food, chat.rules, chat.visit, ...pick] };
  }
  const faq = matchFaq(input, audience);
  const chips = follow.filter(label => normalize(label) !== text);
  if (text === normalize(chat.rent)) {
    const rent = audience ? rentFor(hostels[audience]) : chatbotKnowledge.find(item => item.id === "rent")!.answer;
    return { text: rent + "\n" + terms.deposit, chips };
  }
  if (text === normalize(chat.rules)) return { text: terms.notice + "\n" + terms.electricity, chips };
  if (!faq) return { text: chat.unsure, handoff: true, chips, hostel };
  if ("needsConfirmation" in faq && faq.needsConfirmation) {
    return { text: faq.fallbackAnswer, handoff: true, chips, hostel };
  }
  if ("chatbotOnly" in faq && !faq.confirmed) {
    let topic = faq.question;
    if (faq.id.endsWith("-gate")) topic = chat.gate;
    if (!audience && faq.appliesTo !== "both" && !faq.id.endsWith("-gate")) topic = chat.choose;
    return { text: topic + "\n" + chat.confirm, handoff: true, chips, hostel };
  }
  if (!audience && faq.appliesTo !== "both") return { text: chat.choose, chips: pick };
  if (faq.id === "rent" && audience) return { text: rentFor(hostels[audience]), chips };
  return { text: faq.answer, chips };
}

export function conversation(questions: readonly string[]): Reply[] {
  let context: Audience | undefined;
  const replies: Reply[] = [];
  for (const question of questions) {
    context = detectPg(question) ?? context;
    replies.push(answerQuestion(question, context));
  }
  return replies;
}
