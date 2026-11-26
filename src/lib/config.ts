/**
 * One place for every invented detail about AUREL ESTATES.
 * AUREL is a FICTIONAL agency built as a KOVA Technologies demonstration.
 */
export const siteConfig = {
  name: "AUREL ESTATES",
  short: "AUREL",
  tagline: "Exceptional Properties. Distinctive Living.",
  description:
    "AUREL ESTATES is a fictional luxury real estate agency in Lagos, created by KOVA Technologies as a website demonstration. Explore sample listings, search, favourites and a mortgage calculator.",
  kova: { name: "KOVA Technologies", url: "https://kova-agency-beta.vercel.app" },
  /** Demo WhatsApp line: KOVA's own number, NOT an agency. Digits only, international format. */
  whatsapp: { number: "2347059876929", display: "+234 705 987 6929" },
  address: { lines: ["Demonstration office", "Victoria Island, Lagos, Nigeria"], mapQuery: "Victoria Island, Lagos, Nigeria" },
} as const;

export const openingHours = [
  { days: "Monday – Friday", hours: "09:00 – 18:00" },
  { days: "Saturday", hours: "10:00 – 15:00" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const disclosure = {
  full: "AUREL ESTATES is a fictional agency created for demonstration purposes. All properties, prices, availability, agents and contact details are illustrative. It holds no licences, verifies no titles and does not represent a live business.",
  images: "Images are illustrative and AI-generated. They do not show real properties.",
  listings: "Listings, prices and availability are illustrative and not available for purchase or rent.",
  contact: "Office address, phone, WhatsApp number, map area and opening hours are demonstration placeholders. This is not an active agency line.",
  whatsapp: "Demo enquiry: this opens WhatsApp with a pre-filled message to a KOVA demo number. Nothing is sent until you press send, and no enquiry is received by a real agency.",
  viewing: "This is a viewing request, not a confirmed appointment. In this demo it only prepares a WhatsApp message to a KOVA demo number; nothing is booked.",
  mortgage: "Illustrative estimate only; not a mortgage offer, financial advice or lending decision.",
  map: "Approximate neighbourhood area only. No exact property address is shown.",
} as const;

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "Agents", href: "/agents" },
  { name: "Mortgage", href: "/mortgage" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;
