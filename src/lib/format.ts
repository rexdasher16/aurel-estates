/** Naira formatting. Rent prices are yearly, so callers append "/ year" where relevant. */
export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-US")}`;
}

/** Short form for cards and filters: ₦4.8bn, ₦650m. */
export function formatNairaShort(amount: number): string {
  if (amount >= 1_000_000_000) return `₦${trim(amount / 1_000_000_000)}bn`;
  if (amount >= 1_000_000) return `₦${trim(amount / 1_000_000)}m`;
  return formatNaira(amount);
}
function trim(n: number): string {
  return String(Math.round(n * 100) / 100);
}

export function formatPrice(price: number, listingType: "sale" | "rent"): string {
  return listingType === "rent" ? `${formatNairaShort(price)} / year` : formatNairaShort(price);
}
