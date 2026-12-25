import { readdirSync } from "node:fs";
import { foodImageCredits } from "@/data/food-image-credits";
import { directionsLink } from "./links";
import { chat } from "@/data/chatbot";
import { expect, it } from "vitest";
import { choices, hasGallery, mensPg, womensPg, foodItems } from "@/data";
import { lodging } from "./schema";

it("applies the gallery threshold and keeps unpublished images out of cards and schema", () => {
  const hidden = mensPg.gallery.filter(photo => !photo.published);
  expect(hidden).toHaveLength(2);
  expect(hasGallery(mensPg)).toBe(true);
  expect(choices[0].image?.published).toBe(true);
  expect(choices[0].image?.card?.src).toBe("/images/mens-pg/hero-card.webp");
  expect(choices[1].image?.card?.src).toBe("/images/womens-pg/hero-card.webp");
  expect(lodging(mensPg).image).toHaveLength(16);
  expect(lodging(womensPg).image).toHaveLength(17);
  expect(hasGallery({ ...womensPg, gallery: [...womensPg.gallery.slice(0, 5), ...hidden] })).toBe(false);
  expect(hasGallery({ ...womensPg, gallery: womensPg.gallery.slice(0, 6) })).toBe(true);
});

it("keeps all menu images and credits only the remaining third-party photos", () => {
  const files = readdirSync("public/images/food").filter(file => file.endsWith(".webp")).sort();
  expect(foodItems.flatMap(item => item.images.map(photo => photo.src.split("/").pop())).sort()).toEqual(files);
  expect(Object.keys(foodImageCredits).sort()).toEqual(["pappu"]);
  for (const item of foodItems) {
    expect(item.images.length).toBeGreaterThan(0);
    for (const photo of item.images) expect(photo.alt.length).toBeGreaterThan(item.name.length);
  }
  expect(foodItems.find(item => item.id === "vegetable-curry")?.images.map(photo => photo.src))
    .toEqual(["vegetable-curry", "vegetable-curry-brinjal", "vegetable-curry-okra"].map(id => `/images/food/${id}.webp`));
  for (const photo of Object.values(foodImageCredits)) {
    if (!photo) throw new Error("Missing credit");
    expect(photo.title.trim()).toBeTruthy();
    expect(photo.author.trim()).toBeTruthy();
    expect(photo.source).toMatch(/^https:/);
    expect(photo.license.url).toMatch(/^https:/);
  }
});

it.each([
  [mensPg, 17.4477963, 78.3599159, "https://maps.app.goo.gl/uUWoWhMeiKNGvLKB9"],
  [womensPg, 17.4466223, 78.3595812, "https://maps.app.goo.gl/ryiVutSgNq4eaNxu6"],
] as const)("keeps directions, amenities and structured data aligned for $slug", (pg, latitude, longitude, expectedMap) => {
  const schema = lodging(pg);
  expect(schema.geo).toMatchObject({ latitude, longitude });
  expect(schema.hasMap).toBe(pg.googleMapsUrl);
  expect(pg.googleMapsUrl).toBe(directionsLink(pg));
  expect(pg.googleMapsUrl).toBe(expectedMap);
  const names = schema.amenityFeature.map(item => item.name);
  expect(names).toEqual(["Wi-Fi", "Power backup", "Room cleaning", "Water supply", "CCTV",
    "Bike parking", "Dhobi", "Washing machines", "Tasty food", "AC and non-AC rooms"]);
  expect(chat.commonAmenities).toBe(names.join(", ") + ".");
});

it("replaces removed Women's room gallery entries and keeps room-wardrobes on hold", () => {
  expect(mensPg.roomPhotos["2 sharing"]?.confirmed).toBe(false);
  expect(womensPg.gallery.find(photo => photo.src.includes("room-wardrobes"))?.hold).toBe(true);
  expect(womensPg.gallery.some(photo => photo.src.includes("room-three-cots"))).toBe(false);
  expect(womensPg.gallery.some(photo => photo.src.includes("room-double-bed"))).toBe(false);
  expect(womensPg.gallery.filter(photo => photo.src.startsWith("/images/womens/room-"))).toHaveLength(8);
  for (const old of ["mens-room-two-cots", "mens-room-grey-mattresses", "mens-room-beds-tv", "mens-room-bed-mirror-1"]) {
    expect(mensPg.gallery.some(photo => photo.src.includes(old))).toBe(false);
  }
  expect(mensPg.gallery.filter(photo => photo.src.startsWith("/images/mens/room-"))).toHaveLength(8);
});
