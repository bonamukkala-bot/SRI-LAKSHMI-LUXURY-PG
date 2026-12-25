const primaryPhone = "+919700066105";
const womensStreet = "Plot No. 208, APHB Colony, Near DLF Cyber City, Gachibowli";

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
      mapsUrl: "https://maps.app.goo.gl/uUWoWhMeiKNGvLKB9",
      latitude: 17.4477963,
      longitude: 78.3599159,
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
      mapsUrl: "https://maps.app.goo.gl/ryiVutSgNq4eaNxu6",
      latitude: 17.4466223,
      longitude: 78.3595812,
      href: "/womens-pg/",
      theme: "womens",
    },
  ],
} as const;

export const homeRibbons = {
  womens: {
    // Flip to false to remove the ribbon from the Women's card on the home page.
    enabled: true,
    label: "Now open: Women's Hostel",
  },
} as const;

export const navigation = [
  { name: "Home", href: "/" },
  ...site.properties.map(({ shortName: name, href }) => ({ name, href })),
  { name: "Gallery", href: "/gallery/" },
  { name: "FAQ", href: "/faq/" },
  { name: "About", href: "/about/" },
  { name: "Contact", href: "/contact/" },
];
