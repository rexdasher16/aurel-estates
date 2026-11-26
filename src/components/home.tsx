import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { agents } from "@/data/agents";
import { locations, properties, propertyTypes } from "@/data/properties";
import { disclosure, siteConfig } from "@/lib/config";
import AgentAvatar from "./AgentAvatar";
import PropertyCard from "./PropertyCard";
import LinkButton from "./ui/LinkButton";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="tone-dark relative isolate">
      <Image
        src="/images/hero.jpg"
        alt="A modern waterfront villa at sunset with an infinity pool, palm trees and a calm sea."
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[30%_50%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal/40 md:hidden" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/50 md:bg-gradient-to-r md:from-charcoal/90 md:via-charcoal/45 md:to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 md:pb-14 md:pt-32">
        <p style={delay(0)} className="hero-in eyebrow accent">Luxury residences · Lagos</p>
        <h1 style={delay(100)} className="hero-in mt-4 max-w-2xl font-display text-5xl font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
          Exceptional properties. Distinctive living.
        </h1>
        <p style={delay(200)} className="hero-in mt-5 max-w-xl text-base leading-7 text-ivory/85 sm:text-lg sm:leading-8">
          A curated collection of waterfront houses, villas and apartments across Lagos&apos; most sought-after neighbourhoods.
        </p>

        <form action="/properties" method="get" aria-label="Search properties" style={delay(300)} className="hero-in mt-10 grid gap-3 bg-ivory p-4 text-charcoal sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="h-location" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em]">Location</label>
            <select id="h-location" name="location" className="field">
              <option value="">All locations</option>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="h-listing" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em]">Buy or rent</label>
            <select id="h-listing" name="listing" className="field">
              <option value="">Buy or rent</option>
              <option value="sale">For sale</option>
              <option value="rent">To rent</option>
            </select>
          </div>
          <div>
            <label htmlFor="h-ptype" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em]">Property type</label>
            <select id="h-ptype" name="ptype" className="field">
              <option value="">All types</option>
              {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn-md bg-charcoal text-ivory hover:bg-gold-deep sm:col-span-2 lg:col-span-1">
            <Search size={16} aria-hidden="true" /> Search
          </button>
        </form>
        <p className="mt-3 text-xs text-ivory/70">{disclosure.listings} {disclosure.images}</p>
      </div>
    </section>
  );
}

export function FeaturedListings() {
  const featured = properties.filter((p) => p.featured).slice(0, 4);
  return (
    <Section tone="light">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Featured listings" title="Residences of distinction" description="A selection from the illustrative collection." />
        <LinkButton href="/properties" variant="outline">View all properties <ArrowRight size={16} aria-hidden="true" /></LinkButton>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={i * 80} className="h-full"><PropertyCard property={p} /></Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function BrandIntro() {
  return (
    <Section tone="beige">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/images/azure-residence.jpg" alt="A waterfront residential tower with curved glass balconies at sunset beside the sea." fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <SectionHeading eyebrow="The AUREL approach" title="Fewer properties, considered properly" description="AUREL ESTATES is a demonstration of how a luxury agency can present its collection: unhurried, well-composed and easy to navigate. Every listing here is illustrative." />
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/about">Our philosophy</LinkButton>
            <LinkButton href="/mortgage" variant="outline">Mortgage calculator</LinkButton>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function LocationsSection() {
  return (
    <Section tone="light">
      <SectionHeading eyebrow="Locations" title="Lagos, neighbourhood by neighbourhood" description="Sample listings span six areas." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location, i) => {
          const count = properties.filter((p) => p.location === location).length;
          return (
            <li key={location}>
              <Reveal delay={(i % 3) * 70}>
                <Link href={`/properties?location=${encodeURIComponent(location)}`} className="group flex items-center justify-between border-b hairline py-5 transition-colors hover:border-gold-deep" style={{ borderColor: "rgba(23,23,23,0.18)" }}>
                  <span>
                    <span className="block font-display text-3xl">{location}</span>
                    <span className="muted text-sm">{count} sample {count === 1 ? "listing" : "listings"}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden="true" className="accent transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function AgentPreview() {
  return (
    <Section tone="dark">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Our advisors" title="A specialist for every area" description="Three fictional advisors, shown to illustrate an agent directory." />
        <LinkButton href="/agents" variant="outline">Meet the team <ArrowRight size={16} aria-hidden="true" /></LinkButton>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {agents.map((a, i) => (
          <li key={a.id}>
            <Reveal delay={i * 80} className="h-full">
              <Link href={`/agents/${a.slug}`} className="card flex h-full flex-col p-6 transition-colors hover:border-gold">
                <AgentAvatar initials={a.initials} />
                <h3 className="mt-5 font-display text-2xl">{a.name}</h3>
                <p className="muted mt-1 text-sm">{a.role}</p>
                <p className="mt-4 text-sm accent">{a.areas.join(" · ")}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function EnquiryCTA() {
  return (
    <Section tone="beige">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-medium sm:text-5xl">Begin your search</h2>
        <p className="muted mt-4 text-lg leading-8">Request a viewing or send an enquiry. In this demo both prepare a WhatsApp message to {siteConfig.kova.name}&apos;s demo line; nothing is booked.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/viewing">Request a viewing</LinkButton>
          <LinkButton href="/contact" variant="outline">Contact us</LinkButton>
        </div>
      </div>
    </Section>
  );
}
