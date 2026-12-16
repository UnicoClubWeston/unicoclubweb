export const SITE = {
  name: "UnicoClub",
  domain: "unico.club",
  url: "https://unico.club",
} as const;

export const ADDRESS = {
  street: "2955 West Corporate Lakes Boulevard, Suite 200",
  city: "Weston",
  region: "FL",
  postalCode: "33331",
  country: "US",
  line1: "2955 West Corporate Lakes Boulevard, Suite 200",
  line2: "2955 West Corporate Lakes Boulevard, Suite 200, Weston, FL, 33331",
  embedUrl:
    "https://www.google.com/maps?q=26.080634,-80.370440&z=17&output=embed",
  shareUrl:
    "https://www.google.com/maps/search/?api=1&query=26.080634%2C-80.370440",
} as const;

export const HOURS_DISPLAY: { day: string; hours: string | null }[] = [
  { day: "Monday",    hours: "7:00 AM – 11:30 PM" },
  { day: "Tuesday",   hours: "7:00 AM – 11:30 PM" },
  { day: "Wednesday", hours: "7:00 AM – 11:30 PM" },
  { day: "Thursday",  hours: "7:00 AM – 11:30 PM" },
  { day: "Friday",    hours: "7:00 AM – 11:30 PM" },
  { day: "Saturday",  hours: "8:00 AM – 8:00 PM" },
  { day: "Sunday",    hours: "8:00 AM – 8:00 PM" },
];

export const HOURS_SCHEMA = [
  {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "23:30",
  },
  {
    dayOfWeek: ["Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
];

export const HOURS_SUMMARY = "Mon–Fri 7am–11:30pm · Sat–Sun 8am–8pm";

export const CONTACT = {
  phoneDisplay: "+1 (786) 767-1070",   // commercial — main public number
  phoneTel:     "+17867671070",
  email:        "info@unico.club" as string | null,
} as const;

export const PLAYTOMIC = {
  club:         process.env.NEXT_PUBLIC_PLAYTOMIC_CLUB         ?? "#",
  reservations: process.env.NEXT_PUBLIC_PLAYTOMIC_RESERVATIONS ?? "#",
  classes:      process.env.NEXT_PUBLIC_PLAYTOMIC_CLASSES      ?? "#",
  memberships:  process.env.NEXT_PUBLIC_PLAYTOMIC_MEMBERSHIPS  ?? "#",
  clubPage:     "https://playtomic.com/clubs/unico",
  embed:        "https://playtomic.com/clubs/unico/embed",
  membershipClub:       process.env.NEXT_PUBLIC_PLAYTOMIC_MEMBERSHIP_CLUB       ?? "#",
  membershipPadel:      process.env.NEXT_PUBLIC_PLAYTOMIC_MEMBERSHIP_PADEL      ?? "#",
  membershipPickleball: process.env.NEXT_PUBLIC_PLAYTOMIC_MEMBERSHIP_PICKLEBALL ?? "#",
} as const;

export const SOCIALS = {
  instagram: {
    handle: "@unicoclubweston",
    url:    "https://instagram.com/unicoclubweston",
  },
  whatsappCommercial: {
    display: "+1 (786) 767-1070",
    url:     "https://wa.me/17867671070",
  },
  whatsappReservations: {
    url:     "https://wa.me/17867671070?text=I'd%20like%20to%20book%20a%20court%20at%20UnicoClub",
  },
} as const;

export const INTEREST_OPTIONS = ["Padel", "Pickleball", "Gym", "Memberships"] as const;
