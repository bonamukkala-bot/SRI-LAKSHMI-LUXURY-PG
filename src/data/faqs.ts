import type { ChatbotFaq, SiteFaq, Pg, RoomType } from "@/lib/types";
import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { site } from "./site";
import { foodAnswer } from "./food";
import { deposit, maintenance, landmarks, terms } from "./shared";
import { labels, money, openingDate } from "./pg";

export const siteFaqs: SiteFaq[] = [
  // TODO confirm whether meals are included in the monthly rent and the meal timings.
  {
    id: "meals-included", category: "Food", appliesTo: "both",
    question: "What meals are included?",
    answer: "We serve home-style South and North Indian meals: breakfast, lunch, and dinner. Chicken is served twice a week. You can see the dishes in the Food section.",
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["meals included", "meals", "khana shamil", "bhojanam untunda"],
  },
  {
    id: "visitors", category: "Policies", appliesTo: "both",
    question: "What are the visiting hours for guests?",
    answer: "",
    needsConfirmation: true,
    fallbackAnswer: "Visiting hours depend on the hostel. Message us on WhatsApp and we'll share them.",
    keywords: ["visiting hours", "visitor", "visitors", "guests", "family", "parents", "milne ka samay", "kalise samayam"],
  },
  // TODO confirm whether maintenance is monthly or one-time and the advance amount.
  {
    id: "deposit", category: "Pricing", appliesTo: "both",
    question: "Is there a security deposit?",
    answer: `Yes. The security deposit is ${money(deposit)}. A maintenance charge of ${money(maintenance)} and an advance payment also apply. Message us on WhatsApp for the current advance amount.`,
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["deposit", "security deposit", "jama rashi", "deposit entha"],
  },
  // TODO confirm speed and provider.
  {
    id: "wifi", category: "Amenities", appliesTo: "both",
    question: "How is the Wi-Fi connectivity?",
    answer: "Free Wi-Fi is available for residents at both hostels.",
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["wifi", "internet", "broadband", "wifi kaisa hai", "wifi ela undi"],
  },
  {
    id: "laundry", category: "Amenities", appliesTo: "both",
    question: "Are washing machines available?",
    answer: "Yes. Washing machines and a dhobi (laundry) service are available.",
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["laundry", "washing", "washing machine", "washer", "kapde", "dhobi", "battalu", "kapde dhona"],
  },
  {
    id: "documents", category: "Booking", appliesTo: "both",
    question: "What ID proof is required for admission?",
    answer: "",
    needsConfirmation: true,
    fallbackAnswer: "Please message us on WhatsApp and we'll tell you which ID and documents are needed to join.",
    keywords: ["documents", "id proof", "admission", "photo", "join", "document", "kaun se kagaz", "emi kavali"],
  },
  {
    id: "notice", category: "Policies", appliesTo: "both",
    question: "What is the notice period for vacating?",
    answer: terms.notice,
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["notice", "vacate", "checkout", "notice period", "vacating", "leaving", "khali karna", "khali cheyali"],
  },
  // TODO confirm lockable storage, entry control, and CCTV coverage areas.
  {
    id: "safety", category: "Safety", appliesTo: "both",
    question: "Is the property safe for valuables and laptops?",
    answer: "Both hostels have CCTV surveillance, and the Women's Hostel also has 24x7 security. For questions about storing your valuables, message us on WhatsApp.",
    needsConfirmation: false,
    fallbackAnswer: "",
    keywords: ["safety", "security", "access", "24x7", "valuables", "laptop", "laptops", "safe", "suraksha", "bhadrata"],
  },
];

const hostels = [mensPg, womensPg];
export function rentFor(pg: Pg) {
  return `${pg.name}: ${pg.roomTypes.map(room => `${room.sharing} ${money(room.monthlyRent)}`).join(", ")} per month.`;
}
export const roomSummary = (pg: Pg, room: RoomType) =>
  `${pg.name}\n${room.sharing} ${money(room.monthlyRent)} per month.`;
export const openedFor = (pg: Pg) => `${pg.name} opened on ${openingDate(pg.openingDate)}.`;
export const amenitiesFor = (pg: Pg) => `${pg.name}: ${pg.amenities.map(item => item.name).join(", ")}.`;
const rentSummary = hostels.map(rentFor).join(" ");
const sharingSummary = hostels.map(pg =>
  `${pg.name}: ${pg.roomTypes.map(room => room.sharing).join(", ")}.`).join(" ");
const amenitySummary = hostels.map(amenitiesFor).join(" ");
const openingSummary = hostels.map(openedFor).join(" ");
const pending = "Please contact the owner to confirm this detail.";

export const chatbotKnowledge: ChatbotFaq[] = [
  {
    id: "rent", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "What is the monthly rent for each sharing type?",
    answer: rentSummary,
    keywords: ["rent", "kiraya", "adde", "monthly", "price", "rates", "cost", "rent per month", "sharing price", "fees", "fee", "charges per month"],
  },
  {
    id: "maintenance", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "How much is the maintenance charge?",
    answer: terms.maintenance,
    keywords: ["maintenance", "maintenance fee"],
  },
  // TODO: confirm with client — Is maintenance monthly or one-time?
  {
    id: "maintenance-cycle", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "Is maintenance monthly or one-time?",
    answer: pending,
    keywords: ["maintenance monthly", "maintenance charge monthly", "monthly or one time", "monthly maintenance", "maintenance frequency", "one time"],
  },
  {
    id: "advance", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Is an advance payment required?",
    answer: terms.advance,
    keywords: ["advance", "advance payment", "advance required"],
  },
  // TODO: confirm with client — How much advance do I need to pay?
  {
    id: "advance-amount", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "How much advance do I need to pay?",
    answer: pending,
    keywords: ["advance amount", "amount of advance", "how much advance", "advance cost"],
  },
  // TODO: confirm with client — What are the deposit refund rules?
  {
    id: "refund", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "What are the deposit refund rules?",
    answer: pending,
    keywords: ["refund", "return", "deposit", "deposit back", "refund rules"],
  },
  // TODO: confirm with client — When is the rent due?
  {
    id: "due", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "When is the rent due?",
    answer: pending,
    keywords: ["due", "date", "payment", "kiraya", "rent due", "due date"],
  },
  // TODO: confirm with client — Which charges are included in rent?
  {
    id: "included", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "Which charges are included in rent?",
    answer: pending,
    keywords: ["included", "charges", "facilities", "rent include", "rent included"],
  },
  {
    id: "electricity", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "How do I pay for electricity?",
    answer: terms.electricity,
    keywords: ["electricity", "current", "bill", "meter", "prepaid", "recharge", "electric", "electricity bill"],
  },
  {
    id: "sharing", category: "Rooms", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Which sharing options are available?",
    answer: sharingSummary,
    keywords: ["single", "double", "triple", "sharing", "room types", "rooms"],
  },
  {
    id: "cooling", category: "Rooms", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Are A/C and non-A/C rooms available?",
    answer: labels.cooling,
    keywords: ["air conditioning", "ac", "non ac", "fan", "non-ac", "ac rooms"],
  },
  // TODO: confirm with client — How much extra does A/C cost?
  {
    id: "ac-price", category: "Pricing", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "How much extra does A/C cost?",
    answer: pending,
    keywords: ["extra for ac", "ac extra", "ac price", "ac cost", "ac charges", "ac rent", "non ac rent", "ac rate"],
  },
  {
    id: "meals", category: "Food", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "What food is served?",
    answer: foodAnswer,
    keywords: ["food", "bhojanam", "khana", "meals", "chicken", "cuisine", "menu",
      "breakfast menu", "lunch menu", "dinner menu", "breakfast", "lunch", "dinner"],
  },
  // TODO: confirm with client — Which days is chicken served?
  {
    id: "chicken-days", category: "Food", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "Which days is chicken served?",
    answer: pending,
    keywords: ["chicken days", "when is chicken", "which days", "chicken day"],
  },
  // TODO: confirm with client — What vegetarian and non-vegetarian options are available?
  {
    id: "veg", category: "Food", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "What vegetarian and non-vegetarian options are available?",
    answer: pending,
    keywords: ["veg", "non veg", "egg", "chicken", "khana", "vegetarian", "non vegetarian"],
  },
  // TODO: confirm with client — What are the meal timings?
  {
    id: "timings", category: "Food", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "What are the meal timings?",
    answer: pending,
    keywords: ["breakfast", "lunch", "dinner", "bhojanam", "time", "timings", "meal timings", "food timings", "breakfast time", "meal times"],
  },
  // TODO: confirm with client — Is packed lunch available?
  {
    id: "packed", category: "Food", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "Is packed lunch available?",
    answer: pending,
    keywords: ["tiffin", "packed lunch", "office"],
  },
  // TODO: confirm with client — What are the gate timings at the men’s hostel?
  {
    id: "men-gate", category: "Policies", appliesTo: "men", chatbotOnly: true, confirmed: false,
    question: "What are the gate timings at the men’s hostel?",
    answer: pending,
    keywords: ["gate", "curfew", "late", "night shift", "gate timings"],
  },
  // TODO: confirm with client — What are the gate timings at the women’s hostel?
  {
    id: "women-gate", category: "Policies", appliesTo: "women", chatbotOnly: true, confirmed: false,
    question: "What are the gate timings at the women’s hostel?",
    answer: pending,
    keywords: ["gate", "curfew", "late", "night shift", "gate timings"],
  },
  {
    id: "residents", category: "Booking", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Who can stay at the hostels?",
    answer: `${site.residents} can stay at both hostels.`,
    keywords: ["who can stay", "eligible", "professionals", "students", "student", "working"],
  },
  {
    id: "amenities", category: "Amenities", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "What amenities does each hostel offer?",
    answer: amenitySummary,
    keywords: ["amenities", "facilities", "hot water", "spacious rooms"],
  },
  {
    id: "parking", category: "Amenities", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Is bike parking available?",
    answer: "Bike parking is available at both hostels.",
    keywords: ["parking", "bike", "bike parking"],
  },
  {
    id: "backup", category: "Amenities", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Is there power backup?",
    answer: "Both hostels have power backup.",
    keywords: ["power backup", "inverter", "current", "power cut", "backup"],
  },
  {
    id: "cleaning", category: "Amenities", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Is room cleaning available?",
    answer: "Room cleaning is available at both hostels.",
    keywords: ["cleaning", "housekeeping", "safai", "room cleaning"],
  },
  {
    id: "cctv", category: "Safety", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Is CCTV available?",
    answer: "Both hostels have CCTV.",
    keywords: ["cctv", "camera", "privacy", "security"],
  },
  {
    id: "opened", category: "Booking", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "When did the hostels open?",
    answer: openingSummary,
    keywords: ["opening", "opened", "opening date", "since", "established"],
  },
  // TODO: confirm with client — How do I book a visit?
  {
    id: "visit", category: "Booking", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "How do I book a visit?",
    answer: pending,
    keywords: ["visit", "book", "tour", "availability"],
  },
  {
    id: "location", category: "Location", appliesTo: "both", chatbotOnly: true, confirmed: true,
    question: "Which landmark is nearby?",
    answer: `${landmarks[0].name} is the main nearby landmark.`,
    keywords: ["dlf", "landmark", "nearby"],
  },
  // TODO: confirm with client — How far is DLF Cyber City?
  {
    id: "distance", category: "Location", appliesTo: "both", chatbotOnly: true, confirmed: false,
    question: "How far is DLF Cyber City?",
    answer: pending,
    keywords: ["distance", "how far", "kilometres", "km"],
  },
];
