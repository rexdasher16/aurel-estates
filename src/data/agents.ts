/**
 * Three FICTIONAL agents. They have no real-world identity, licence number or track record.
 * No photographs: each agent is shown with a monogram rather than an invented face.
 */
export type Agent = {
  id: string;
  slug: string;
  name: string;
  initials: string;
  role: string;
  specialisation: string;
  areas: string[];
  bio: string;
  languages: string[];
};

export const agents: Agent[] = [
  {
    id: "agent-amara",
    slug: "amara-eze",
    name: "Amara Eze",
    initials: "AE",
    role: "Senior Advisor, Prime Residential",
    specialisation: "Waterfront and island residences",
    areas: ["Banana Island", "Ikoyi"],
    bio: "Amara advises buyers on waterfront houses and villas. In this demo her profile shows how an agency can present a specialist, with the areas she covers and the listings she handles.",
    languages: ["English", "Igbo"],
  },
  {
    id: "agent-tunde",
    slug: "tunde-bakare",
    name: "Tunde Bakare",
    initials: "TB",
    role: "Advisor, Apartments & Penthouses",
    specialisation: "High-rise living and investment apartments",
    areas: ["Victoria Island", "Eko Atlantic"],
    bio: "Tunde focuses on apartments, penthouses and waterfront towers. His illustrative profile shows how enquiries can be routed to the right person for each property.",
    languages: ["English", "Yoruba"],
  },
  {
    id: "agent-zainab",
    slug: "zainab-lawal",
    name: "Zainab Lawal",
    initials: "ZL",
    role: "Advisor, Lekki Corridor",
    specialisation: "Family homes and estates",
    areas: ["Lekki", "Lekki Phase 1"],
    bio: "Zainab helps families compare houses, estates and apartments along the Lekki corridor. This profile is an example only; it describes no real person.",
    languages: ["English", "Hausa"],
  },
];

export function getAgent(id: string): Agent {
  const agent = agents.find((a) => a.id === id);
  if (!agent) throw new Error(`Unknown agent: ${id}`);
  return agent;
}
export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}
