/** Monogram in place of a photo: we don't invent faces for fictional agents. */
export default function AgentAvatar({ initials, size = "md" }: { initials: string; size?: "md" | "lg" }) {
  const dims = size === "lg" ? "h-24 w-24 text-4xl" : "h-14 w-14 text-xl";
  return (
    <span aria-hidden="true" className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full border border-gold bg-charcoal font-display font-medium tracking-wider text-gold`}>
      {initials}
    </span>
  );
}
