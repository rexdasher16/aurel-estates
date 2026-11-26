import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Car, Check, Ruler, ShowerHead } from "lucide-react";
import AgentAvatar from "@/components/AgentAvatar";
import FavouriteButton from "@/components/FavouriteButton";
import PropertyCard from "@/components/PropertyCard";
import PropertyGallery from "@/components/PropertyGallery";
import Container from "@/components/ui/Container";
import LinkButton from "@/components/ui/LinkButton";
import Section from "@/components/ui/Section";
import { getAgent } from "@/data/agents";
import { getPropertyBySlug, properties } from "@/data/properties";
import { disclosure } from "@/lib/config";
import { formatNaira, formatPrice } from "@/lib/format";
import { buildPropertyEnquiry, whatsappUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return { title: property.title, description: `${property.summary} Illustrative listing in ${property.location}, Lagos (demo).` };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();
  const agent = getAgent(property.agentId);
  const related = properties.filter((p) => p.id !== property.id && (p.location === property.location || p.listingType === property.listingType)).slice(0, 3);
  const mapQuery = encodeURIComponent(`${property.location}, Lagos, Nigeria`);

  const specs = [
    { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
    { icon: Bath, label: "Bathrooms", value: property.bathrooms },
    { icon: ShowerHead, label: "Toilets", value: property.toilets },
    { icon: Car, label: "Parking", value: property.parking },
    { icon: Ruler, label: "Area", value: `${property.area} m²` },
  ];

  return (
    <main id="main">
      <div className="tone-light border-b hairline">
        <Container className="py-4 text-sm">
          <nav aria-label="Breadcrumb">
            <ol className="muted flex flex-wrap gap-2">
              <li><Link href="/properties" className="hover:text-gold-deep">Properties</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-charcoal">{property.title}</li>
            </ol>
          </nav>
        </Container>
      </div>

      <Section tone="light" className="!py-10 sm:!py-14">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <PropertyGallery images={property.images} title={property.title} />
            <p className="eyebrow accent mt-10">{property.location}, Lagos · {property.propertyType} · {property.listingType === "sale" ? "For sale" : "To rent"}</p>
            <h1 className="mt-3 font-display text-5xl font-medium leading-tight">{property.title}</h1>
            <p className="mt-3 font-display text-4xl font-semibold">{formatPrice(property.price, property.listingType)}</p>
            <p className="muted mt-1 text-sm">{formatNaira(property.price)}{property.listingType === "rent" ? " per year" : ""} · Ref {property.reference}</p>

            <ul className="mt-8 grid grid-cols-2 gap-4 border-y hairline py-6 sm:grid-cols-5" aria-label="Specifications">
              {specs.map(({ icon: Icon, label, value }) => (
                <li key={label}>
                  <Icon size={20} className="accent" aria-hidden="true" />
                  <p className="mt-2 font-display text-2xl">{value}</p>
                  <p className="muted text-xs uppercase tracking-[0.12em]">{label}</p>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-3xl">About this property</h2>
            <p className="muted mt-4 max-w-2xl text-lg leading-8">{property.description}</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl">Features</h2>
                <ul className="mt-4 space-y-2">
                  {property.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check size={16} className="accent mt-0.5 shrink-0" aria-hidden="true" />{f}</li>)}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-2xl">Amenities</h2>
                <ul className="mt-4 space-y-2">
                  {property.amenities.map((a) => <li key={a} className="flex gap-2 text-sm"><Check size={16} className="accent mt-0.5 shrink-0" aria-hidden="true" />{a}</li>)}
                </ul>
              </div>
            </div>

            <h2 className="mt-10 font-display text-3xl">Neighbourhood</h2>
            <div className="relative mt-4 h-[320px] overflow-hidden border hairline bg-beige" style={{ borderColor: "rgba(23,23,23,0.14)" }}>
              <p className="muted absolute inset-0 flex items-center justify-center p-6 text-center text-sm">Map loading… if it does not appear, use the link below.</p>
              <iframe title={`Map of the ${property.location} area, Lagos (approximate)`} src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="relative h-full w-full border-0" />
            </div>
            <p className="muted mt-3 text-xs">{disclosure.map}</p>
            <div className="mt-3">
              <LinkButton variant="outline" size="sm" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}>Open area in Google Maps</LinkButton>
            </div>
          </div>

          <aside aria-label="Enquire about this property" className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <p className="muted text-xs uppercase tracking-[0.14em]">{property.listingType === "sale" ? "Asking price (illustrative)" : "Annual rent (illustrative)"}</p>
              <p className="mt-1 font-display text-4xl font-semibold">{formatPrice(property.price, property.listingType)}</p>
              <div className="mt-6 flex items-center gap-4 border-t hairline pt-6" style={{ borderColor: "rgba(23,23,23,0.12)" }}>
                <AgentAvatar initials={agent.initials} />
                <div>
                  <p className="font-display text-xl">{agent.name}</p>
                  <p className="muted text-sm">{agent.role}</p>
                  <Link href={`/agents/${agent.slug}`} className="text-sm underline underline-offset-2 hover:text-gold-deep">View profile</Link>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <LinkButton href={whatsappUrl(buildPropertyEnquiry(property, agent))} className="w-full">Enquire on WhatsApp</LinkButton>
                <LinkButton href={`/viewing?property=${property.slug}`} variant="outline" className="w-full">Request a viewing</LinkButton>
                <FavouriteButton propertyId={property.id} title={property.title} variant="inline" />
                {property.listingType === "sale" ? (
                  <LinkButton href={`/mortgage?property=${property.slug}`} variant="outline" className="w-full">Estimate repayments</LinkButton>
                ) : null}
              </div>
              <p className="muted mt-5 text-xs leading-5">{disclosure.whatsapp}</p>
              <p className="muted mt-2 text-xs leading-5">{disclosure.listings}</p>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 ? (
        <Section tone="beige">
          <h2 className="font-display text-4xl">You may also like</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <li key={p.id}><PropertyCard property={p} /></li>)}
          </ul>
        </Section>
      ) : null}
    </main>
  );
}
