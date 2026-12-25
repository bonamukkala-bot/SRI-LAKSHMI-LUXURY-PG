import { describe, expect, it } from "vitest";
import { answerQuestion, conversation, detectPg, matchFaq } from "./chatbot";
import { chat } from "@/data/chatbot";
import { siteFaqs, chatbotKnowledge } from "@/data/faqs";

import { mensPg } from "@/data/mens-pg";
import { womensPg } from "@/data/womens-pg";
import { foodAnswer, foodItems } from "@/data/food";

it.each(["DLF distance", "how far is HITEC City?", "is it near Mindspace?", "distance to Financial District"].map((q, i) => [q, womensPg.commute![i], mensPg.commute![i]] as const))(
  "answers %s locally after hostel selection", (question, route, mensRoute) => {
    const [choose, women, men] = conversation([question, chat.women, chat.men]);
    expect(choose.pending).toBe(question);
    expect(women.route).toEqual(route);
    expect(women.text).toContain(route.distance.slice(1));
    expect(women.text).toContain(route.time.slice(1));
    expect(men.route).toEqual(mensRoute);
    expect(men.text).toContain("approximate");
    expect(men.route?.mapsUrl).toContain("origin=17.4477963,78.3599159&");
  },
);

it("answers chicken frequency without naming weekdays", () => {
  expect(answerQuestion("How often is chicken served?").text).toBe("Chicken is served twice a week.");
});

it("shares the menu with the FAQ and limits frequency to chicken", () => {
  expect(siteFaqs.find(f => f.id === "meals-included")?.answer).toBe(foodAnswer);
  expect(answerQuestion("What meals are included?").text).toBe(foodAnswer);
  expect(foodItems.filter(item => item.note?.includes("twice")).map(item => item.id)).toEqual(["chicken-curry"]);
  expect(foodItems.filter(item => item.diet === "non-veg").map(item => item.id))
    .toEqual(["egg-rice", "egg-curry", "chicken-curry", "dum-biryani"]);
});

it("keeps one menu entry per dish across meals", () => {
  expect(foodItems).toHaveLength(18);
  for (const key of ["id", "name"] as const) {
    expect(new Set(foodItems.map(item => item[key])).size).toBe(foodItems.length);
  }
  const meals = (name: string) => foodItems.find(item => item.name === name)?.meals;
  expect(meals("Chapati")).toEqual(["breakfast", "dinner"]);
  expect(meals("Rasam")).toEqual(["lunch", "dinner"]);
  expect(meals("Chicken Curry")).toEqual(["dinner", "special"]);
  expect(meals("Roti")).toEqual(["dinner"]);
});

it.each(["food", "menu", "khana", "bhojanam", "breakfast", "lunch", "dinner"])(
  "groups dishes by meal for %s", question => {
    expect(answerQuestion(question).text).toContain(foodAnswer);
    expect(foodAnswer).toContain("Chicken is served twice a week.");
    expect(foodAnswer).toContain("Lunch: Vegetable Curry, Vegetable Pachadi, Pappu (Dal), Rasam, Steamed Rice.");
    expect(foodAnswer).toContain("Dinner: Chapati, Roti, Rasam, Sambar Rice, Egg Rice, Egg Curry, Chicken Curry.");
    expect(foodAnswer).toContain("Special: Chicken Curry, Dum Biryani.");
    expect(foodAnswer).toContain("The vegetable curry changes through the week.");
  },
);

it.each(["CCTV?", "is it safe?", "women’s hostel safety", "security?"])("answers %s with the confirmed fact", q => {
  expect(answerQuestion(q).text).toBe("CCTV is available.");
});

it.each(["is water available?", "water supply", "men’s water"])("answers %s", q => {
  expect(answerQuestion(q).text).toBe("Water supply is available.");
});

it.each(["hot water", "geyser?", "hot-water amenities", "water heater", "guards?", "required documents", "visitor policy", "gate timings"])("routes %s directly to WhatsApp", q => {
  expect(conversation([q])[0]).toMatchObject({ handoff: true, text: chat.unsure, question: q });
});

it("keeps the public list ordered and separate from chatbot knowledge", () => {
  expect(siteFaqs.map(item => item.id)).toEqual([
    "meals-included", "wifi", "cctv", "water", "laundry",
  ]);
  expect(chatbotKnowledge.every(item => item.chatbotOnly)).toBe(true);
  expect(siteFaqs.filter(item => item.needsConfirmation).map(item => item.id)).toEqual([]);
});

it.each(siteFaqs)("answers the displayed question for $id", item => {
  const reply = answerQuestion(item.question);
  expect(reply.text).toBe(item.needsConfirmation ? chat.unsure : item.answer);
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
    ["women's opening date", "opened"], ["men's facilities", "amenities"],
    ["washing machine", "laundry"], ["visiting hours", "visitors"], ["rent", "rent"],
    ["book a visit", "visit"], ["security deposit", "deposit"],
  ])("%s", (input, id) => expect(matchFaq(input)?.id).toBe(id));

  it("asks for confirmation without quoting placeholder gate times", () => {
    expect(matchFaq("gate timings")?.id).toMatch(/-gate$/);
    expect(answerQuestion("gate timings")).toMatchObject({
      text: chat.unsure, handoff: true, chips: [chat.men, chat.women],
    });

  });

  it.each([
    ["men's hostel rent", "4 sharing ₹8,000"],
    ["women's 1 sharing price", "1 sharing ₹17,000"],
    ["deposit", "₹3,000"],
    ["notice period", "15 days"],
    ["electricity", "recharge it themselves"],
    ["maintenance", "₹1,000"],
    ["advance", "advance payment"],
    ["A/C available", "non-AC"],
    ["who can stay", "professionals and students"],
    ["laundry", "dhobi (laundry) service"],
    ["menu", "Uttapam"],
    ["women opening date", "December 2026"],
  ])("returns verified details for %s", (question, expected) => {
    expect(answerQuestion(question).text).toContain(expected);
  });

  it.each(["gate timings", "visitor policy", "documents required", "refund", "advance amount",
    "maintenance monthly", "is the maintenance charge monthly?", "AC extra", "how much extra is A/C?",
    "advance payment amount", "which days is chicken served?", "meal timings", "chicken days", "rent due date"])(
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

it.each([
  ["hello there", "Hi"], ["namaskaram", "Hi"], ["hii", "Hi"],
  ["men prices", "8,000"], ["girls rnet", "17,000"], ["ladies shring", "17,000"],
  ["mens kiraya kitna hai", "8,000"], ["ammayilu adde entha", "17,000"],
  ["deposit entha", "3,000"], ["jama rashi", "3,000"], ["depoist", "3,000"],
  ["notice kitna hai", "15 days"], ["khali cheyali", "15 days"],
  ["rules kya hai", "15 days"], ["girls amenities", "Wi-Fi"],
  ["fud", "Dosa"], ["khana kya hai", "Dosa"], ["bhojanam", "Dosa"],
  ["women location", "DLF"], ["ladies hostel ekkada", "DLF"],
  ["girls 10k", "10,000"], ["boys under 9k", "8,000"],
  ["wifi ela undi", "Wi-Fi"], ["washing machine", "laundry"],
  ["electricity bill", "recharge"], ["advance", "advance"],
  ["room finder", "Which hostel"], ["find my room", "Which hostel"],
  ["weather in Hyderabad", "hostels"], ["cricket score", "hostels"],
  ["write python", "hostels"], ["notice peroid", "15 days"],
])("answers locally: %s", (question, fragment) => {
  const reply = answerQuestion(question);
  expect(reply.unknown).toBeFalsy();
  expect(reply.text).toContain(fragment);
});

it("keeps picker and contextual follow-ups local", () => {
  const turns = conversation(["Find my room", "women", "2 sharing", "what about men?", "deposit?"]);
  expect(turns.every(turn => !turn.unknown)).toBe(true);
  expect(turns[2].room?.monthlyRent).toBe(10000);
  expect(turns[3].room?.monthlyRent).toBe(12000);
  expect(turns[4].text).toContain("3,000");
});

describe("hostel selection", () => {
  it.each(["tell me about rent", "room types", "sharing options", "1 sharing", "location", "address",
    "opening date", "photos", "rooms", "tell me about the hostel", "room photos", "room rent", "3 sharing"])(
    "waits for a selection before answering %s", question => {
      const [ask, reply] = conversation([question, chat.men]);
      expect(ask).toMatchObject({ pending: question, text: "Which hostel are you asking about?", chips: ["Men's Hostel", "Women's Hostel"] });
      expect(ask.audience).toBeUndefined();
      expect(reply.audience).toBe("men");
      expect(reply.text).not.toBe(chat.choose);
      expect(reply.text).not.toBe(chat.unsure);
      expect(reply.text).not.toContain("Women's");
    });
  it.each(["men", "boys", "gents", "mne", "ladke", "abbayilu", chat.men, "\u0c05\u0c2c\u0c4d\u0c2c\u0c3e\u0c2f\u0c3f\u0c32\u0c41"])("resumes rent for %s", choice => {
    const [, answer] = conversation(["tell me about rent", choice]);
    expect(answer.audience).toBe("men");
    expect(answer.text).toContain("12,000");
    expect(answer.text).not.toContain("17,000");
  });
  it.each(["women", "ladies", "girls", "womne", "ladkiyon", "ammayilu", chat.women, "\u0c05\u0c2e\u0c4d\u0c2e\u0c3e\u0c2f\u0c3f\u0c32\u0c41"])("resumes rent for %s", choice => {
    const [, answer] = conversation(["tell me about rent", choice]);
    expect(answer.audience).toBe("women");
    expect(answer.text).toContain("17,000");
    expect(answer.text).not.toContain("12,000");
  });
  it.each(["deposit?", "maintenance", "notice period", "amenities", "food?", "electricity", "who can join"])("answers shared %s directly", q => {
    const [answer] = conversation([q]);
    expect(answer.pending).toBeUndefined();
    expect(answer.handoff).toBeFalsy();
    expect(answer.text).not.toMatch(/Men's|Women's/);
    expect(answer.text).toBe(conversation(["women", q])[1].text);
  });
  it("remembers choices across shared topics, switches and replays the topic", () => {
    const turns = conversation(["rent", chat.men, "deposit?", "food?", "and 3 sharing?", "what about women's?", chat.switch, chat.men]);
    expect(turns[4].room?.monthlyRent).toBe(10000);
    expect(turns[5].room?.monthlyRent).toBe(8000);
    expect(turns[6].text).toBe(chat.choose);
    expect(turns[7].room?.monthlyRent).toBe(10000);
    expect(conversation(["photos", chat.men])[1].gallery).toBe("/mens-pg/#gallery");
    expect(conversation(["photos", chat.women])[1].gallery).toBe("/womens-pg/#gallery");
  });
});
