import { foodCopy } from "@/data/food";
import { localAnswer, matchingQuestion, replyLanguage } from "@/data/chatLanguage";
import { translator, type Language } from "@/data/language";
import { commuteAnswer, hasGallery } from "@/data/pg";
import { siteFaqs, chatbotKnowledge, rentFor, roomSummary, openedFor, amenitiesFor } from "@/data/faqs";
import { mensPg } from "@/data/mens-pg";
import { womensPg } from "@/data/womens-pg";
import { terms } from "@/data/shared";
import { chat, initialChips } from "@/data/chatbot";
import type { Commute, Faq, RoomType } from "./types";

const hostels = { men: mensPg, women: womensPg };
export type Audience = keyof typeof hostels;
const pool = [...siteFaqs, ...chatbotKnowledge];

const aliases: Record<string, string> = {
  menss: "men", menshostel: "men", womenshostel: "women", ladka: "men", ladkiya: "women",
  boyz: "men", byos: "men", gent: "men", gentz: "men", menspg: "men", menz: "men", mne: "men", menn: "men",
  ladke: "men", ladko: "men", ladkon: "men", abbayi: "men", abbaylu: "men", abbayilaku: "men",
  girlz: "women", grils: "women", girsl: "women", womn: "women", wmen: "women", womenspg: "women",
  ladki: "women", ladkiyan: "women", ladkiyon: "women", ammayi: "women", ammaylu: "women", ammayilaku: "women",
  prices: "price", pricing: "price", rents: "rent", hiya: "hi", hii: "hi", haii: "hi", namaskar: "namaste",
  gents: "men", ladys: "ladies", ladis: "ladies", ladiespg: "ladies", womans: "women", woman: "women",
  boys: "men", girls: "women", man: "men", abbayilu: "men", ammayilu: "women",
  prce: "price", pric: "price", prise: "price", rnet: "rent", rentt: "rent", rnt: "rent", rennt: "rent", rentu: "rent",
  shring: "sharing", sharin: "sharing", shairing: "sharing", sharng: "sharing", sh: "sharing",
  dep: "deposit", adv: "advance", elec: "electricity", eb: "electricity", bijli: "electricity",
  maint: "maintenance", net: "wifi", kiraaya: "kiraya", kirayam: "kiraya",
  pwr: "power", bkp: "backup", bijili: "electricity", ladiez: "ladies", ladieshostel: "ladies",
  wifii: "wifi", fud: "food", currnt: "electricity", ladie: "ladies", gurl: "women",
  two: "2", three: "3", four: "4", one: "1",
};
const vocabulary = "women womens ladies hostel rent price sharing deposit maintenance advance electricity amenities parking washing laundry notice location security food wifi rules facilities".split(" ");

function correct(word: string) {
  if (Object.hasOwn(aliases, word)) return aliases[word];
  if (word.length < 5 || vocabulary.includes(word)) return word;
  // One edit or adjacent transposition, restricted to supported topics.
  for (const term of vocabulary) {
    if (word[0] !== term[0] || Math.abs(term.length - word.length) > 1) continue;
    let i = 0;
    while (i < word.length && word[i] === term[i]) i++;
    if (term.length === word.length) {
      if (word.slice(i + 1) === term.slice(i + 1) ||
        (word[i] === term[i+1] && word[i+1] === term[i] && word.slice(i+2) === term.slice(i+2))) return term;
    } else if (word.slice(i + Number(word.length > term.length)) === term.slice(i + Number(term.length > word.length))) return term;
  }
  return word;
}

export function normalize(text: string) {
  return text.toLowerCase()
    .replace(/\u0c05\u0c2c\u0c4d\u0c2c\u0c3e\u0c2f\u0c3f[\u0c00-\u0c7f]*/g, " men ")
    .replace(/\u0c05\u0c2e\u0c4d\u0c2e\u0c3e\u0c2f\u0c3f[\u0c00-\u0c7f]*/g, " women ")
    .replace(/['’]/g, "").replace(/wi[- ]fi/g, "wifi").replace(/\ba\/c\b/g, "ac")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(" ").map(correct).join(" ");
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
  if (text === normalize(faq.category)) points += 4;
  if (faq.id === "notice" && text === "rules") points += 5;
  if (faq.id === "rent" && /\b(rent|price|kiraya|adde)\b/.test(text)) points += 2;
  if (faq.id === "advance" && phrase("advance")) points += 3;
  if (phrase("advance") && /\b(amount|much|cost)\b/.test(text)) {
    return faq.id === "advance-amount" ? 30 : 0;
  }
  if (faq.id === "maintenance-cycle" && phrase("maintenance") && /\b(monthly|frequency|often|once|1 time)\b/.test(text)) points += 15;
  if (faq.id === "ac-price" && phrase("ac") && /\b(price|cost|charges?|extra|rate|surcharge)\b/.test(text)) points += 18;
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
  language?: Language;
  text: string;
  chips: string[];
  property?: typeof mensPg;
  room?: RoomType;
  route?: Commute;
  gallery?: string;
  hostel?: string;
  handoff?: boolean;
  question?: string;
  pending?: string;
  budget?: boolean;
  unknown?: boolean;
  audience?: Audience;
};

const pick = [chat.men, chat.women];
const hostelOnly = /^(?:(?:and|what about|how about|for|switch to|the) )*(sri lakshmi )?(mens?|womens?|boys?|girls?|ladies|gents|male|female)( pg| hostel| ka| ke liye| wala| please)?$/;
const unsupported = /\b(cars?|scooter|four wheeler|4 wheeler|daily cleaning|cleaning frequency|how often|cleaned daily|how frequently|cleaning daily|pet|check in|check out|lock in|late fee|room service|food included|meals included in rent|rent includes|rent include|allow visitors|refund|discount|negotiable|vacan\w*|available now|availability|speed|provider|mbps|password|locker\w*|curfew|timings?|gate time|meal time|food time|visiting time|food cost|electricity rate|electricity price|which app|app name|timetable|how far|distance|per unit|per day|daily rent|couples?|smoking|alcohol|gym|pool|fridge|pets|visiting hours|maintenance frequency|gate|warden|rent due|advance amount|how much advance|ac (price|charges?|cost|extra|rate|rent)|extra for ac)\b/;
const hostelTopics = new Set(["rent", "sharing", "opened", "amenities"]);
const queryTopics = [
  ["deposit", /\bdeposit\b/], ["maintenance", /\bmaintenance\b/],
  ["advance", /\badvance\b/], ["electricity", /\b(electricity|current bill|recharge)\b/],
  ["cctv", /\b(cctv|safe|safety|security(?! deposit))\b/], ["water", /\bwater\b/],
  ["wifi", /\bwifi\b/], ["laundry", /\b(washing|laundry|dhobi)\b/],
  ["notice", /\bnotice\b/], ["parking", /\bbike parking\b/],
  ["backup", /\bpower backup\b/], ["cleaning", /\bcleaning\b/],
  ["meals", /\b(food|menu|khana|bhojanam)\b/], ["cooling", /\bac\b/],
  ["residents", /\b(students?|professionals?|working|who can stay)\b/],
] as const;

function parts(input: string) {
  const text = normalize(input);
  if (pool.some(f => normalize(f.question) === text)) return [text];
  return input.split(/[,;?&+\n]|\b(?:and|also|aur|inka|mariyu)\b/i).map(normalize).filter(Boolean);
}

export function answerQuestion(input: string, context?: Audience): Reply {
  const text = normalize(input);
  const audience = detectPg(text) ?? context;
  const pg = audience && hostels[audience];
  const base = { audience, hostel: pg?.name };
  // Check unconfirmed requests before matching general amenities or splitting questions.
  if (/\b(hot ?water|warm water|heated water|water heaters?|geysers?|geisers?|guards?|gate|curfew|visitors?|guest policy|visiting hours|documents?|id proof)\b/.test(text)) {
    return { ...base, text: chat.unsure, chips: pick, handoff: true, question: input };
  }
  const choose = { ...base, text: chat.choose, chips: pick, pending: input };
  const route = (pg ? pg.commute : Object.values(hostels).flatMap(item => item.commute ?? []))?.find(({ aliases }) =>
    aliases.some(alias => (" " + text + " ").includes(" " + alias + " ")));
  if (route && /\b(far|distance|near|nearby|close|reach|commute|route|directions|long|time|km|walk|drive|travel)\b/.test(text)) {
    if (!pg) return choose;
    return { ...base, route, question: input, chips: pick,
      text: commuteAnswer(route) };
  }
  const general = (text: string) => ({ ...base, text, chips: initialChips });
  if (/^(hello+|hey+|hi+|namaste|namaskaram|good (morning|afternoon|evening))( there| sir| team)?$/.test(text)) return general(chat.hello);
  if (/what is (a )?pg$|pg meaning/.test(text)) return general(chat.definition);
  if (/what (should|do) i (pack|bring)|packing list/.test(text)) return general(chat.packing);
  if (/\b(python|bitcoin|cricket|weather|politics)\b/.test(text)) return general(chat.redirect);
  if (text === normalize(chat.budget) || /^(my )?budget$/.test(text)) return general(chat.askBudget);
  if (/\bchicken\b/.test(text) && /\b(how often|how many times|frequency|times a week)\b/.test(text)) {
    return general(foodCopy.chicken);
  }
  const budget = input.toLowerCase().replace(/,/g, "").match(/\b(\d{1,2}(?:\.\d+)?)\s*k\b|\b(\d{4,6})\b/);
  if (budget && !/\b(opened|since|date|deposit|maintenance|advance|refund)\b/.test(text)) {
    if (!pg) return choose;
    const limit = budget[1] ? Number(budget[1]) * 1000 : Number(budget[2]);
    const rooms = [...pg.roomTypes].sort((a, b) => b.monthlyRent - a.monthlyRent);
    const strict = /\b(under|below|less than)\b/.test(text);
    const room = rooms.find(r => strict ? r.monthlyRent < limit : r.monthlyRent <= limit);
    const answer = room ? roomSummary(pg, room) : chat.cheapest + " " + roomSummary(pg, rooms.at(-1)!);
    return { ...general(answer), room, question: input, budget: true };
  }
  if (/^(?:please )?(?:find|suggest|recommend|choose)(?: me)? (?:my |a )?room$|^room finder$/.test(text)) {
    return pg ? { ...base, text: chat.share, chips: pg.roomTypes.map(r => r.sharing) } : { ...choose, pending: chat.find };
  }
  if (/\b(mens?|boys?) (and )?(womens?|girls?|ladies)\b|\b(womens?|girls?|ladies) (and )?(mens?|boys?)\b/.test(text)) {
    const common = text.replace(/\b(mens?|boys?|womens?|girls?|ladies|both)\b/g, " ").trim();
    const replies = (["men", "women"] as const).map(key => answerQuestion(common, key));
    return {
      text: [...new Set(replies.map(r => r.text))].join("\n\n"),
      handoff: replies.some(r => r.handoff), question: input, chips: pick,
    };
  }
  if (pg && hostelOnly.test(text)) {
    return { ...base, text: pg.name + "\n" + pg.fullAddress, property: pg, chips: initialChips };
  }

  if (/\b(photos?|pictures?|pics?|images?|gallery)\b/.test(text) && !/\b(documents?|id proof)\b/.test(text)) {
    if (pg && !hasGallery(pg)) return { ...general(chat.pendingPhotos), handoff: true, question: input };
    return pg ? { ...general(pg.shortDescription), question: input, gallery: "/" + pg.slug + "/#gallery" } : choose;
  }
  if (/^(?:tell me |tell us )?about (?:the |your |this )?(?:mens? |womens? |ladies )?(?:hostel|pg)$|^(?:hostel|pg)(?: details| overview)?$/.test(text)) {
    return pg ? { ...general(pg.overview[0]), question: input } : choose;
  }

  const answers = new Set<string>();
  const add = (value: string) => answers.add(value);
  let handoff = false;
  let room: RoomType | undefined;
  let property: Reply["property"];
  for (const part of parts(input)) {
    const selected = detectPg(part) ?? audience;
    const target = selected && hostels[selected];
    if (/\bwho can join\b/.test(part)) {
      add(pool.find(f => f.id === "residents")!.answer);
      continue;
    }
    if (/\b(amenities|facilities)\b/.test(part) && !/\binclud/.test(part)) {
      add(chat.commonAmenities);
      continue;
    }
    const exact = pool.find(f => normalize(f.question) === part);
    const faq = exact ?? matchFaq(part, selected);
    const topic = faq?.id;
    const specificAc = /\bac\b/.test(part) && /\b(price|cost|extra|charges?|rate|rent|sharing|which)\b/.test(part);
    if (!exact && (unsupported.test(part) || specificAc ||
      /\b(food|meals?|khana)\b.*\b(rent|included in)\b|\b(maintenance monthly|monthly maintenance|one time|deposit back|amount of advance|which days|meal times|food time)\b/.test(part))) {
      handoff = true;
      continue;
    }
    if (faq && ("needsConfirmation" in faq ? faq.needsConfirmation : !faq.confirmed)) {
      handoff = true;
      continue;
    }
    const number = part.match(/\b(\d+)\s*(?:sharing|share|shar|seater|bed|person|people|members?)\b|^(\d+)$/);
    const count = number?.[1] ?? number?.[2] ?? (/\bsingle\b/.test(part) ? "1" : /\bdouble\b/.test(part) ? "2" : /\btriple\b/.test(part) ? "3" : undefined);
    const price = count || /^(?:tell me about )?(?:the )?rooms?$/.test(part) || /\b(rent|price|fees?|kiraya|adde|rates?|sharing)\b/.test(part)
      && !/\b(maintenance|deposit fee|ac|room service|included|due)\b/.test(part);
    const location = topic === "location" || !exact && /\b(where|location|address|directions|phone|contact|map|number|ekkada|kaha|kahan)\b/.test(part);
    const opened = topic === "opened" || /\b(opening date|opened|established|since when)\b/.test(part);
    const amenities = topic === "amenities";
    if (price || location || opened || amenities || hostelTopics.has(topic ?? "")) {
      if (!target) return choose;
      if (price || topic === "rent" || topic === "sharing") {
        if (count) {
          room = target.roomTypes.find(r => r.sharing === count + " sharing");
          if (!room) add(chat.unavailable);
        }
        add(room ? roomSummary(target, room) : rentFor(target));
      }
      if (location) {
        property = target;
        add(target.name + "\n" + target.fullAddress + "\n" + [target.phone, target.secondaryPhone].join(" · "));
      }
      if (opened) add(openedFor(target));
      if (amenities) add(amenitiesFor(target));
    }
    if (/\brules?\b/.test(part)) {
      add(Object.values(terms).map(term => "- " + term).join("\n"));
      continue;
    }
    const topics = exact ? [] : queryTopics.filter(([, pattern]) => pattern.test(part)).map(([id]) => id);
    if (topics.length && topic !== "meals-included") {
      for (const id of topics) add(pool.find(f => f.id === id)!.answer);
    } else if (faq && !hostelTopics.has(faq.id) && !(location && topic === "location")) {
      add(faq.answer);
    }
  }
  const unknown = !answers.size && !handoff;
  if (unknown) handoff = true;
  if (handoff) answers.add(chat.unsure);
  return { ...base, text: [...answers].join("\n\n"), room: audience ? room : undefined, property, handoff, unknown, question: input,
    chips: handoff ? pick : [chat.find, chat.rent, chat.food, chat.location].filter(c => normalize(c) !== text) };
}

function followUp(input: string, previous?: Reply): Reply {
  const chosen = detectPg(input);
  const audience = chosen ?? previous?.audience;
  const text = normalize(input);
  if (text === normalize(chat.switch)) {
    return { text: chat.choose, chips: pick, pending: previous?.question ?? chat.find };
  }
  if (chosen && hostelOnly.test(text)) {
    const resume = previous?.pending ?? (previous?.audience && chosen !== previous.audience ? previous.question : undefined);
    if (resume) return answerQuestion(resume, chosen);
  }
  const reply = answerQuestion(input, audience);
  if (reply.unknown && !audience) return { text: chat.choose, chips: pick, pending: input };
  return { ...reply, audience, question: reply.question && chosen
    ? input.split(/\s+/).filter(word => !detectPg(word)).join(" ").trim()
    : reply.question };
}

export function nextReply(input: string, previous?: Reply, page: Language = "en"): Reply {
  const question = matchingQuestion(input);
  const reply = followUp(question, previous);
  const choosing = previous?.pending && (input === chat.men || input === chat.women);
  const language = choosing ? previous.language ?? page : replyLanguage(input, page);
  const text = language === "te" ? reply.text.split("\n\n").map(localAnswer).join("\n\n") : reply.text;
  return {
    ...reply, language, text, chips: reply.chips.map(translator(page)),
    question: reply.handoff ? (previous?.pending && detectPg(input) ? previous.pending : input) : reply.question,
  };
}

export function conversation(questions: readonly string[], page: Language = "en"): Reply[] {
  let previous: Reply | undefined;
  return questions.map(input => previous = nextReply(input, previous, page));
}
