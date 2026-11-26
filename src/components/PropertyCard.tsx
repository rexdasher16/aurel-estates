import Link from "next/link";
import { BedDouble, Bath, Ruler } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatPrice } from "@/lib/format";
import FavouriteButton from "./FavouriteButton";
import CroppedImage from "./ui/CroppedImage";

export default function PropertyCard({ property }: { property: Property }) {
  const cover = property.images[0];
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-beige">
        <Link href={`/properties/${property.slug}`} className="absolute inset-0" aria-label={`View ${property.title}`}>
          <CroppedImage src={cover.src} alt={cover.alt} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivory">
          {property.listingType === "sale" ? "For sale" : "To rent"}
        </span>
        <FavouriteButton propertyId={property.id} title={property.title} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow accent !text-[0.68rem]">{property.location}</p>
        <h3 className="mt-2 font-display text-2xl font-medium leading-tight">
          <Link href={`/properties/${property.slug}`} className="hover:text-gold-deep">
            {property.title}
          </Link>
        </h3>
        <p className="muted mt-2 text-sm leading-6">{property.summary}</p>
        <ul className="muted mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="Key details">
          <li className="flex items-center gap-1.5"><BedDouble size={15} aria-hidden="true" /> {property.bedrooms} beds</li>
          <li className="flex items-center gap-1.5"><Bath size={15} aria-hidden="true" /> {property.bathrooms} baths</li>
          <li className="flex items-center gap-1.5"><Ruler size={15} aria-hidden="true" /> {property.area} m²</li>
        </ul>
        <p className="mt-auto border-t hairline pt-4 font-display text-2xl font-semibold" style={{ borderColor: "rgba(23,23,23,0.12)" }}>
          {formatPrice(property.price, property.listingType)}
        </p>
      </div>
    </article>
  );
}
