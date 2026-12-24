import { expect, it } from "vitest";
import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { water } from "./amenities";
import { translate } from "./language";
import { groupFacilities, whyContent, whyTiles } from "./why";

it("groups every listed amenity except water supply exactly once", () => {
  const men = mensPg.amenities;
  const women = womensPg.amenities;
  const names = new Set([...men, ...women].map(item => item.name));
  names.delete(water.name);
  const rows = groupFacilities(men, women).flatMap(group => group.rows);
  expect(rows.map(row => row.name).sort()).toEqual([...names].sort());
});

it("derives exclusive and shared badges from the supplied lists", () => {
  const [men, shared, women] = mensPg.amenities;
  const rows = groupFacilities([men, shared], [shared, women]).flatMap(group => group.rows);
  expect(Object.fromEntries(rows.map(row => [row.name, row.coverage]))).toEqual({
    [men.name]: "men", [shared.name]: "both", [women.name]: "women",
  });
});

it("localizes every label and facility in Telugu", () => {
  const { groups, heading, intro, unit, filters, badges } = whyContent(text => text);
  const strings = [heading, intro, unit, ...Object.values(filters), ...Object.values(badges),
    whyTiles.caption, whyTiles.location, whyTiles.directions, whyTiles.photo.alt,
    ...groups.flatMap(group => [group.title, ...group.rows.flatMap(row => [row.name, row.description])])];
  expect(strings.filter(text => translate(text) === text)).toEqual([]);
});
