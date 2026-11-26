import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AgentAvatar from "@/components/AgentAvatar";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/ui/Section";
import { agents } from "@/data/agents";
import { propertiesForAgent } from "@/data/properties";

export const metadata: Metadata = { title: "Agents", description: "Meet the three fictional advisors of AUREL ESTATES, an agent directory demonstration." };

export default function AgentsPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Agents" title="Our advisors" description="Three fictional advisors, shown to demonstrate an agent directory. They are not real people." />
      <Section tone="light">
        <ul className="grid gap-6 md:grid-cols-3">
          {agents.map((a) => {
            const count = propertiesForAgent(a.id).length;
            return (
              <li key={a.id}>
                <Link href={`/agents/${a.slug}`} className="card group flex h-full flex-col p-7 transition-colors hover:border-gold-deep">
                  <AgentAvatar initials={a.initials} size="lg" />
                  <h2 className="mt-6 font-display text-3xl">{a.name}</h2>
                  <p className="muted mt-1 text-sm">{a.role}</p>
                  <p className="mt-4 text-sm font-medium accent">{a.specialisation}</p>
                  <p className="muted mt-2 text-sm">{a.areas.join(" · ")}</p>
                  <p className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
                    {count} assigned {count === 1 ? "listing" : "listings"} <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </main>
  );
}
