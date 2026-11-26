import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Eye, Gem } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { EnquiryCTA } from "@/components/home";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { disclosure } from "@/lib/config";

export const metadata: Metadata = { title: "About", description: "The story, philosophy and approach behind AUREL ESTATES, a fictional luxury agency concept." };

const values = [
  { icon: Gem, title: "Considered curation", text: "A short, carefully presented collection rather than an endless list." },
  { icon: Eye, title: "Clear presentation", text: "Honest descriptions, calm photography and prices that are easy to read." },
  { icon: Compass, title: "Local focus", text: "Listings are organised by neighbourhood, so buyers can compare areas." },
];
const approach = [
  { step: "01", title: "Understand", text: "Start with how a buyer or tenant wants to live, not just a budget." },
  { step: "02", title: "Curate", text: "Shortlist a few residences that fit, with the reasons set out plainly." },
  { step: "03", title: "View", text: "Arrange viewings around the visitor's schedule." },
  { step: "04", title: "Decide", text: "Give the time and information needed to decide with confidence." },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="About AUREL" title="A quieter way to find a home" description={disclosure.full} />
      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-medium sm:text-5xl">The concept</h2>
            <p className="muted mt-5 text-lg leading-8">AUREL ESTATES imagines a luxury agency in Lagos that treats every listing as a considered presentation: strong architecture, generous space and straightforward information.</p>
            <p className="muted mt-4 text-lg leading-8">The agency is fictional. KOVA Technologies created it to show what a complete real estate website can do: property search, favourites, a mortgage calculator, agent profiles and enquiry flows.</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/grandview-estate.jpg" alt="A large two-storey house at dusk with stone columns, a circular driveway and landscaped gardens." fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>
      <Section tone="dark">
        <h2 className="font-display text-4xl font-medium sm:text-5xl">Our philosophy</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="h-full">
              <div className="card h-full p-7">
                <Icon className="accent" size={28} strokeWidth={1.25} aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="muted mt-2 leading-7">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="light">
        <h2 className="font-display text-4xl font-medium sm:text-5xl">How we work</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <li key={a.step} className="border-t pt-5" style={{ borderColor: "rgba(23,23,23,0.2)" }}>
              <p className="font-display text-3xl accent">{a.step}</p>
              <h3 className="mt-3 font-display text-2xl">{a.title}</h3>
              <p className="muted mt-2 leading-7">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <EnquiryCTA />
    </main>
  );
}
