import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { DOCS_URL } from "@/lib/site";

const { title } = SERVICES["ai-data"];
const description =
  "Record what AI systems may do with your catalog. The policy and license terms are stored with each work, where people and software can read them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "ai-data",
  description,
  cta: { label: "Register a catalog", href: "/launchpad/data-tokenization" },
  steps: [
    { title: "Add the catalog", description: "List the works in a CSV and attach the files." },
    { title: "Choose an AI policy", description: "Pick Allowed, Training Only or Not Allowed." },
    { title: "Choose a license", description: "Set commercial use, derivatives and attribution." },
    { title: "Register", description: "The policy and the license are recorded with every work in the run." },
  ],
  example: {
    title: "a news archive for AI training",
    description: "A publisher registers 400 articles and allows AI systems to train on them. Each article carries the policy.",
    image: "/img/video-creator.webp",
    rows: [
      { label: "Works", value: "400 articles" },
      { label: "AI policy", value: "Training Only" },
      { label: "License", value: "CC BY-NC-ND" },
      { label: "Anyone can read", value: "The policy and license of each article" },
    ],
    run: { service: "data-tokenization", count: 400, newCollection: true, newWallets: 0 },
  },
  details: [
    { title: "Allowed", description: "AI systems may use the work under its license." },
    { title: "Training Only", description: "The work may be used to train models." },
    { title: "Not Allowed", description: "The owner does not permit AI use of the work." },
    { title: "Reading the terms", description: "Developers and AI agents can look up a work's policy through the API. It is also shown on the work's page." },
  ],
  questions: [
    { question: "Does the policy block AI systems?", answer: "The policy is a public statement of the owner's terms. Following it is up to the people who run the AI system, and the record shows what the terms were." },
    { question: "Can works have different policies?", answer: "Yes. Each run has one policy, so works that need another can go in a separate run." },
    { question: "Can a buyer ask for other terms?", answer: "On medialane.io, anyone can propose a license and a fee to the creator of a work." },
  ],
  related: ["data-tokenization", "ip", "sponsorship"],
  guide: { label: "Programmable licensing guide", href: `${DOCS_URL}/learn/programmable-licensing` },
};

export default function ServicesAiDataPage() {
  return <ServiceDetailPage content={content} />;
}
