import { cctv, water } from "./amenities";
import { dishesFor, mealLabels } from "./food";
const primaryPhone = "+919700066105";
const womensStreet = "Plot No. 208, APHB Colony, Near DLF, Cyber City, Gachibowli";

export const site = {
  hostelName: "Sri Lakshmi Hostels",
  addressPending: "Hyderabad · Call to confirm the address.",
  residents: "Working professionals and students",
  // TODO: client to confirm — production domain for NEXT_PUBLIC_SITE_URL.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com").replace(/\/+$/, ""),
  // TODO: client to confirm — official social links, if any.
  socialLinks: [] as string[],
  logoSubtitle: "MEN'S & WOMEN'S HOSTELS",
  homeLabel: "Sri Lakshmi Hostels home",
  shortName: "Sri Lakshmi",
  whyChooseUs: [
    { icon: cctv.icon, title: cctv.name, description: cctv.description },
    { icon: water.icon, title: water.name, description: water.description },
    { icon: "Wifi", title: "Wi-Fi", description: "Available at both hostels." },
    { icon: "Motorbike", title: "Bike parking", description: "Available at both hostels." },
    { icon: "Brush", title: "Room cleaning", description: "Available at both hostels." },
    { icon: "Utensils", title: "Tasty food", description: "Breakfast, lunch and dinner." },
    { icon: "Zap", title: "Power backup", description: "Available at both hostels." },
    { icon: "MapPin", title: "Nearby landmark", description: "DLF Cyber City." },
  ],
  dayInLife: (["breakfast", "lunch", "dinner"] as const).map(meal => ({
    time: mealLabels[meal], label: dishesFor(meal),
  })),
  name: "Sri Lakshmi PGs",
  tagline: "Hostels for working professionals and students",
  phone: primaryPhone,
  whatsapp: primaryPhone,
  message: "Hi, I'd like to know about room availability at Sri Lakshmi PGs.",
  // TODO: client to confirm — email address
  email: "",
  properties: [
    {
      name: "Sri Lakshmi Men's Hostel",
      displayName: "Sri Lakshmi Men's Hostel (PG)",
      shortName: "Men's Hostel",
      chip: "Men's",
      whatsapp: primaryPhone,
      secondaryPhone: "+919494931990",
      openingDate: "2021-05-01",
      // TODO: client to confirm — exact men's street address
      address: "Near DLF Cyber City, Gachibowli, Hyderabad",
      latitude: 17.447819,
      longitude: 78.3599678,
      href: "/mens-pg/",
      theme: "mens",
    },
    {
      name: "Sri Lakshmi Women's Hostel",
      displayName: "Sri Lakshmi Women's Hostel (PG)",
      shortName: "Women's Hostel",
      chip: "Women's",
      whatsapp: primaryPhone,
      secondaryPhone: "+918500792763",
      openingDate: "2026-12-01",
      streetAddress: womensStreet,
      address: `${womensStreet}, Hyderabad 500032`,
      latitude: 17.4468629,
      longitude: 78.360022,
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
