import { existsSync, writeFileSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { languageNames, languageOf, localPath, translate, translations, translator } from "@/data/language";
import { home, pgs, choices, site, homeRibbons, navigation, pages, allLabel, siteFaqs, chatbotKnowledge, labels,
  sections, heroChips, newOpening, serviceSuffix, mealLabels, foodCopy, foodItems, foodAnswer,
  headline, mapTitle, startingPrice, roomSummary, openedFor, rentFor, amenitiesFor } from "@/data";
import { groups } from "@/data/amenities";
import { terms, charges } from "@/data/shared";
import { creditsPage } from "@/data/food";
import { privacy } from "@/data/privacy";
import { seo } from "@/data/seo";
import { chat } from "@/data/chatbot";
import { enquiryCopy, roomCharges } from "@/data/enquiry";
import sitemap from "@/app/sitemap";
import { pageMetadata, absoluteUrl } from "./metadata";
import { lodging, faqSchema } from "./schema";
import { conversation, nextReply } from "./chatbot";

// These are names, literal addresses, dish names, units of currency and attribution.
const unchanged = new Set<string>([
  "WhatsApp", "DLF Cyber City.", "CC BY-SA 4.0", "404", site.shortName,
  ...site.properties.flatMap(p => [p.name, p.displayName, p.shortName, p.address]),
  ...pgs.flatMap(pg => [pg.fullAddress, pg.area + ", " + pg.city]),
  ...foodItems.filter(d => !["vegetable-curry", "vegetable-pachadi", "pappu", "egg-rice", "egg-curry", "dum-biryani"].includes(d.id)).map(d => d.name),
]);

it("covers every English display value or explicitly preserves it", () => {
  const missing = new Set<string>();
  function check(data: unknown) {
    if (typeof data === "string") {
      if (data && !unchanged.has(data) && !/^₹[\d,]+$/.test(data) && !/[ఀ-౿]/.test(translate(data))) missing.add(data);
    } else if (Array.isArray(data)) data.forEach(check);
    else if (data && typeof data === "object") {
      for (const [key, value] of Object.entries(data)) {
        if (!["href", "icon", "icons", "featured", "licenseUrl", "url"].includes(key)) check(value);
      }
    }
  }
  check([home, site.homeLabel, site.logoSubtitle, site.tagline, site.residents, site.addressPending,
    site.properties.map(p => p.chip), navigation, privacy, pages, allLabel, seo, labels, sections, heroChips,
    newOpening, serviceSuffix, mealLabels, foodCopy, foodItems.map(d => [d.name, d.note]), creditsPage, foodAnswer, terms, charges, groups, chat, enquiryCopy,
    "Language", "Skip", "Safe · Comfortable · Homely Stay", "Illustrative image", "Skip to content", "Open menu", "Close menu", "Site menu", "Primary", "Our locations",
    homeRibbons.womens.label,
    "Quick links", "Quick actions", "All rights reserved.", "About this hostel",
    [...siteFaqs, ...chatbotKnowledge].map(f => [f.question, f.answer, "fallbackAnswer" in f ? f.fallbackAnswer : ""]),
    choices.map(p => [p.explore, p.location, p.price, p.badge, p.amenities])]);
  for (const pg of pgs) {
    check([pg.tagline, pg.overview, pg.shortDescription, pg.amenities, pg.testimonials,
      headline(pg), mapTitle(pg), startingPrice(pg), openedFor(pg), rentFor(pg), amenitiesFor(pg),
      pg.gallery.map(photo => [photo.alt, photo.caption]), "Get Directions to " + pg.name,
      pg.roomTypes.map(r => [r.sharing, r.alt ?? "", r.note ?? "", roomSummary(pg, r), roomCharges(r)])]);
  }
  expect([...missing]).toEqual([]);
  expect(translate("untranslated")).toBe("untranslated");
  for (const text of unchanged) expect(translate(text)).toBe(text);
});

it("pairs static pages, language links, sitemap and hreflang in both directions", () => {
  const urls = sitemap().map(item => item.url);
  for (const { href } of [...navigation, privacy, creditsPage]) {
    const te = localPath(href, "te");
    expect(localPath(te, "en")).toBe(href);
    expect(languageOf(te)).toBe("te");
    for (const lang of ["en", "te"] as const) {
      const path = localPath(href, lang);
      const meta = pageMetadata({ href }, lang);
      expect(existsSync("src/app/" + (lang === "en" ? "(en)" : "") + path + "page.tsx")).toBe(true);
      expect(urls).toContain(absoluteUrl(path));
      expect(meta.alternates?.canonical).toBe(absoluteUrl(path));
      expect(meta.alternates?.languages).toEqual({ en: absoluteUrl(href), te: absoluteUrl(te), "x-default": absoluteUrl(href) });
      expect(meta.description).toBe(translator(lang)(seo[href].description));
    }
  }
  expect(faqSchema("te")?.mainEntity[0].name).toBe(translate(siteFaqs[0].question));
});

it.each(pgs)("preserves all rents and the address for $name", pg => {
  const te = lodging(pg, "te");
  expect(te.address).toEqual(lodging(pg).address);
  expect(te.makesOffer.map(o => o.priceSpecification.price)).toEqual(pg.roomTypes.map(r => r.monthlyRent));
  for (const lang of ["en", "te"] as const) {
    const [ask, answer] = conversation([translator(lang)(chat.rent), pg.theme === "mens" ? chat.men : chat.women], lang);
    expect(ask.text).toBe(translator(lang)(chat.choose));
    expect(answer.text).toBe(translator(lang)(rentFor(pg)));
    for (const r of pg.roomTypes) expect(answer.text).toContain("₹" + r.monthlyRent.toLocaleString("en-IN"));
  }
});

it("understands mixed languages, remembers the hostel and keeps the owner fallback", () => {
  const replies = conversation(["అమ్మాయిల హాస్టల్ అద్దె ఎంత?", "2 షేరింగ్", "how much is the deposit?", "bhojanam ela undi", "వేడి నీళ్లు ఉన్నాయా?"], "te");
  expect(replies[0].text).toContain("₹7,000");
  expect(replies[1].room?.monthlyRent).toBe(10000);
  expect(replies[2].text).toContain("security deposit");
  expect(replies[3].text).toContain(translate(mealLabels.breakfast));
  expect(replies[4]).toMatchObject({ handoff: true, audience: "women", text: translate(chat.unsure) });
  expect(nextReply("abbayilu adde entha").text).toContain("నెల అద్దెలు");
  expect(nextReply("అద్దె ఎంత?").text).toBe(translate(chat.choose));
  expect(conversation([translate(chat.find), chat.women, "1 షేరింగ్"], "te")[2].text).toContain("₹17,000");
});

it("keeps the Telugu review list in sync with display copy", () => {
  const cell = (s: string) => s.replaceAll("|", "&#124;").replaceAll("\n", "<br>");
  const entries = [...translations, ["EN", languageNames.te]];
  const review = [
    "# Telugu copy for review", "",
    "The table includes the labels, page copy, metadata, accessibility text and local chat answers. Repeated wording appears once. Room prices come from the hostel data.", "",
    "English | తెలుగు", "--- | ---", ...entries.map(([en, te]) => cell(en) + " | " + cell(te)), "",
  ].join("\n");
  const path = "docs/telugu-review.md";
  if (process.env.UPDATE_TELUGU_REVIEW === "1") writeFileSync(path, review);
  expect(readFileSync(path, "utf8").replaceAll("\r\n", "\n") === review).toBe(true);
});
