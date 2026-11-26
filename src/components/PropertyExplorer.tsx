"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { locations, properties, propertyTypes } from "@/data/properties";
import { emptyFilters, filterProperties, hasActiveFilters, priceBands, sortOptions, sortProperties, type Filters, type SortKey } from "@/lib/search";
import { formatNairaShort } from "@/lib/format";
import { disclosure } from "@/lib/config";
import Field from "./ui/Field";
import PropertyCard from "./PropertyCard";

/** Reads starting filters from the address (the home page search sends them there). */
function initialFilters(params: URLSearchParams): Filters {
  const listing = params.get("listing");
  const location = params.get("location") ?? "";
  const ptype = params.get("ptype") ?? "";
  return {
    ...emptyFilters,
    listingType: listing === "sale" || listing === "rent" ? listing : "",
    location: locations.includes(location) ? location : "",
    propertyType: (propertyTypes as string[]).includes(ptype) ? ptype : "",
  };
}

export default function PropertyExplorer() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => initialFilters(params));
  const [sort, setSort] = useState<SortKey>("featured");

  const results = useMemo(() => sortProperties(filterProperties(properties, filters), sort), [filters, sort]);
  const bands = filters.listingType ? priceBands[filters.listingType] : null;

  const update = (name: keyof Filters, value: string) =>
    setFilters((current) => {
      const next = { ...current, [name]: value };
      // Sale prices and yearly rents are on different scales, so switching clears the price range.
      if (name === "listingType") {
        next.minPrice = "";
        next.maxPrice = "";
      }
      return next;
    });

  const minNum = filters.minPrice ? Number(filters.minPrice) : null;
  const maxNum = filters.maxPrice ? Number(filters.maxPrice) : null;
  const rangeInvalid = minNum !== null && maxNum !== null && minNum > maxNum;

  return (
    <div>
      <form
        onSubmit={(event) => event.preventDefault()}
        aria-label="Search and filter properties"
        className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Field id="f-location" label="Location">
          <select id="f-location" className="field" value={filters.location} onChange={(e) => update("location", e.target.value)}>
            <option value="">All locations</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </Field>
        <Field id="f-listing" label="Buy or rent">
          <select id="f-listing" className="field" value={filters.listingType} onChange={(e) => update("listingType", e.target.value)}>
            <option value="">Buy or rent</option>
            <option value="sale">For sale</option>
            <option value="rent">To rent</option>
          </select>
        </Field>
        <Field id="f-type" label="Property type">
          <select id="f-type" className="field" value={filters.propertyType} onChange={(e) => update("propertyType", e.target.value)}>
            <option value="">All types</option>
            {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="f-sort" label="Sort by">
          <select id="f-sort" className="field" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field id="f-min" label={filters.listingType === "rent" ? "Min rent (per year)" : "Min price"} hint={bands ? undefined : "Choose buy or rent to filter by price."}>
          <select id="f-min" className="field" disabled={!bands} value={filters.minPrice} onChange={(e) => update("minPrice", e.target.value)}>
            <option value="">No minimum</option>
            {bands?.map((b) => <option key={b} value={b}>{formatNairaShort(b)}</option>)}
          </select>
        </Field>
        <Field id="f-max" label={filters.listingType === "rent" ? "Max rent (per year)" : "Max price"} error={rangeInvalid ? "Maximum is lower than the minimum." : undefined}>
          <select id="f-max" className="field" disabled={!bands} value={filters.maxPrice} onChange={(e) => update("maxPrice", e.target.value)} aria-invalid={rangeInvalid || undefined} aria-describedby={rangeInvalid ? "f-max-error" : undefined}>
            <option value="">No maximum</option>
            {bands?.map((b) => <option key={b} value={b}>{formatNairaShort(b)}</option>)}
          </select>
        </Field>
        <Field id="f-beds" label="Bedrooms">
          <select id="f-beds" className="field" value={filters.bedrooms} onChange={(e) => update("bedrooms", e.target.value)}>
            <option value="">Any</option>
            {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+ bedrooms</option>)}
          </select>
        </Field>
        <Field id="f-baths" label="Bathrooms">
          <select id="f-baths" className="field" value={filters.bathrooms} onChange={(e) => update("bathrooms", e.target.value)}>
            <option value="">Any</option>
            {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+ bathrooms</option>)}
          </select>
        </Field>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p role="status" aria-live="polite" className="text-sm font-medium">
          {results.length} {results.length === 1 ? "property" : "properties"} found
        </p>
        {hasActiveFilters(filters) ? (
          <button type="button" onClick={() => setFilters(emptyFilters)} className="btn btn-sm btn-outline">
            Clear filters
          </button>
        ) : null}
      </div>
      {(sort === "price-asc" || sort === "price-desc") && !filters.listingType ? (
        <p className="muted mt-2 text-xs">Sale prices and yearly rents are sorted separately: sale listings come first.</p>
      ) : null}
      <p className="muted mt-2 text-xs">{disclosure.listings}</p>

      {results.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.id}>
              <PropertyCard property={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-8 p-10 text-center">
          <h2 className="font-display text-3xl">No properties match these filters</h2>
          <p className="muted mx-auto mt-3 max-w-md">Try widening the price range, choosing a different location, or clearing the filters to see every sample listing.</p>
          <div className="mt-6 flex justify-center">
            <button type="button" onClick={() => setFilters(emptyFilters)} className="btn btn-md btn-primary">
              Clear filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
