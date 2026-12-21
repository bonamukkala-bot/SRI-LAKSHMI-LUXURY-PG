import { mensPg } from "./mens-pg";
import { womensPg } from "./womens-pg";
import { money } from "./pg";
import { maintenance, terms } from "./shared";
import type { RoomType } from "@/lib/types";

export const enquiryHostels = [mensPg, womensPg].map(pg => ({
  id: pg.theme, name: pg.name, whatsapp: pg.whatsapp,
  rooms: pg.roomTypes.map(({ sharing, monthlyRent, securityDeposit }) => ({
    sharing, monthlyRent, securityDeposit,
  })),
}));

export const enquiryCopy = {
  title: "Enquire", emphasis: "Now",
  intro: "Tell us what you're looking for and check availability on WhatsApp.",
  labels: {
    hostel: "Hostel", name: "Name", phone: "Phone", room: "Room type",
    ac: "AC preference", date: "Preferred move-in date", message: "Message",
  },
  optional: "optional",
  choose: "Select a hostel", chooseRoom: "Select a room", first: "Choose a hostel first",
  name: "Your full name", phone: "10-digit mobile number",
  message: "Ask about AC availability, food or anything else...",
  preferences: ["Either", "AC", "Non-AC"],
  submit: "Send Enquiry via WhatsApp",
  note: "Review your message in WhatsApp before sending.",
  errors: {
    hostel: "Select a hostel.", name: "Enter your name.",
    phone: "Enter a 10-digit mobile number starting with 6 to 9, with or without +91.",
    room: "Select a room at this hostel.", date: "Choose today or a future date.",
  },
};

export function roomCharges(room: Pick<RoomType, "monthlyRent" | "securityDeposit">) {
  return [
    ["Monthly rent", money(room.monthlyRent)],
    ["Deposit", money(room.securityDeposit)],
    ["Maintenance", money(maintenance)],
    ["Advance", "Ask owner"],
  ] as const;
}

export const enquiryElectricity = terms.electricity;
