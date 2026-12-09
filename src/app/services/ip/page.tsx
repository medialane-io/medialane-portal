import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { BERNE_COUNTRIES, DOCS_URL } from "@/lib/site";

const { title } = SERVICES["ip"];
const description =
  "Record who made a work and when, with its license terms. The record is permanent, and anyone can check it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/ip"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "ip",
  description,
  cta: { label: "Register work", href: "/launchpad/data-tokenization" },
  steps: [
    { title: "Prepare the files", description: "Gather the works and list them in the catalog template." },
    { title: "Choose the terms", description: "Pick a license and an AI policy." },
    { title: "Register", description: "The works are stored on IPFS and recorded on Starknet." },
    { title: "Share the record", description: "Each work has its own page with its author, date and terms." },
  ],
  example: {
    title: "a studio's pitch deck",
    description: "A design studio records a concept before presenting it, so there is dated evidence of who made it. The file is public once registered.",
    image: "/img/business.webp",
    rows: [
      { label: "Work", value: "One PDF document" },
      { label: "License", value: "All Rights Reserved" },
      { label: "AI policy", value: "Not Allowed" },
      { label: "The studio receives", value: "A page with the author, date and terms" },
    ],
    run: { service: "data-tokenization", count: 1, newCollection: true, newWallets: 0 },
  },
  details: [
    { title: "Immutable by design", description: "Authorship and terms are kept in metadata that stays the same once it is recorded." },
    { title: "Copyright", description: `Under the Berne Convention, copyright applies automatically in ${BERNE_COUNTRIES} countries. The record adds dated evidence of authorship.` },
    { title: "Agencies and studios", description: "Campaign concepts and pitch decks can be recorded before they are shared with a client." },
    { title: "Production and software", description: "Soundtracks, edits, scripts and source code can be given a creation record." },
    { title: "Freelancers", description: "Client work and signed approvals can be kept together in one collection." },
  ],
  questions: [
    { question: "Is registration needed to have copyright?", answer: "Copyright starts when a work is created. Registration here gives you evidence of authorship and date, which can help in a dispute." },
    { question: "Is the work public once registered?", answer: "Yes. Files and metadata on IPFS can be opened by anyone with the address, so confidential material is best kept out." },
    { question: "Can I register a single work?", answer: "Yes. A run can have one item, and single works can also be created on medialane.io." },
  ],
  related: ["data-tokenization", "ai-data", "sponsorship"],
  guide: { label: "Guide to protecting your IP", href: `${DOCS_URL}/learn/protect-your-ip` },
};

export default function ServicesIpPage() {
  return <ServiceDetailPage content={content} />;
}
