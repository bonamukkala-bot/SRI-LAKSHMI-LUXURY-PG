import { dishesFor, mealLabels } from "./food";
const primaryPhone = "+919700066105";
const womensStreet = "Plot No. 208, APHB Colony, Near DLF, Cyber City, Gachibowli";

export const showAcExtra = false;

export const site = {
  showAcExtra,
  addressPending: "Hyderabad · Call to confirm the address.",
  residents: "Working professionals and students",
  // TODO: confirm with client — production domain for NEXT_PUBLIC_SITE_URL.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com").replace(/\/+$/, ""),
  // TODO: confirm with client — official social links, if any.
  socialLinks: [] as string[],
  monogram: "SL",
  shortName: "Sri Lakshmi",
  whyChooseUs: [
    { icon: "Wifi", title: "Free Wi-Fi", description: "Available at both hostels." },
    { icon: "ShieldCheck", title: "CCTV", description: "Both hostels have CCTV." },
    { icon: "Brush", title: "Daily room cleaning", description: "Rooms are cleaned every day." },
    { icon: "Utensils", title: "Home-style food", description: "South and North Indian meals." },
    { icon: "Zap", title: "Power backup", description: "Available at both hostels." },
    { icon: "MapPin", title: "Nearby landmark", description: "DLF Cyber City." },
  ],
  dayInLife: (["breakfast", "lunch", "dinner"] as const).map(meal => ({
    time: mealLabels[meal], label: dishesFor(meal),
  })),
  name: "Sri Lakshmi PGs",
  tagline: "Hostels for working professionals and students",
  phone: primaryPhone,
  // TODO: confirm with client — WhatsApp number
  whatsapp: primaryPhone,
  message: "Hi, I'd like to know about room availability at Sri Lakshmi PGs.",
  // TODO: confirm with client — email address
  email: "",
  properties: [
    {
      name: "Sri Lakshmi Men's Hostel",
      displayName: "Sri Lakshmi Men's Hostel (PG)",
      shortName: "Men's PG",
      secondaryPhone: "+919494931990",
      openingDate: "2021-05-01",
      // TODO: confirm with client — full men's address, area and PIN code
      address: "Near DLF Cyber City, Gachibowli, Hyderabad",
      latitude: 17.447819,
      longitude: 78.3599678,
      href: "/mens-pg/",
      theme: "mens",
    },
    {
      name: "Sri Lakshmi Women's Hostel",
      displayName: "Sri Lakshmi Women's Hostel (PG)",
      shortName: "Women's PG",
      secondaryPhone: "+918500792763",
      openingDate: "2026-12-01",
      streetAddress: womensStreet,
      address: `${womensStreet}, Hyderabad 500032`,
      latitude: 17.4467586,
      longitude: 78.3600712,
      href: "/womens-pg/",
      theme: "womens",
    },
  ],
} as const;

export const navigation = [
  { name: "Home", href: "/" },
  ...site.properties.map(({ shortName: name, href }) => ({ name, href })),
  { name: "Gallery", href: "/gallery/" },
  { name: "FAQ", href: "/faq/" },
  { name: "About", href: "/about/" },
  { name: "Contact", href: "/contact/" },
];
