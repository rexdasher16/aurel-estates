"use client";

import { Heart } from "lucide-react";
import { useFavourites } from "@/lib/favourites";

type Props = { propertyId: string; title: string; variant?: "overlay" | "inline" };

export default function FavouriteButton({ propertyId, title, variant = "overlay" }: Props) {
  const { isSaved, toggle } = useFavourites();
  const saved = isSaved(propertyId);

  if (variant === "inline") {
    return (
      <button type="button" aria-pressed={saved} onClick={() => toggle(propertyId)} className="btn btn-md btn-outline w-full">
        <Heart size={16} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved to favourites" : "Save to favourites"}
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from favourites` : `Save ${title} to favourites`}
      onClick={() => toggle(propertyId)}
      className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow transition-colors hover:bg-white"
    >
      <Heart size={18} aria-hidden="true" fill={saved ? "#7a5f2e" : "none"} stroke={saved ? "#7a5f2e" : "currentColor"} />
    </button>
  );
}
