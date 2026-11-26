import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import PropertyExplorer from "@/components/PropertyExplorer";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Properties",
  description: "Search illustrative luxury listings across Lagos by location, type, price, bedrooms and bathrooms.",
};

export default function PropertiesPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Properties" title="The collection" description="Search by location, type, price and size. All listings are illustrative samples." />
      <Section tone="light" className="!pt-10">
        <Suspense fallback={<p className="muted">Loading properties…</p>}>
          <PropertyExplorer />
        </Suspense>
      </Section>
    </main>
  );
}
