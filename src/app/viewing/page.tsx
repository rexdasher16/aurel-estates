import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ViewingForm from "@/components/ViewingForm";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Request a viewing", description: "Try the AUREL viewing request flow. It prepares a WhatsApp message and books nothing." };

export default function ViewingPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Viewings" title="Request a viewing" description="Choose a property and a time, review the details, then open WhatsApp to send the request. In this demo nothing is booked." />
      <Section tone="light" className="!pt-10">
        <div className="mx-auto max-w-2xl">
          <Suspense fallback={<p className="muted">Loading form…</p>}>
            <ViewingForm />
          </Suspense>
        </div>
      </Section>
    </main>
  );
}
