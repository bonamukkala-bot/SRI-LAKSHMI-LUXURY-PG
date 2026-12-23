import { telugu } from "./telugu";
import { privacy } from "./privacy";
import { seo } from "./seo";
import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { charges, chargeTileCopy, maintenance, deposit, noticeDays, terms } from "./shared";
import { roomPhotoLabel, commuteAnswer, compactPrice, headline, mapTitle, money, startingPrice } from "./pg";
import { chatbotKnowledge, rentFor, roomSummary, openedFor, amenitiesFor } from "./faqs";
import { menuAnswer, foodAnswer } from "./food";
import { chat } from "./chatbot";

export const languageNames = { en: "EN", te: "తెలుగు" };
export type Language = "en" | "te";
export type LocaleProps = { lang: Language };
export const languageOf = (path: string): Language => /^\/te(?:\/|$)/.test(path) ? "te" : "en";
export const englishPath = (path: string) => path.replace(/^\/te(?=\/|$)/, "") || "/";
export const localPath = (path: string, lang: Language) =>
  (lang === "te" ? "/te" : "") + englishPath(path);

const meta = "వైఫై, సీసీటీవీ, నీటి సౌకర్యం, రుచికరమైన భోజనం, బట్టలు ఉతికే సౌకర్యం";
const overview = "రుచికరమైన భోజనం, వైఫై, పవర్ బ్యాకప్, సీసీటీవీ, నీటి సౌకర్యం, బైక్ పార్కింగ్, బట్టలు ఉతికే సౌకర్యం ఉన్నాయి.";
const knowledge = (id: string) => chatbotKnowledge.find(f => f.id === id)!.answer;
export const translations = new Map(Object.entries(telugu));
const pair = (en: string, te: string) => translations.set(en, te);
export const translate = (text: string) => translations.get(text) || text;
export const translator = (lang: Language) => lang === "te" ? translate : (text: string) => text;

pair("Sri Lakshmi PGs", "Sri Lakshmi PGs (శ్రీ లక్ష్మి)");
pair(privacy.sections[0].text, "Google Analytics 4 ఆన్ చేసి ఉంటే, సందర్శకులు ఏ పేజీలు చూస్తున్నారు, ఏ బటన్లు నొక్కుతున్నారు అనేది తెలుసుకుంటాం. గదుల గురించి అడగడం, ఫొటోలు చూడడం, ప్రశ్నలు తెరవడం వంటివి ఇందులో ఉండవచ్చు. ఇందుకు కుకీలు లేదా ఆన్‌లైన్ గుర్తింపులు వాడవచ్చు. పరికరం రకం, బ్రౌజర్ వంటి సాంకేతిక వివరాలు సేకరించవచ్చు.");
pair(privacy.sections[1].text, "Microsoft Clarity ఆన్ చేసి ఉంటే, క్లిక్‌లు, స్క్రోలింగ్, పరికరం వివరాలు సేకరించవచ్చు. వీటితో పేజీలో ఏ భాగాలు ఎక్కువగా వాడుతున్నారో చూపే మ్యాప్‌లు, సెషన్ రికార్డింగ్‌లు తయారవుతాయి. రికార్డింగ్‌లలో చాట్‌లోని మాటలు కనిపించకుండా దాచే ఏర్పాటు చేశాం.");
pair(privacy.sections[2].text, "ఫారమ్‌లో మీరు ఇచ్చిన వివరాలతో మీ బ్రౌజర్‌లోనే WhatsApp సందేశం తయారవుతుంది. WhatsAppలో వివరాలు అడగండి అనే బటన్ నొక్కితే, మీరు చూసుకునేందుకు ఆ వివరాలు WhatsAppకి వెళ్తాయి. ఈ సైట్‌లో వాటిని భద్రపరచం. పబ్లిక్ సైట్‌లో చాట్ సమాధానాలు మీ బ్రౌజర్‌లోనే వస్తాయి. మీరు చాట్ మళ్లీ మొదలుపెట్టేవరకు లేదా సెషన్ ముగిసేవరకు మీ ప్రశ్నలు ఈ ట్యాబ్ సెషన్ స్టోరేజ్‌లో ఉంటాయి. చాట్ వాడకాన్ని లెక్కిస్తాం. మీరు టైప్ చేసిన ప్రశ్నలను గణాంకాల కోసం పంపం. సున్నితమైన వివరాలు ఇవ్వకండి.");
pair(privacy.sections[3].text, "చాట్ నుంచి WhatsApp తెరిస్తే సందేశం సిద్ధం చేయడానికి మీ ప్రశ్న WhatsAppకి వెళ్తుంది. పంపాలో లేదో మీరే నిర్ణయించవచ్చు. ఫోన్ లేదా మెసేజ్ చేస్తే మీ నంబర్ మాకు కనిపించవచ్చు. దారి చూపే లింకులు Google Mapsలో తెరుచుకుంటాయి. ఈ సేవలకు వాటి సొంత గోప్యతా విధానాలు ఉన్నాయి.");
pair(seo["/"].description, `హైదరాబాద్‌లో DLF Cyber City దగ్గర విద్యార్థులు, ఉద్యోగులకు పురుషుల, మహిళల హాస్టళ్లు. ${meta} ఉన్నాయి.`);
pair(seo["/faq/"].description, `హైదరాబాద్‌లోని Sri Lakshmi హాస్టళ్లలో ${meta} గురించి తెలుసుకోండి.`);
pair(charges[0], `సెక్యూరిటీ డిపాజిట్ ${money(deposit)}`);
pair(charges[1], `మెయింటెనెన్స్ ${money(maintenance)}`);
pair(charges[4], `ఖాళీ చేయడానికి ${noticeDays} రోజుల ముందు చెప్పాలి`);
pair(chargeTileCopy.noticeValue, `${noticeDays} రోజుల నోటీసు`);
pair(terms.notice, `ఖాళీ చేయడానికి ${noticeDays} రోజుల ముందు మాకు చెప్పాలి.`);
pair(terms.deposit, `సెక్యూరిటీ డిపాజిట్ ${money(deposit)}.`);
pair(terms.maintenance, `మెయింటెనెన్స్ ${money(maintenance)}. వివరాలకు WhatsAppలో అడగండి.`);
pair(knowledge("deposit"), `సెక్యూరిటీ డిపాజిట్ ${money(deposit)}. అలాగే ${money(maintenance)} మెయింటెనెన్స్, అడ్వాన్స్ చెల్లించాలి. ప్రస్తుతం అడ్వాన్స్ ఎంతో WhatsAppలో అడగండి.`);
pair(foodAnswer, menuAnswer(translate));

const hostels = [mensPg, womensPg];
for (const pg of hostels) {
  for (const route of pg.commute ?? []) {
    pair(commuteAnswer(route), `${route.name} · ${translate(route.distance)} · ${translate(route.mode)} ${translate(route.time)}. దూరాలు, సమయాలు అంచనాలు మాత్రమే. ట్రాఫిక్‌ను బట్టి మారవచ్చు.`);
  }
  const men = pg.theme === "mens";
  const price = money(Math.min(...pg.roomTypes.map(r => r.monthlyRent)));
  const numbers = pg.roomTypes.map(r => r.sharing.split(" ")[0]).reverse().join(", ");
  const date = men ? "మే 2021" : "డిసెంబర్ 2026";
  pair(headline(pg), `గచ్చిబౌలిలో DLF Cyber City దగ్గర ${pg.name}`);
  pair(mapTitle(pg), `${pg.name} మ్యాప్`);
  pair(`Get Directions to ${pg.name}`, `${pg.name}కి దారి చూడండి`);
  pair(startingPrice(pg), `నెల అద్దె ${price} నుంచి`);
  pair(compactPrice(Math.min(...pg.roomTypes.map(r => r.monthlyRent))), `నెలకు ${price} నుంచి`);
  pair(seo[`/${pg.slug}/`].description, `హైదరాబాద్‌లో ${translate(headline(pg))}. షేరింగ్ గదులు, ${meta} ఉన్నాయి. ${translate(startingPrice(pg))}.`);
  pair(pg.shortDescription, `హైదరాబాద్‌లో గచ్చిబౌలి DLF Cyber City దగ్గర ${pg.name}. ${numbers} షేరింగ్ గదులు.`);
  const intro = men
    ? `DLF Cyber City దగ్గర ${pg.name} మే 2021 నుంచి విద్యార్థులకు, ఉద్యోగులకు వసతి కల్పిస్తోంది.`
    : `విద్యార్థులు, ఉద్యోగుల కోసం DLF Cyber City దగ్గర ${pg.name} డిసెంబర్ 2026లో ప్రారంభమైంది.`;
  pair(pg.overview[0], `${intro} ${numbers} షేరింగ్‌లో ఏసీ లేదా నాన్‌ ఏసీ గది ఎంచుకోవచ్చు. ${overview}`);
  for (const room of pg.roomTypes) {
    pair(room.sharing, room.sharing.replace("sharing", "షేరింగ్"));
    pair(roomPhotoLabel(room.sharing), `${translate(room.sharing)} గది ఫొటో చూడండి`);
    pair(roomSummary(pg, room), `${pg.name}\n${translate(room.sharing)} గదికి నెలకు ${money(room.monthlyRent)}.`);
  }
  pair(openedFor(pg), `${pg.name} ${date}లో ప్రారంభమైంది.`);
  pair(rentFor(pg), `${pg.name} నెల అద్దెలు: ${pg.roomTypes.map(r => translate(r.sharing) + " " + money(r.monthlyRent)).join(", ")}.`);
  const amenities = pg.amenities.map(a => translate(a.name)).join(", ") + ".";
  pair(amenitiesFor(pg), pg.name + ": " + amenities);
  pair(chat.commonAmenities, amenities);
}
for (const [id, format] of [["rent", rentFor], ["opened", openedFor], ["amenities", amenitiesFor]] as const) {
  pair(knowledge(id), hostels.map(pg => translate(format(pg))).join(" "));
}
pair(knowledge("sharing"), hostels.map(pg => pg.name + ": " + pg.roomTypes.map(r => translate(r.sharing)).join(", ") + ".").join(" "));
