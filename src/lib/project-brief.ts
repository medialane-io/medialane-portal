import { CONTACT_EMAIL } from "./site";

export interface ProjectBrief {
  need: string;
  size: string;
  date: string;
  details: string;
}

export function briefLink(brief: ProjectBrief): string {
  const need = brief.need.trim();
  const facts = [
    ["Service", need],
    ["Size", brief.size.trim()],
    ["Date", brief.date.trim()],
  ].flatMap(([label, value]) => (value ? [`${label}: ${value}`] : []));
  const body = [facts.join("\n"), brief.details.trim()].filter(Boolean).join("\n\n").replace(/\r?\n/g, "\r\n");
  const subject = need ? `Project: ${need}` : "Project";
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}
