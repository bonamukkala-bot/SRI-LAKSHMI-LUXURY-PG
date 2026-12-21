import { enquiryCopy, enquiryHostels, enquiryElectricity, roomCharges } from "@/data/enquiry";
import { whatsappLink } from "./links";

export type Enquiry = Record<keyof typeof enquiryCopy.labels, string>;
export type Errors = Partial<Record<keyof Enquiry, string>>;

export function hostelToday(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

export function prepareEnquiry(values: Enquiry, today = hostelToday()) {
  const errors: Errors = {};
  const copy = enquiryCopy.errors;
  const hostel = enquiryHostels.find(pg => pg.id === values.hostel);
  const room = hostel?.rooms.find(r => r.sharing === values.room);
  const phone = values.phone.trim().replace(/[\s-]/g, "");
  const date = new Date(values.date + "T00:00:00Z");

  if (!hostel) errors.hostel = copy.hostel;
  if (!values.name.trim()) errors.name = copy.name;
  if (!/^(?:\+91)?[6-9]\d{9}$/.test(phone)) errors.phone = copy.phone;
  if (!room) errors.room = copy.room;
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== values.date || values.date < today) {
    errors.date = copy.date;
  }
  if (!hostel || !room || Object.keys(errors).length) return { errors };

  const fields = enquiryCopy.labels;
  const details = [
    "*" + hostel.name + " | Room enquiry*",
    "",
    fields.name + ": " + values.name.trim(),
    fields.phone + ": +91" + phone.slice(-10),
    fields.room + ": " + room.sharing,
    fields.ac + ": " + values.ac,
    fields.date + ": " + date.toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" }),
    "",
    ...roomCharges(room).map(([label, price]) => label + ": " + price),
    enquiryElectricity,
  ];
  if (values.message.trim()) details.push("", fields.message + ": " + values.message.trim());
  return { errors, url: whatsappLink(details.join("\n"), hostel.whatsapp) };
}
