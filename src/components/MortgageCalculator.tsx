"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { properties } from "@/data/properties";
import { disclosure } from "@/lib/config";
import { formatNaira } from "@/lib/format";
import { calculateMortgage, mortgageLimits, type MortgageInput } from "@/lib/mortgage";
import Field from "./ui/Field";

const saleProperties = properties.filter((p) => p.listingType === "sale");

export default function MortgageCalculator() {
  const params = useSearchParams();
  const fromProperty = saleProperties.find((p) => p.slug === params.get("property"));

  const [values, setValues] = useState<MortgageInput>({
    price: fromProperty ? String(fromProperty.price) : "1250000000",
    deposit: fromProperty ? String(Math.round(fromProperty.price * 0.3)) : "375000000",
    ratePercent: "18",
    years: "20",
  });
  const [chosen, setChosen] = useState(fromProperty?.id ?? "");

  const outcome = useMemo(() => calculateMortgage(values), [values]);
  const errors = outcome.ok ? {} : outcome.errors;

  const set = (name: keyof MortgageInput, value: string) => setValues((v) => ({ ...v, [name]: value }));
  const pickProperty = (id: string) => {
    setChosen(id);
    const p = saleProperties.find((x) => x.id === id);
    if (p) setValues((v) => ({ ...v, price: String(p.price), deposit: String(Math.round(p.price * 0.3)) }));
  };
  const aria = (name: keyof MortgageInput) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `m-${name}-error` : undefined,
  });

  const result = outcome.ok ? outcome.result : null;
  const interestShare = result && result.totalRepayment > 0 ? (result.totalInterest / result.totalRepayment) * 100 : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <form onSubmit={(e) => e.preventDefault()} noValidate aria-label="Mortgage inputs" className="card grid gap-5 p-6 sm:p-8">
        <Field id="m-property" label="Start from a sample property" optional>
          <select id="m-property" className="field" value={chosen} onChange={(e) => pickProperty(e.target.value)}>
            <option value="">Enter my own price</option>
            {saleProperties.map((p) => (
              <option key={p.id} value={p.id}>{p.title} ({p.location})</option>
            ))}
          </select>
        </Field>
        <Field id="m-price" label="Property price (₦)" error={errors.price}>
          <input id="m-price" inputMode="numeric" className="field" value={values.price} onChange={(e) => set("price", e.target.value)} {...aria("price")} />
        </Field>
        <Field id="m-deposit" label="Deposit (₦)" optional error={errors.deposit}>
          <input id="m-deposit" inputMode="numeric" className="field" value={values.deposit} onChange={(e) => set("deposit", e.target.value)} {...aria("deposit")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="m-ratePercent" label="Interest rate (% per year)" error={errors.ratePercent} hint={`0 to ${mortgageLimits.maxRate}. Example only.`}>
            <input id="m-ratePercent" inputMode="decimal" className="field" value={values.ratePercent} onChange={(e) => set("ratePercent", e.target.value)} {...aria("ratePercent")} />
          </Field>
          <Field id="m-years" label="Loan term (years)" error={errors.years} hint={`1 to ${mortgageLimits.maxYears} years.`}>
            <input id="m-years" inputMode="decimal" className="field" value={values.years} onChange={(e) => set("years", e.target.value)} {...aria("years")} />
          </Field>
        </div>
      </form>

      <section aria-labelledby="mortgage-results" className="tone-dark flex flex-col p-6 sm:p-8">
        <h2 id="mortgage-results" className="eyebrow accent">Illustrative estimate</h2>
        {result ? (
          <div role="status" aria-live="polite">
            <p className="muted mt-4 text-sm">Estimated monthly repayment</p>
            <p className="mt-1 font-display text-5xl font-medium sm:text-6xl">{formatNaira(result.monthly)}</p>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="hairline flex justify-between gap-4 border-b pb-3"><dt className="muted">Loan amount</dt><dd className="font-medium">{formatNaira(result.principal)}</dd></div>
              <div className="hairline flex justify-between gap-4 border-b pb-3"><dt className="muted">Total repayment ({result.months} months)</dt><dd className="font-medium">{formatNaira(result.totalRepayment)}</dd></div>
              <div className="hairline flex justify-between gap-4 border-b pb-3"><dt className="muted">Total interest</dt><dd className="font-medium">{formatNaira(result.totalInterest)}</dd></div>
            </dl>
            <div className="mt-6" aria-hidden="true">
              <div className="flex h-2 overflow-hidden bg-white/15">
                <div className="bg-gold" style={{ width: `${100 - interestShare}%` }} />
              </div>
              <p className="muted mt-2 text-xs">Principal {Math.round(100 - interestShare)}% · Interest {Math.round(interestShare)}%</p>
            </div>
          </div>
        ) : (
          <p role="status" className="muted mt-6">Fix the highlighted fields to see an estimate.</p>
        )}
        <p className="muted mt-auto pt-8 text-xs leading-5">{disclosure.mortgage} Rates, terms and fees shown are examples and not an offer from any lender.</p>
      </section>
    </div>
  );
}
