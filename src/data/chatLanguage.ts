import { chat } from "./chatbot";
import { chatbotKnowledge, siteFaqs } from "./faqs";
import { translate, type Language } from "./language";

// Convert only the matching copy. The visitor's own message stays intact.
const commands = new Map<string, string>();
for (const item of [...siteFaqs, ...chatbotKnowledge]) commands.set(translate(item.question), item.question);
for (const label of [chat.find, chat.budget, chat.rent, chat.food, chat.location, chat.amenities, chat.switch]) {
  commands.set(translate(label), label);
}
const phrases: [string, string][] = [
  ["వేడి నీళ్ళు", "hot water"], ["వేడి నీళ్లు", "hot water"], ["వేడి నీరు", "hot water"],
  ["గదులు ఖాళీ", "vacancy"], ["ఎంత దూరం", "distance"], ["ఎప్పుడు తెరిచారు", "opened"],
  ["ఎప్పుడు మొదలైంది", "opened"], ["అద్దెలో భోజనం", "food included"],
  ["ఎప్పుడు ఖాళీ", "vacancy"], ["రెంటు", "rent"], ["కరెంటు", "electricity"],
  ["ఖాళీ చేసే", "vacate"], ["ఖాళీ చేయాలి", "vacate"], ["అడ్వాన్స్ ఎంత", "advance amount"],
  ["ఎంత అడ్వాన్స్", "advance amount"], ["కరెంట్ బిల్లు", "electricity"],
  ["తినడానికి", "food"], ["పవర్ బ్యాకప్", "power backup"],
  ["గది కావాలి", "rooms"], ["రూల్స్", "rules"], ["గది ఫొటోలు", "photos"],
  ["గదుల ఫొటోలు", "photos"], ["బట్టలు ఉతికే", "laundry"],
  ["రూమ్ క్లీనింగ్", "cleaning"], ["గదుల శుభ్రత", "cleaning"],
  ["సీసీటీవీ", "cctv"], ["ఎప్పుడు ప్రారంభమైంది", "opened"],
  ["ఎప్పటి నుంచి", "opened"], ["సందర్శన", "visit"],
];
const topics: Record<string, string> = {
  నమస్కారం: "hello", హాయ్: "hi", హలో: "hello", నమస్తే: "hello",
  పురుషుల: "men", పురుషులకు: "men", మెన్స్: "men", బాయ్స్: "men",
  మహిళల: "women", మహిళలకు: "women", ఉమెన్స్: "women", గర్ల్స్: "women", లేడీస్: "women",
  హాస్టల్: "hostel", పీజీ: "pg", అద్దె: "rent", రెంట్: "rent", ఫీజు: "rent", ధర: "price",
  షేరింగ్: "sharing", గదులు: "rooms", రూములు: "rooms", రూమ్స్: "rooms", గది: "room",
  బడ్జెట్: "budget", లోపు: "under", కంటే: "than", తక్కువ: "below", రెంటు: "rent",
  భోజనం: "food", భోజనాలు: "food", తిండి: "food", ఫుడ్: "food", మెనూ: "menu",
  టిఫిన్: "breakfast", చికెన్: "chicken", సౌకర్యాలు: "amenities", వసతులు: "amenities",
  ఏసీ: "ac", ఏసి: "ac", వైఫై: "wifi", ఇంటర్నెట్: "wifi", నీరు: "water", నీళ్లు: "water", నీళ్ళు: "water",
  భద్రత: "safety", సెక్యూరిటీ: "security", డిపాజిట్: "deposit", డిపాజిట్టు: "deposit",
  మెయింటెనెన్స్: "maintenance", మెయింటెనెన్సు: "maintenance", అడ్వాన్స్: "advance",
  కరెంట్: "electricity", విద్యుత్: "electricity", బిల్లు: "bill", పార్కింగ్: "parking", బైక్: "bike",
  బట్టలు: "laundry", లాండ్రీ: "laundry", వాషింగ్: "washing", దోబీ: "dhobi", నోటీసు: "notice",
  ఫోటోలు: "photos", ఫొటోలు: "photos", ఫోటోస్: "photos", ఫొటోస్: "photos", గ్యాలరీ: "gallery",
  దారి: "directions", ఎక్కడ: "where", చిరునామా: "address", అడ్రస్: "address", లొకేషన్: "location",
  ఫోన్: "phone", నంబర్: "number", మ్యాప్: "map", రూల్స్: "rules", నియమాలు: "rules",
  ఎప్పుడు: "when", ప్రారంభమైంది: "opened", తెరిచారు: "opened", ఎంత: "much", ఖాళీ: "vacancy",
  సమయాలు: "timings", టైమింగ్స్: "timings", గేటు: "gate", గేట్: "gate", దూరం: "distance",
  విద్యార్థులు: "students", ఉద్యోగులు: "professionals", వివరాలు: "details", పిల్లలు: "children",
  మరియు: "and", కూడా: "also", లేదా: "or", తిరిగి: "refund", రీఫండ్: "refund",
  adde: "rent", kirayi: "rent", entha: "much", enta: "much", annam: "food", bhojanam: "food",
  bhojanamu: "food", tindi: "food", vasathulu: "amenities", vasatulu: "amenities", soukaryalu: "amenities",
  neellu: "water", neelu: "water", neeru: "water", battalu: "laundry", ekkada: "where", khaali: "vacancy",
  abbayila: "men", ammayila: "women", abbayilaki: "men", ammayilaki: "women",
  takkuva: "below", lopu: "under", eppudu: "when", kavali: "want",
};

export function matchingQuestion(source: string) {
  const command = commands.get(source.trim());
  if (command) return command;
  if (replyLanguage(source, "en") === "en") return source;
  let text = source.toLowerCase().replace(/అబ్బాయి[ఀ-౿]*/g, " men ").replace(/అమ్మాయి[ఀ-౿]*/g, " women ");
  for (const [phrase, topic] of phrases) text = text.replaceAll(phrase, " " + topic + " ");
  return text.replace(/[ఀ-౿]+|[a-z]+/gu, word => Object.hasOwn(topics, word) ? topics[word] : word)
    .replace(/\badvance much\b|\bmuch advance\b/g, "advance amount");
}

export function replyLanguage(source: string, page: Language): Language {
  if (/[ఀ-౿]/.test(source) || /\b(ammayi\w*|abbayi\w*|entha|enta|unnaya|undha|unda|undi|undhi|untunda|untundhi|ela|emi|emiti|kavali|kaavali|adde|bhojanam|battalu|ekkada|namaskaram|cheppandi|vasathulu|vasatulu|soukaryalu|neellu|neeru|tindi|lopu|eppudu|kosam|kada|meeru|naku|naaku|ledha|rentu|kirayi|vunda|istara|pettara)\b/i.test(source)) return "te";
  if (/^(men'?s?|women'?s?|boys|girls|ladies|gents)( hostel)?$|^[₹\d,. k]+$/i.test(source)) return page;
  return /[a-z]/i.test(source) ? "en" : page;
}

export function localAnswer(text: string): string {
  const translated = translate(text);
  if (translated !== text) return translated;
  if (text.startsWith(chat.cheapest + " ")) {
    return translate(chat.cheapest) + " " + translate(text.slice(chat.cheapest.length + 1));
  }
  if (text.startsWith("- ")) return text.split("\n").map(line => "- " + translate(line.slice(2))).join("\n");
  return text;
}
