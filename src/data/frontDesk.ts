import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { site } from "./site";
import { foodAnswer } from "./food";
import { labels } from "./pg";
import { terms } from "./shared";
import { siteFaqs } from "./faqs";

export function frontDeskFacts(hostel: "men" | "women") {
  const pg = hostel === "men" ? mensPg : womensPg;
  return {
    property: {
      name: pg.name, opened: pg.openingDate, address: pg.fullAddress,
      fullStreetConfirmed: pg.addressConfirmed, phone: [pg.phone, pg.secondaryPhone],
      monthlyRentINR: Object.fromEntries(pg.roomTypes.map(r => [r.sharing, r.monthlyRent])),
      amenities: pg.amenities.map(a => a.name),
      landmarks: pg.landmarks.map(l => l.name),
    },
    residents: site.residents, terms, cooling: labels.cooling, menu: foodAnswer,
    answers: siteFaqs.filter(f => !f.needsConfirmation && f.id !== "safety").map(f => f.answer),
  };
}
