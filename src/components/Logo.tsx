/** Text wordmark for AUREL ESTATES. */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.7rem] font-semibold tracking-[0.3em] ${tone === "dark" ? "text-ivory" : "text-charcoal"}`}>AUREL</span>
      <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.5em] text-gold">Estates</span>
    </span>
  );
}
