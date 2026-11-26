import type { ListingType, Property } from "@/data/properties";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc";

export type Filters = {
  location: string;
  listingType: "" | ListingType;
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
};

export const emptyFilters: Filters = {
  location: "",
  listingType: "",
  propertyType: "",
  minPrice: "",
  maxPrice: "",
  bedrooms: "",
  bathrooms: "",
};

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/** Price bands depend on whether the visitor is buying or renting, because rents are per year. */
export const priceBands: Record<ListingType, number[]> = {
  sale: [500_000_000, 1_000_000_000, 1_500_000_000, 2_000_000_000, 3_000_000_000, 5_000_000_000],
  rent: [10_000_000, 20_000_000, 35_000_000, 50_000_000, 65_000_000, 80_000_000],
};

export function filterProperties(list: Property[], f: Filters): Property[] {
  const min = f.minPrice ? Number(f.minPrice) : null;
  const max = f.maxPrice ? Number(f.maxPrice) : null;
  const beds = f.bedrooms ? Number(f.bedrooms) : 0;
  const baths = f.bathrooms ? Number(f.bathrooms) : 0;
  return list.filter((p) => {
    if (f.location && p.location !== f.location) return false;
    if (f.listingType && p.listingType !== f.listingType) return false;
    if (f.propertyType && p.propertyType !== f.propertyType) return false;
    if (min !== null && p.price < min) return false;
    if (max !== null && p.price > max) return false;
    if (p.bedrooms < beds) return false;
    if (p.bathrooms < baths) return false;
    return true;
  });
}

/**
 * Sorts a copy of the list. Sale prices and yearly rents are different units, so price sorting
 * keeps sale listings before rentals and sorts by price within each group.
 */
export function sortProperties(list: Property[], sort: SortKey): Property[] {
  const copy = [...list];
  const byNewest = (a: Property, b: Property) => b.listedOn.localeCompare(a.listedOn);
  const group = (p: Property) => (p.listingType === "sale" ? 0 : 1);
  switch (sort) {
    case "newest":
      return copy.sort(byNewest);
    case "price-asc":
      return copy.sort((a, b) => group(a) - group(b) || a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => group(a) - group(b) || b.price - a.price);
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b));
  }
}

export function hasActiveFilters(f: Filters): boolean {
  return (Object.keys(f) as (keyof Filters)[]).some((k) => f[k] !== "");
}
