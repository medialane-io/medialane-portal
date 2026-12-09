import type { Metadata } from "next";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { DOCS_URL } from "@/lib/site";

const { service, description, steps } = LAUNCHPAD_ABOUT.dataTokenization;
const { title } = SERVICES["data-tokenization"];

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/data-tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "data-tokenization",
  description,
  cta: { label: "Open Data Tokenization", href: service.href },
  steps,
  example: {
    title: "a photo archive of 200 images",
    description: "A photographer registers an archive in one run. Every image gets its own page, with the same license and AI policy.",
    image: "/img/asset-ny-5.webp",
    rows: [
      { label: "Items", value: "200 photographs" },
      { label: "License", value: "CC BY-NC" },
      { label: "AI policy", value: "Not Allowed" },
      { label: "Royalty on resales", value: "10%" },
      { label: "The owner receives", value: "200 assets in their wallet" },
    ],
    run: { service: "data-tokenization", count: 200, newCollection: true, newWallets: 0 },
  },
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
  related: ["ai-data", "ip", "nfteditions"],
  guide: { label: "Data Tokenization guide", href: `${DOCS_URL}/learn/data-tokenization` },
};

export default function DataTokenizationServicePage() {
  return <ServiceDetailPage content={content} />;
}
