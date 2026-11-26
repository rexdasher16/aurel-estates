import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SavedProperties from "@/components/SavedProperties";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Saved properties", description: "Your saved sample listings, kept in this browser." };

export default function SavedPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Saved" title="Your saved properties" description="Favourites are stored in this browser only, so they're still here after you refresh." />
      <Section tone="light" className="!pt-10">
        <SavedProperties />
      </Section>
    </main>
  );
}
