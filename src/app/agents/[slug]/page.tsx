import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AgentAvatar from "@/components/AgentAvatar";
import PropertyCard from "@/components/PropertyCard";
import LinkButton from "@/components/ui/LinkButton";
import Section from "@/components/ui/Section";
import { agents, getAgentBySlug } from "@/data/agents";
import { propertiesForAgent } from "@/data/properties";
import { disclosure } from "@/lib/config";
import { buildGeneralEnquiry, whatsappUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  return agent ? { title: agent.name, description: `${agent.name}, ${agent.role} (fictional demo agent).` } : {};
}

export default async function AgentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();
  const listings = propertiesForAgent(agent.id);

  return (
    <main id="main">
      <section className="tone-dark border-b hairline py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <AgentAvatar initials={agent.initials} size="lg" />
          <div>
            <p className="eyebrow accent"><Link href="/agents" className="hover:underline">Agents</Link> / Fictional demo agent</p>
            <h1 className="mt-3 font-display text-5xl font-medium sm:text-6xl">{agent.name}</h1>
            <p className="muted mt-2 text-lg">{agent.role}</p>
          </div>
        </div>
      </section>
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-display text-3xl">About {agent.name.split(" ")[0]}</h2>
            <p className="muted mt-4 max-w-2xl text-lg leading-8">{agent.bio}</p>
            <p className="muted mt-4 text-sm">{disclosure.full}</p>
          </div>
          <div className="card p-6">
            <dl className="space-y-4 text-sm">
              <div><dt className="muted">Specialisation</dt><dd className="mt-0.5 font-medium">{agent.specialisation}</dd></div>
              <div><dt className="muted">Areas</dt><dd className="mt-0.5 font-medium">{agent.areas.join(", ")}</dd></div>
              <div><dt className="muted">Languages</dt><dd className="mt-0.5 font-medium">{agent.languages.join(", ")}</dd></div>
            </dl>
            <div className="mt-6 space-y-3">
              <LinkButton href={whatsappUrl(buildGeneralEnquiry())} className="w-full">Message on WhatsApp</LinkButton>
              <LinkButton href="/viewing" variant="outline" className="w-full">Request a viewing</LinkButton>
            </div>
            <p className="muted mt-4 text-xs leading-5">{disclosure.whatsapp}</p>
          </div>
        </div>
      </Section>
      <Section tone="beige">
        <h2 className="font-display text-4xl">Assigned listings</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((p) => <li key={p.id}><PropertyCard property={p} /></li>)}
        </ul>
      </Section>
    </main>
  );
}
