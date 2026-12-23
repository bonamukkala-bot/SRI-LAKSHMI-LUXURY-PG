import { directionsLink } from "./links";
import { chat } from "@/data/chatbot";
import { expect, it } from "vitest";
import { choices, hasGallery, mensPg, womensPg, foodCopy, foodItems } from "@/data";
import { lodging } from "./schema";

it("applies the gallery threshold and keeps unpublished images out of cards and schema", () => {
  const hidden = mensPg.gallery.filter(photo => !photo.published);
  expect(hidden).toHaveLength(2);
  expect(hasGallery(mensPg)).toBe(true);
  expect(choices[0].image?.published).toBe(true);
  expect(choices[0].image?.src).toContain("mens-room-two-cots");
  expect(lodging(mensPg).image).toHaveLength(7);
  expect(lodging(womensPg).image).toHaveLength(10);
  expect(hasGallery({ ...womensPg, gallery: [...womensPg.gallery.slice(0, 5), ...hidden] })).toBe(false);
  expect(hasGallery({ ...womensPg, gallery: womensPg.gallery.slice(0, 6) })).toBe(true);
});

it("uses six illustrations and keeps Sambar Rice text-only", () => {
  expect(foodItems.filter(item => foodCopy.featured.includes(item.id))).toHaveLength(6);
  expect(foodCopy.featured).not.toContain("sambar-rice");
});

it.each([
  [mensPg, 17.447819, 78.3599678],
  [womensPg, 17.4468629, 78.360022],
] as const)("keeps directions, amenities and structured data aligned for $slug", (pg, latitude, longitude) => {
  const schema = lodging(pg);
  expect(schema.geo).toMatchObject({ latitude, longitude });
  expect(pg.googleMapsUrl).toBe(directionsLink(pg));
  expect(new URL(pg.googleMapsUrl).searchParams.get("destination")).toBe(`${latitude},${longitude}`);
  const names = schema.amenityFeature.map(item => item.name);
  expect(names).toEqual(["Wi-Fi", "Power backup", "Room cleaning", "Water supply", "CCTV",
    "Bike parking", "Dhobi", "Washing machines", "Tasty food", "AC and non-AC rooms"]);
  expect(chat.commonAmenities).toBe(names.join(", ") + ".");
});
