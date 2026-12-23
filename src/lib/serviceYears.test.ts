import { expect, it } from "vitest";
import { serviceYears } from "./serviceYears";

it("counts full years from midnight in Hyderabad on the anniversary", () => {
  expect(serviceYears("2021-05-01", new Date("2026-04-30T18:29:59Z"))).toBe(4);
  expect(serviceYears("2021-05-01", new Date("2026-04-30T18:30:00Z"))).toBe(5);
});
