/**
 * Standard fixed-rate amortisation:  M = P × [r(1+r)^n] / [(1+r)^n − 1]
 * P = loan principal, r = monthly interest rate, n = number of monthly payments.
 * With a zero rate this becomes M = P / n.
 */
export type MortgageInput = { price: string; deposit: string; ratePercent: string; years: string };

export type MortgageResult = {
  principal: number;
  monthly: number;
  totalRepayment: number;
  totalInterest: number;
  months: number;
};

export type MortgageErrors = Partial<Record<keyof MortgageInput, string>>;

export const mortgageLimits = { maxRate: 50, maxYears: 40 } as const;

export function monthlyPayment(principal: number, annualRatePercent: number, months: number): number {
  if (principal <= 0) return 0;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return principal / months;
  const growth = Math.pow(1 + r, months);
  return (principal * r * growth) / (growth - 1);
}

function parseNumber(value: string): number {
  return value.trim() === "" ? NaN : Number(value.replace(/,/g, ""));
}

export function calculateMortgage(input: MortgageInput): { ok: true; result: MortgageResult } | { ok: false; errors: MortgageErrors } {
  const errors: MortgageErrors = {};
  const price = parseNumber(input.price);
  const deposit = input.deposit.trim() === "" ? 0 : parseNumber(input.deposit);
  const rate = parseNumber(input.ratePercent);
  const years = parseNumber(input.years);

  if (!Number.isFinite(price) || price <= 0) errors.price = "Enter a property price greater than zero.";
  if (!Number.isFinite(deposit) || deposit < 0) errors.deposit = "Enter a deposit of zero or more.";
  else if (Number.isFinite(price) && deposit > price) errors.deposit = "The deposit can't be more than the property price.";
  if (!Number.isFinite(rate) || rate < 0 || rate > mortgageLimits.maxRate) {
    errors.ratePercent = `Enter an interest rate between 0 and ${mortgageLimits.maxRate}%.`;
  }
  if (!Number.isFinite(years) || years <= 0 || years > mortgageLimits.maxYears) {
    errors.years = `Enter a loan term between 1 and ${mortgageLimits.maxYears} years.`;
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const principal = price - deposit;
  const months = Math.round(years * 12);
  const monthly = monthlyPayment(principal, rate, months);
  const totalRepayment = monthly * months;
  return { ok: true, result: { principal, monthly, totalRepayment, totalInterest: totalRepayment - principal, months } };
}
