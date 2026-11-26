"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { getPropertyById } from "@/data/properties";
import { useFavourites } from "@/lib/favourites";
import PropertyCard from "./PropertyCard";
import LinkButton from "./ui/LinkButton";

export default function SavedProperties() {
  const { ids, remove } = useFavourites();
  const saved = ids.map((id) => getPropertyById(id)).filter((p) => p !== undefined);

  if (saved.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <Heart className="mx-auto accent" size={32} strokeWidth={1.25} aria-hidden="true" />
        <h2 className="mt-4 font-display text-3xl">No saved properties yet</h2>
        <p className="muted mt-3">Tap the heart on any listing to keep it here. Saved properties stay in this browser, even after you refresh.</p>
        <div className="mt-6 flex justify-center">
          <LinkButton href="/properties">Browse properties</LinkButton>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p role="status" aria-live="polite" className="text-sm font-medium">
        {saved.length} saved {saved.length === 1 ? "property" : "properties"}
      </p>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((p) => (
          <li key={p.id} className="flex flex-col gap-3">
            <PropertyCard property={p} />
            <button type="button" onClick={() => remove(p.id)} className="btn btn-sm btn-outline self-start">
              Remove from saved
            </button>
          </li>
        ))}
      </ul>
      <p className="muted mt-8 text-sm">
        Ready to see one in person? <Link href="/viewing" className="underline underline-offset-2 hover:text-gold-deep">Request a viewing</Link>.
      </p>
    </div>
  );
}
