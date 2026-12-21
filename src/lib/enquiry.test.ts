import { expect, it } from "vitest";
import { enquiryHostels, roomCharges } from "@/data/enquiry";
import { hostelToday, prepareEnquiry } from "./enquiry";

const today = "2026-12-21";
const valid = {
  hostel: "mens", name: "Test Visitor", phone: "9876543210", room: "2 sharing",
  ac: "Non-AC", date: today, message: "Food & AC? + details",
};

it.each(["9876543210", "+919876543210", "+91 98765 43210"])("normalizes %s", phone => {
  const result = prepareEnquiry({ ...valid, phone }, today);
  const text = new URL(result.url!).searchParams.get("text");
  for (const value of [valid.name, "+919876543210", valid.ac, "21 December 2026", valid.message]) {
    expect(text).toContain(value);
  }
});

it.each(["", "1234567890", "987654321", "98765432100", "+449876543210", "98765abcd0"])("rejects %s", phone => {
  const result = prepareEnquiry({ ...valid, phone }, today);
  expect(result.errors.phone).toBeTruthy();
  expect(result.url).toBeUndefined();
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
