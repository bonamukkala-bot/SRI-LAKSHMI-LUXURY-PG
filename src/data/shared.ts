import type { Pg, RoomType } from "@/lib/types";
import { money } from "./pg";

export type HostelPg = Pg & {
  streetAddress?: string;
  rentsConfirmed?: boolean;
  addressConfirmed: boolean;
  displayName: string;
  secondaryPhone: string;
};

export const deposit = 3000;
export const maintenance = 1000;
export const room = (sharing: RoomType["sharing"], monthlyRent: number): RoomType => ({
  sharing, monthlyRent, securityDeposit: deposit,
  // Per client note: AC costs 1500 extra. TODO: confirm the listed rents are non-AC rates
  acExtra: 1500,
});

export const amenities: Pg["amenities"] = [
  { name: "Free Wi-Fi", description: "Wi-Fi is free for residents.", icon: "Wifi" },
  { name: "Power Backup", description: "Power backup is available.", icon: "Zap" },
  { name: "Daily Room Cleaning", description: "Rooms are cleaned every day.", icon: "Brush" },
  { name: "Bike Parking", description: "Parking is available for bikes.", icon: "Motorbike" },
  { name: "Dhobi Service", description: "A dhobi service is available for laundry.", icon: "Shirt" },
  { name: "Washing Machine", description: "Residents can use a washing machine.", icon: "WashingMachine" },
  { name: "CCTV", description: "The hostel has CCTV surveillance.", icon: "Cctv" },
  { name: "Home-style Food", description: "South and North Indian food is served.", icon: "Utensils" },
];

// TODO: confirm with client — distance from each hostel to DLF Cyber City.
export const landmarks = [{ name: "DLF Cyber City", type: "Landmark" }];

export const terms = {
  deposit: `The security deposit is ${money(deposit)}.`,
  // TODO: confirm with client — monthly or one-time maintenance charge.
  maintenance: `The maintenance charge is ${money(maintenance)}. Please confirm the payment frequency with the owner.`,
  // TODO: confirm with client — advance amount.
  advance: "An advance payment is required. Please confirm the amount with the owner.",
  notice: "Inform the hostel 15 days before vacating.",
  electricity: "Electricity is prepaid and is not included in rent. Residents recharge their own meter through the app.",
};

export const policies: Pg["rules"] = [
  { title: "Security deposit", description: terms.deposit },
  { title: "Maintenance", description: terms.maintenance },
  { title: "Advance", description: terms.advance },
  { title: "Notice period", description: terms.notice },
  { title: "Electricity", description: terms.electricity },
];
