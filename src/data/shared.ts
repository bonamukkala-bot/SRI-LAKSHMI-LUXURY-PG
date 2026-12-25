import type { Pg, RoomType } from "@/lib/types";
export { amenities } from "./amenities";
import { money } from "./pg";
import { roomMedia } from "./room-images";

export type HostelPg = Pg & {
  streetAddress?: string;
  rentsConfirmed?: boolean;
  addressConfirmed: boolean;
  displayName: string;
  secondaryPhone: string;
};

export const deposit = 3000;
export const maintenance = 1000;
export const room = (sharing: RoomType["sharing"], monthlyRent: number, withPhoto = true): RoomType => {
  const media = withPhoto ? roomMedia[sharing] : undefined;
  return {
    sharing,
    monthlyRent,
    securityDeposit: deposit,
    ...(media?.images?.length ? { images: media.images } : {}),
    ...(media?.alt ? { alt: media.alt } : {}),
    ...(media?.objectPosition ? { objectPosition: media.objectPosition } : {}),
    ...(media?.note ? { note: media.note } : {}),
  };
};

// TODO: client to confirm — distance from each hostel to DLF Cyber City.
export const landmarks = [{ name: "DLF Cyber City", type: "Landmark" }];

export const noticeDays = 15;
export const terms = {
  deposit: `The security deposit is ${money(deposit)}.`,
  // TODO: client to confirm — monthly or one-time maintenance charge.
  maintenance: `The maintenance charge is ${money(maintenance)}. Ask us on WhatsApp.`,
  // TODO: client to confirm — advance amount.
  advance: "An advance payment is required. Ask us on WhatsApp.",
  notice: `Residents need to inform us ${noticeDays} days before vacating.`,
  electricity: "Electricity is not included in rent. Residents recharge it themselves through an app.",
};

export const charges = [
  `Security deposit ${money(deposit)}`, `Maintenance ${money(maintenance)}`,
  "Advance applies", "Electricity recharged by you through an app",
  `${noticeDays} days’ notice before vacating`,
];

export const chargeTileCopy = {
  electricity: "Electricity",
  electricityValue: "Recharged by you through an app",
  beforeVacating: "Before vacating",
  noticeValue: `${noticeDays} days’ notice`,
};
