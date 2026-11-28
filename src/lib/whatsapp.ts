import { siteConfig } from "@/config/site";

export interface ProjectBriefData {
  propertyType: string;
  location: string;
  rooms: string[];
  budget: string;
  timeline: string;
  style: string;
  notes?: string;
}

/**
 * Format a human-readable summary of the project brief
 */
export function formatProjectBriefText(data: ProjectBriefData): string {
  const lines: string[] = [
    `*FORMA Studio — Project Brief Enquiry*`,
    `----------------------------------------`,
    `*Property Type:* ${data.propertyType || "Not specified"}`,
    `*Location/Neighbourhood:* ${data.location || siteConfig.city}`,
    `*Rooms & Scope:* ${data.rooms.length > 0 ? data.rooms.join(", ") : "General consultation"}`,
    `*Budget Range:* ${data.budget || "To be discussed"}`,
    `*Preferred Timeline:* ${data.timeline || "Flexible"}`,
    `*Preferred Style Direction:* ${data.style || "Warm Minimal"}`,
  ];

  if (data.notes && data.notes.trim().length > 0) {
    lines.push(`*Client Notes & Dimensions:* ${data.notes.trim()}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`_Prepared via FORMA Studio website brief configurator._`);

  return lines.join("\n");
}

/**
 * Generate a validated WhatsApp URL.
 * Returns null if no valid business phone number is configured in siteConfig.
 */
export function generateWhatsAppLink(data: ProjectBriefData): string | null {
  const rawNumber = siteConfig.whatsappNumber?.replace(/\D/g, "");

  if (!rawNumber || rawNumber.length < 10) {
    return null; // Safe fallback: do not create fake or broken links
  }

  const messageText = formatProjectBriefText(data);
  const encodedText = encodeURIComponent(messageText);

  return `https://wa.me/${rawNumber}?text=${encodedText}`;
}
