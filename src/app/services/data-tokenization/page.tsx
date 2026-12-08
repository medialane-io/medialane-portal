import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { DOCS_URL } from "@/lib/site";

const title = "Data Tokenization";
const description =
  "Register a catalog in one run. Each item is created in your own collection, with its author, date and license terms on record.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/data-tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  title,
  description,
  cta: { label: "Open Data Tokenization", href: "/launchpad/data-tokenization" },
  image: "/img/registration.jpg",
  steps: [
    { title: "Choose a collection", description: "Use one you already own or create a new one." },
    { title: "Add the catalog", description: "Attach a CSV with one row per item, along with the files it names." },
    { title: "Set the terms", description: "Pick the license, AI policy, territory and royalty for the run." },
    { title: "Review and run", description: "The total is shown in credits before you pay. You approve each batch, and the items arrive in your wallet." },
  ],
  details: [
    { title: "Catalog file", description: "Each row gives an item's name, type and file. The Launchpad has a template to start from." },
    { title: "Types of work", description: "Supported types include audio, video, art, photography, documents and publications." },
    { title: "License terms", description: "The record covers commercial use, derivatives, attribution and territory, along with the royalty." },
    { title: "AI policy", description: "The policy can be Allowed, Training Only or Not Allowed. It is recorded with every item in the run." },
    { title: "Storage", description: "Files and metadata are stored on IPFS, and each item is recorded on Starknet." },
  ],
  questions: [
    { question: "How many items fit in one run?", answer: "Up to 500. A larger catalog can be split into several runs that use the same collection." },
    { question: "How large can a file be?", answer: "Up to 90 MB." },
    { question: "Can items have different terms?", answer: "Terms apply to the whole run. Items that need other terms can go in a separate run." },
    { question: "Can I stop and continue later?", answer: "Yes. Progress is saved in the Launchpad. If you cancel a run, the credits it has left are refunded." },
  ],
  links: [
    { label: "Data Tokenization guide", href: `${DOCS_URL}/learn/data-tokenization` },
    { label: "AI data licensing", href: "/services/ai-data" },
    { label: "IP protection", href: "/services/ip" },
    { label: "Pricing", href: "/pricing" },
  ],
};

export default function DataTokenizationServicePage() {
  return <ServiceDetailPage content={content} />;
}
