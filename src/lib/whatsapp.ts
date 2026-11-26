import type { Agent } from "@/data/agents";
import type { Property } from "@/data/properties";
import { siteConfig } from "./config";
import { formatPrice } from "./format";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

const DEMO_LINE = "[DEMO] AUREL ESTATES is a fictional agency built by KOVA Technologies. This is a demonstration message only.";

export function buildPropertyEnquiry(property: Property, agent: Agent): string {
  return [
    DEMO_LINE,
    "",
    `Hello AUREL ESTATES, I'd like to enquire about ${property.title} (ref ${property.reference}).`,
    `Location: ${property.location}, Lagos`,
    `${property.listingType === "rent" ? "For rent" : "For sale"}: ${formatPrice(property.price, property.listingType)}`,
    `Illustrative contact: ${agent.name}`,
    "",
    "Please tell me more. This is a demo enquiry and no real listing exists.",
  ].join("\n");
}

export function buildGeneralEnquiry(): string {
  return [DEMO_LINE, "", "Hello AUREL ESTATES, I'm trying the demo enquiry on your website."].join("\n");
}

export type ViewingDetails = {
  name: string;
  phone: string;
  email: string;
  propertyTitle: string;
  reference: string;
  dateLabel: string;
  timeLabel: string;
  attendees: string;
  message: string;
};

export function buildViewingMessage(d: ViewingDetails): string {
  return [
    DEMO_LINE,
    "",
    "Hello AUREL ESTATES, I'd like to request a viewing (demo):",
    `Property: ${d.propertyTitle} (ref ${d.reference})`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    ...(d.email ? [`Email: ${d.email}`] : []),
    `Preferred date: ${d.dateLabel}`,
    `Preferred time: ${d.timeLabel}`,
    `Attendees: ${d.attendees}`,
    ...(d.message ? [`Message: ${d.message}`] : []),
    "",
    "This is a request only, not a confirmed appointment.",
  ].join("\n");
}

export type ContactDetails = { name: string; phone: string; email: string; interest: string; message: string };

export function buildContactMessage(d: ContactDetails): string {
  return [
    DEMO_LINE,
    "",
    "Hello AUREL ESTATES, I have an enquiry (demo):",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    ...(d.email ? [`Email: ${d.email}`] : []),
    `Interested in: ${d.interest}`,
    `Message: ${d.message}`,
    "",
    "This is a demonstration message only.",
  ].join("\n");
}
