/**
 * Sample listings. EVERYTHING here is illustrative: prices, sizes, availability and descriptions.
 * Rent prices are per year. Locations are neighbourhoods only, never exact addresses.
 */
import type { ImageFocus } from "@/components/ui/CroppedImage";

export type ListingType = "sale" | "rent";
export type PropertyType = "House" | "Villa" | "Apartment" | "Penthouse";

export type PropertyImage = { src: string; alt: string; caption: string; focus?: ImageFocus };

export type Property = {
  id: string;
  reference: string;
  slug: string;
  title: string;
  location: string;
  propertyType: PropertyType;
  listingType: ListingType;
  /** Naira. For rent, the price per year. */
  price: number;
  bedrooms: number;
  bathrooms: number;
  toilets: number;
  parking: number;
  /** Square metres. */
  area: number;
  /** ISO date; used for the "Newest" sort. Fictional. */
  listedOn: string;
  summary: string;
  description: string;
  features: string[];
  amenities: string[];
  images: PropertyImage[];
  agentId: string;
  featured: boolean;
};

const IMG = "/images";

export const properties: Property[] = [
  {
    id: "p1",
    reference: "AUR-1001",
    slug: "the-aurelia-residence",
    title: "The Aurelia Residence",
    location: "Banana Island",
    propertyType: "House",
    listingType: "sale",
    price: 4_800_000_000,
    bedrooms: 6,
    bathrooms: 7,
    toilets: 8,
    parking: 6,
    area: 1100,
    listedOn: "2026-10-18",
    summary: "A waterfront house with an infinity pool and private jetty.",
    description:
      "An illustrative waterfront residence set on the lagoon edge. Double-height glazing opens the living areas to a terrace, an infinity pool and a private jetty. Bedrooms are arranged for privacy, with a self-contained guest wing.",
    features: ["Double-height living room", "Infinity pool", "Private jetty", "Guest wing", "Home cinema", "Landscaped gardens"],
    amenities: ["24-hour security", "Standby power", "Water treatment", "Smart-home wiring", "Staff quarters"],
    agentId: "agent-amara",
    featured: true,
    images: [
      { src: `${IMG}/aurelia-residence.jpg`, alt: "A modern waterfront house at sunset with an infinity pool, palm trees and a yacht moored at a private jetty.", caption: "Waterfront elevation" },
      { src: `${IMG}/aurelia-residence.jpg`, alt: "Detail of the infinity pool and sun loungers beside the house.", caption: "Infinity pool", focus: { x: 68, y: 72, zoom: 1.7 } },
      { src: `${IMG}/aurelia-residence.jpg`, alt: "Detail of a yacht moored at the private jetty at sunset.", caption: "Private jetty", focus: { x: 18, y: 60, zoom: 1.9 } },
    ],
  },
  {
    id: "p2",
    reference: "AUR-1002",
    slug: "the-ivory-penthouse",
    title: "The Ivory Penthouse",
    location: "Victoria Island",
    propertyType: "Penthouse",
    listingType: "sale",
    price: 1_950_000_000,
    bedrooms: 4,
    bathrooms: 5,
    toilets: 6,
    parking: 3,
    area: 420,
    listedOn: "2026-11-02",
    summary: "A high-floor penthouse with a wraparound terrace and lagoon views.",
    description:
      "An illustrative penthouse on a high floor, with floor-to-ceiling glass, a wraparound terrace and open views across the water and the skyline at dusk. The living and dining spaces flow onto the terrace.",
    features: ["Wraparound terrace", "Floor-to-ceiling glazing", "Marble feature wall", "Open-plan living and dining", "Private lift lobby"],
    amenities: ["Concierge", "Residents' gym", "Standby power", "Secure parking", "CCTV"],
    agentId: "agent-tunde",
    featured: true,
    images: [
      { src: `${IMG}/ivory-penthouse.jpg`, alt: "A high-rise penthouse with a glass terrace at dusk, overlooking a lagoon and a city skyline.", caption: "Penthouse at dusk" },
      { src: `${IMG}/ivory-penthouse.jpg`, alt: "Detail of the skyline and water viewed from the terrace.", caption: "Skyline view", focus: { x: 14, y: 72, zoom: 1.8 } },
      { src: `${IMG}/ivory-penthouse.jpg`, alt: "Detail of the terrace lounge and the living room behind glass.", caption: "Terrace and living room", focus: { x: 82, y: 66, zoom: 1.7 } },
    ],
  },
  {
    id: "p3",
    reference: "AUR-1003",
    slug: "the-solace-villa",
    title: "The Solace Villa",
    location: "Ikoyi",
    propertyType: "Villa",
    listingType: "sale",
    price: 2_650_000_000,
    bedrooms: 5,
    bathrooms: 5,
    toilets: 6,
    parking: 4,
    area: 780,
    listedOn: "2026-09-25",
    summary: "A garden villa with a pool and an outdoor dining pavilion.",
    description:
      "An illustrative contemporary villa arranged around a garden and a pool. A covered pavilion provides outdoor dining, and sliding glass walls connect the main living room to the terrace.",
    features: ["Private pool", "Outdoor dining pavilion", "Sliding glass walls", "Landscaped garden", "Study"],
    amenities: ["24-hour security", "Standby power", "Borehole and water treatment", "Staff quarters"],
    agentId: "agent-amara",
    featured: true,
    images: [
      { src: `${IMG}/solace-villa.jpg`, alt: "A contemporary villa at dusk with a lit swimming pool, lawn, sun loungers and an outdoor dining pavilion.", caption: "Garden and pool" },
      { src: `${IMG}/solace-villa.jpg`, alt: "Detail of the swimming pool and sun loungers.", caption: "Pool terrace", focus: { x: 40, y: 78, zoom: 1.6 } },
      { src: `${IMG}/solace-villa.jpg`, alt: "Detail of the living room seen through sliding glass walls.", caption: "Living room", focus: { x: 60, y: 52, zoom: 1.9 } },
    ],
  },
  {
    id: "p4",
    reference: "AUR-1004",
    slug: "the-meridian-apartment",
    title: "The Meridian Apartment",
    location: "Lekki Phase 1",
    propertyType: "Apartment",
    listingType: "rent",
    price: 18_000_000,
    bedrooms: 3,
    bathrooms: 3,
    toilets: 4,
    parking: 2,
    area: 210,
    listedOn: "2026-10-30",
    summary: "A three-bedroom apartment with a glass balcony in a low-rise block.",
    description:
      "An illustrative three-bedroom apartment in a low-rise residential block, with a glass-fronted balcony, an open living area and secure covered parking. Offered for rent, priced per year.",
    features: ["Glass balcony", "Open-plan living", "Fitted kitchen", "Built-in wardrobes"],
    amenities: ["Gated parking", "Standby power", "CCTV", "Lift access", "Water treatment"],
    agentId: "agent-zainab",
    featured: false,
    images: [
      { src: `${IMG}/meridian-apartment.jpg`, alt: "A low-rise apartment block at dusk with lit glass balconies, planters and a landscaped entrance.", caption: "Building entrance" },
      { src: `${IMG}/meridian-apartment.jpg`, alt: "Detail of the lit glass balconies.", caption: "Balconies", focus: { x: 66, y: 28, zoom: 1.6 } },
      { src: `${IMG}/meridian-apartment.jpg`, alt: "Detail of the building lobby entrance.", caption: "Lobby entrance", focus: { x: 72, y: 78, zoom: 1.7 } },
    ],
  },
  {
    id: "p5",
    reference: "AUR-1005",
    slug: "the-crest-house",
    title: "The Crest House",
    location: "Ikoyi",
    propertyType: "House",
    listingType: "rent",
    price: 65_000_000,
    bedrooms: 4,
    bathrooms: 4,
    toilets: 5,
    parking: 3,
    area: 520,
    listedOn: "2026-10-05",
    summary: "A gated townhouse with a first-floor terrace and a timber entrance.",
    description:
      "An illustrative gated townhouse with timber and stone detailing, a first-floor terrace and a private entrance courtyard. Offered for rent, priced per year.",
    features: ["Gated entrance", "First-floor terrace", "Double-height entrance hall", "Fitted kitchen"],
    amenities: ["Security gate", "Standby power", "Water treatment", "Staff quarters"],
    agentId: "agent-amara",
    featured: false,
    images: [
      { src: `${IMG}/crest-house.jpg`, alt: "A modern two-storey house at dusk with a slatted gate, glass balcony and a timber front door.", caption: "Street frontage" },
      { src: `${IMG}/crest-house.jpg`, alt: "Detail of the slatted entrance gate and stone sign wall.", caption: "Entrance gate", focus: { x: 22, y: 74, zoom: 1.6 } },
      { src: `${IMG}/crest-house.jpg`, alt: "Detail of the first-floor glass balcony and living room.", caption: "Terrace", focus: { x: 56, y: 36, zoom: 1.7 } },
    ],
  },
  {
    id: "p6",
    reference: "AUR-1006",
    slug: "the-azure-residence",
    title: "The Azure Residence",
    location: "Eko Atlantic",
    propertyType: "Apartment",
    listingType: "sale",
    price: 1_250_000_000,
    bedrooms: 3,
    bathrooms: 4,
    toilets: 4,
    parking: 2,
    area: 260,
    listedOn: "2026-11-10",
    summary: "A waterfront tower apartment with curved balconies and ocean outlook.",
    description:
      "An illustrative apartment in a waterfront tower with curved glass balconies and an outlook across the water. A landscaped promenade runs along the building's edge.",
    features: ["Curved glass balconies", "Ocean outlook", "Open-plan living", "Waterfront promenade"],
    amenities: ["Concierge", "Residents' pool", "Gym", "Standby power", "Secure parking"],
    agentId: "agent-tunde",
    featured: true,
    images: [
      { src: `${IMG}/azure-residence.jpg`, alt: "A waterfront residential tower with curved glass balconies at sunset, beside a landscaped promenade and the sea.", caption: "Tower and promenade" },
      { src: `${IMG}/azure-residence.jpg`, alt: "Detail of the sea and a distant city skyline at sunset.", caption: "Sea view", focus: { x: 16, y: 56, zoom: 1.7 } },
      { src: `${IMG}/azure-residence.jpg`, alt: "Detail of the curved glass balconies.", caption: "Balconies", focus: { x: 84, y: 30, zoom: 1.6 } },
    ],
  },
  {
    id: "p7",
    reference: "AUR-1007",
    slug: "the-grandview-estate",
    title: "The Grandview Estate",
    location: "Lekki",
    propertyType: "House",
    listingType: "sale",
    price: 1_750_000_000,
    bedrooms: 5,
    bathrooms: 6,
    toilets: 7,
    parking: 6,
    area: 900,
    listedOn: "2026-08-14",
    summary: "A gated estate house with a circular driveway and covered parking.",
    description:
      "An illustrative estate house behind a circular driveway, with a double-height entrance, stone-clad columns and a covered carport. Gardens frame the approach.",
    features: ["Circular driveway", "Double-height entrance", "Carport", "Landscaped gardens", "Upper-floor terrace"],
    amenities: ["24-hour security", "Standby power", "Borehole", "Staff quarters"],
    agentId: "agent-zainab",
    featured: true,
    images: [
      { src: `${IMG}/grandview-estate.jpg`, alt: "A large two-storey house at dusk with stone columns, a circular paved driveway, lamps and landscaped gardens.", caption: "Estate approach" },
      { src: `${IMG}/grandview-estate.jpg`, alt: "Detail of the double-height entrance with timber doors.", caption: "Entrance", focus: { x: 58, y: 44, zoom: 1.6 } },
      { src: `${IMG}/grandview-estate.jpg`, alt: "Detail of the paved circular driveway and garden lighting.", caption: "Driveway and gardens", focus: { x: 34, y: 84, zoom: 1.5 } },
    ],
  },
  {
    id: "p8",
    reference: "AUR-1008",
    slug: "the-opal-residence",
    title: "The Opal Residence",
    location: "Victoria Island",
    propertyType: "Apartment",
    listingType: "rent",
    price: 35_000_000,
    bedrooms: 3,
    bathrooms: 3,
    toilets: 4,
    parking: 2,
    area: 230,
    listedOn: "2026-09-08",
    summary: "A balconied apartment in a lit, landscaped residence with valet parking.",
    description:
      "An illustrative apartment in a mid-rise residence with a pale facade, glass balconies and a landscaped, lit entrance court. Offered for rent, priced per year.",
    features: ["Glass balcony", "Open-plan living", "Fitted kitchen", "Landscaped entrance court"],
    amenities: ["Concierge", "Gated parking", "Standby power", "CCTV", "Lift access"],
    agentId: "agent-tunde",
    featured: false,
    images: [
      { src: `${IMG}/opal-residence.jpg`, alt: "A mid-rise apartment building at dusk with glass balconies, warm lighting, palm trees and a landscaped entrance.", caption: "Residence entrance" },
      { src: `${IMG}/opal-residence.jpg`, alt: "Detail of the lit glass balconies.", caption: "Balconies", focus: { x: 66, y: 28, zoom: 1.6 } },
      { src: `${IMG}/opal-residence.jpg`, alt: "Detail of the building entrance and landscaped court.", caption: "Entrance court", focus: { x: 68, y: 82, zoom: 1.6 } },
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}
export function propertiesForAgent(agentId: string): Property[] {
  return properties.filter((p) => p.agentId === agentId);
}
export const locations = [...new Set(properties.map((p) => p.location))].sort();
export const propertyTypes: PropertyType[] = ["House", "Villa", "Apartment", "Penthouse"];
