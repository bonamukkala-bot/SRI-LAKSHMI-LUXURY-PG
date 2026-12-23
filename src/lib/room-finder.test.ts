import { expect, it } from "vitest";
import { chat } from "@/data/chatbot";
import { chatbotKnowledge } from "@/data/faqs";
import { answerQuestion, conversation } from "./chatbot";

it.each([
  [chat.men, 4, 8000], [chat.men, 3, 10000], [chat.men, 2, 12000],
  [chat.women, 4, 7000], [chat.women, 3, 8000], [chat.women, 2, 10000], [chat.women, 1, 17000],
] as const)("finds %s %i sharing", (hostel, n, price) => {
  const sharing = n + " sharing";
  const [pick, options, card] = conversation([chat.find, hostel, sharing]);
  expect(pick.chips).toEqual([chat.men, chat.women]);
  expect(options.chips).toContain(sharing);
  if (hostel === chat.men) expect(options.chips).not.toContain("1 sharing");
  expect(card.room).toMatchObject({ sharing, monthlyRent: price, securityDeposit: 3000 });
  expect(card.handoff).toBe(false);
});

it.each(["rent entha", "2 share price", "rnet", "kiraya kitna hai", "fees", "location", "opening date"])("clarifies %s", q => {
  expect(answerQuestion(q).chips).toEqual([chat.men, chat.women]);
});

it("resumes the original request and remembers a change of hostel", () => {
  const answers = conversation(["2 share price", chat.women, "and 3 sharing?", "boys 4 sh", "2 sharing"]);
  expect(answers.map(r => r.room?.monthlyRent)).toEqual([undefined, 10000, 8000, 8000, 12000]);
});

it.each([
  ["ladies hostel fees", "17,000"], ["womens 2 shring prce", "10,000"],
  ["mens depsoit", "3,000"], ["maintenence", "1,000"], ["bijli", "app"],
  ["pwr bkp", "backup"], ["boys opening date", "May 2021"],
  ["ladies hostel address", "Plot No. 208"], ["men location", "Near DLF"],
  ["students", "professionals"], ["wifi unda", "Wi-Fi"], ["bike parking", "bike"],
  ["washing machine", "dhobi"], ["notice period", "15 days"], ["ac", "AC and non-AC available"],
])("understands %s", (q, fact) => expect(answerQuestion(q).text.toLowerCase()).toContain(fact.toLowerCase()));

it("answers every part after clarification", () => {
  const reply = conversation(["rent, deposit, maintenance and electricity", chat.women])[1];
  for (const fact of ["17,000", "3,000", "1,000", "advance", "app"]) expect(reply.text).toContain(fact);
  expect(reply.handoff).toBe(false);
});

it.each(["car parking", "wifi speed", "AC price", "refund", "room availability", "pets", "unknown topic"])("hands off %s", q => {
  expect(conversation([chat.women, q])[1]).toMatchObject({
    handoff: true, text: "Please contact the owner for this.", question: q, audience: "women",
  });
});

it.each(chatbotKnowledge)("handles the knowledge entry $id", item => {
  const reply = answerQuestion(item.question, item.appliesTo === "women" ? "women" : "men");
  expect(Boolean(reply.handoff)).toBe(!item.confirmed);
  expect(reply.text).not.toContain("TODO");
});

it("covers mixed questions even without punctuation", () => {
  const reply = answerQuestion("ladies hostel rent deposit electricity wifi");
  for (const fact of ["17,000", "3,000", "app", "Wi-Fi"]) expect(reply.text).toContain(fact);
});

it("covers both hostels when explicitly requested", () => {
  const reply = answerQuestion("mens and womens rent");
  expect(reply.text).toContain("17,000");
  expect(reply.text).toContain("12,000");
});

it("keeps known details alongside a handoff", () => {
  const reply = answerQuestion("women 2 sharing and car parking");
  expect(reply.room?.monthlyRent).toBe(10000);
  expect(reply.handoff).toBe(true);
  expect(reply.text).toContain(chat.unsure);
});
