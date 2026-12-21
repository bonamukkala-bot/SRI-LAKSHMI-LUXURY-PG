import { describe, expect, it } from "vitest";
import { answerQuestion, conversation, detectPg, matchFaq } from "./chatbot";
import { chat } from "@/data/chatbot";
import { siteFaqs, chatbotKnowledge } from "@/data/faqs";

import { foodAnswer, foodItems } from "@/data/food";

it("keeps one card per dish across meal filters", () => {
  expect(foodItems).toHaveLength(15);
  for (const key of ["id", "name"] as const) {
    expect(new Set(foodItems.map(item => item[key])).size).toBe(foodItems.length);
  }
  const meals = (name: string) => foodItems.find(item => item.name === name)?.meals;
  expect(meals("Chapati")).toEqual(["breakfast", "dinner"]);
  expect(meals("Rasam")).toEqual(["lunch", "dinner"]);
  expect(meals("Roti")).toEqual(["dinner"]);
});

it.each(["food", "menu", "khana", "bhojanam", "breakfast", "lunch", "dinner"])(
  "groups dishes by meal for %s", question => {
    expect(answerQuestion(question).text).toContain(foodAnswer);
    expect(foodAnswer).toMatch(/Breakfast: Dosa.*Chapati.*\nLunch: Fry Curry.*Rasam.*\nDinner: Chapati.*Rasam.*Roti.*\nSpecial: Chicken Curry. Chicken is served twice a week./);
  },
);

it("keeps the public list ordered and separate from chatbot knowledge", () => {
  expect(siteFaqs.map(item => item.id)).toEqual([
    "meals-included", "visitors", "deposit", "wifi", "laundry", "documents", "notice", "safety",
  ]);
  expect(chatbotKnowledge.every(item => item.chatbotOnly)).toBe(true);
  expect(siteFaqs.filter(item => item.needsConfirmation).map(item => item.id)).toEqual(["visitors", "documents"]);
});

it.each(siteFaqs)("answers the displayed question for $id", item => {
  const reply = answerQuestion(item.question);
  expect(reply.text).toBe(item.needsConfirmation ? item.fallbackAnswer : item.answer);
  expect(Boolean(reply.handoff)).toBe(item.needsConfirmation);
});

describe("FAQ matching", () => {
  it("keeps the selected property for follow-up questions and switches on request", () => {
    const answers = conversation([chat.women, "location", chat.men, "gate timings"]);
    expect(answers[1].property?.theme).toBe("womens");
    expect(answers[3].hostel).toBe(answers[2].property?.name);
  });
  it.each([
    ["what is the rent?", "rent"], ["KIRAYA!", "rent"], ["adde", "rent"],
    ["food kya hai", "meals"], ["bhojanam", "meals"], ["khana", "meals"],
    ["women’s gate timings", "women-gate"], ["boys gate timings", "men-gate"],
    ["women's opening date", "opened"], ["men's hot water", "amenities"],
    ["washing machine", "laundry"], ["visiting hours", "visitors"], ["rent", "rent"],
    ["book a visit", "visit"], ["security deposit", "deposit"],
  ])("%s", (input, id) => expect(matchFaq(input)?.id).toBe(id));

  it("asks for confirmation without quoting placeholder gate times", () => {
    expect(matchFaq("gate timings")?.id).toMatch(/-gate$/);
    expect(answerQuestion("gate timings")).toMatchObject({
      text: expect.stringContaining(chat.confirm), handoff: true, chips: [chat.men, chat.women],
    });

  });

  it.each([
    ["men's hostel rent", "4 sharing ₹8,000"],
    ["women's 1 sharing price", "1 sharing ₹17,000"],
    ["deposit", "₹3,000"],
    ["notice period", "15 days"],
    ["electricity", "recharge their own meter"],
    ["maintenance", "₹1,000"],
    ["advance", "advance payment"],
    ["A/C available", "non-A/C"],
    ["who can stay", "professionals and students"],
    ["laundry", "dhobi (laundry) service"],
    ["menu", "Uttapam"],
    ["opening date", "1 December 2026"],
  ])("returns verified details for %s", (question, expected) => {
    expect(answerQuestion(question).text).toContain(expected);
  });

  it.each(["gate timings", "visitor policy", "documents required", "refund", "advance amount",
    "maintenance monthly", "is the maintenance charge monthly?", "AC extra", "how much extra is A/C?",
    "advance payment amount", "which days is chicken served?", "meal timings", "chicken days", "rent due date", "DLF distance"])(
    "hands off unconfirmed details for %s", question => {
      expect(answerQuestion(question).handoff).toBe(true);
    },
  );

  it("does not quote a single room for the men's hostel", () => {
    const reply = answerQuestion("men's single room rent");
    expect(reply.text).toContain("2 sharing ₹12,000");
    expect(reply.text).not.toContain("1 sharing");
  });

  it("rejects nonsense and substring matches", () => {
    expect(matchFaq("blorpf xyzzy")).toBeUndefined();
    expect(matchFaq("parental guidance")).toBeUndefined();
    expect(answerQuestion("xyzzy")).toMatchObject({ text: chat.unsure, handoff: true });
  });

  it("sources verified answers from FAQ data", () => {
    expect(answerQuestion("Wi-Fi?").text).toBe(siteFaqs.find(item => item.id === "wifi")?.answer);
  });

  it("prefers explicit hostel names over context", () => {
    expect(detectPg("women's hostel")).toBe("women");
    expect(answerQuestion(chat.women, "men").property?.theme).toBe("womens");
    expect(matchFaq("gate timings", "women")?.id).toBe("women-gate");
    expect(matchFaq("warden", "men")).toBeUndefined();
  });
});
