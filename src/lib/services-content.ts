import { LAUNCHPAD_ABOUT } from "./launchpad/about";
import type { EstimateService } from "./launchpad/estimate";

export type ServiceSlug = "data-tokenization" | "tickets" | "certificates" | "ip" | "ai-data" | "tokenize" | "nfteditions" | "club" | "sponsorship";

export interface ServiceSummary {
  title: string;
  summary: string;
  image: string;
  href: string;
  launchpad?: string;
  estimate?: EstimateService;
}

const fromLaunchpad = (slug: ServiceSlug, { service, image, estimate }: (typeof LAUNCHPAD_ABOUT)[keyof typeof LAUNCHPAD_ABOUT], summary: string): ServiceSummary => ({
  title: service.label,
  summary,
  image,
  href: `/services/${slug}`,
  launchpad: service.href,
  estimate,
});

export const SERVICES: Record<ServiceSlug, ServiceSummary> = {
  "data-tokenization": fromLaunchpad("data-tokenization", LAUNCHPAD_ABOUT.dataTokenization, "Register a catalog in one run, with the author, date and license terms recorded for each item."),
  tickets: fromLaunchpad("tickets", LAUNCHPAD_ABOUT.ticketing, "Create tickets with their own supply and validity dates, and send them to a list of recipients."),
  certificates: fromLaunchpad("certificates", LAUNCHPAD_ABOUT.certificates, "Issue non-transferable certificates to a list of people, who hold them in their own wallet."),
  ip: {
    title: "IP protection",
    summary: "Record who made a work and when, with its license terms.",
    image: "/img/creator.webp",
    href: "/services/ip",
  },
  "ai-data": {
    title: "AI data licensing",
    summary: "Record what AI systems may do with each work in a catalog.",
    image: "/img/ai-data.webp",
    href: "/services/ai-data",
  },
  tokenize: {
    title: "Credentials for organizations",
    summary: "Issue certificates, tickets and membership cards to the people in an organization.",
    image: "/img/organizations.webp",
    href: "/services/tokenize",
  },
  nfteditions: {
    title: "Limited editions and drops",
    summary: "Release a work in a set number of copies, or open a new collection for a set period.",
    image: "/img/creator-studio.webp",
    href: "/services/nfteditions",
  },
  club: {
    title: "Clubs",
    summary: "Run a membership program with cards that members own and can resell.",
    image: "/img/clubs.webp",
    href: "/services/club",
  },
  sponsorship: {
    title: "Sponsorship",
    summary: "A sponsor pays the owner of a work and receives a license.",
    image: "/img/sponsorship.webp",
    href: "/services/sponsorship",
  },
};

export const photoLinks = (slugs: readonly ServiceSlug[]) =>
  slugs.map((slug) => {
    const { title, summary, image, href } = SERVICES[slug];
    return { title, description: summary, image, href };
  });
