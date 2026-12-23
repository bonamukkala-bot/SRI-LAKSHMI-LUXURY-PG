import { expect, it } from "vitest";
import { enquiryHostels, roomCharges } from "@/data/enquiry";
import { hostelToday, prepareEnquiry } from "./enquiry";

const today = "2026-12-21";
const valid = {
  hostel: "mens", name: "Test Visitor", room: "2 sharing",
  ac: "Non-AC", date: today, message: "Food & AC? + details",
};

it("allows an unspecified AC preference", () => {
  const result = prepareEnquiry({ ...valid, ac: "" }, today);
  const text = new URL(result.url!).searchParams.get("text");
  expect(text).toContain(valid.message);
  expect(text).not.toContain("AC preference:");
});

it.each(["", "2026-12-20", "2027-02-29", "invalid"])("rejects date %s", date => {
  expect(prepareEnquiry({ ...valid, date }, today).errors.date).toBeTruthy();
});

it("uses the hostel calendar day", () => {
  expect(hostelToday(new Date("2026-12-20T18:30:00Z"))).toBe(today);
});

it("rejects missing selections, blank names and stale rooms", () => {
  expect(prepareEnquiry({ ...valid, hostel: "", name: "  " }, today).errors)
    .toMatchObject({ hostel: expect.any(String), name: expect.any(String), room: expect.any(String) });
  expect(prepareEnquiry({ ...valid, room: "1 sharing" }, today).url).toBeUndefined();
});

for (const pg of enquiryHostels) {
  it.each(pg.rooms)(pg.name + " $sharing uses the selected room and owner", room => {
    const result = prepareEnquiry({ ...valid, hostel: pg.id, room: room.sharing, message: "" }, today);
    const url = new URL(result.url!);
    expect(url.origin + url.pathname).toBe("https://wa.me/" + pg.whatsapp.slice(1));
    const text = url.searchParams.get("text")!;
    expect(text).toContain(pg.name);
    expect(text).toContain(room.sharing);
    for (const [label, value] of roomCharges(room)) expect(text).toContain(label + ": " + value);
    expect(text).toContain("Electricity is not included");
    expect(text).not.toMatch(/total|Message:/i);
  });
}
