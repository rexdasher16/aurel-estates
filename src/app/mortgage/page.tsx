import type { Metadata } from "next";
import { Suspense } from "react";
import MortgageCalculator from "@/components/MortgageCalculator";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Mortgage calculator", description: "An illustrative fixed-rate mortgage repayment calculator. Not a mortgage offer or financial advice." };

export default function MortgagePage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Mortgage calculator" title="Estimate your repayments" description="A standard fixed-rate amortisation estimate. Illustrative only; not a mortgage offer, financial advice or lending decision." />
      <Section tone="light" className="!pt-10">
        <Suspense fallback={<p className="muted">Loading calculator…</p>}>
          <MortgageCalculator />
        </Suspense>
      </Section>
    </main>
  );
}
