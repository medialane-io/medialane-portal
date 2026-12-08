import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "AI data licensing";
const description =
  "Set an AI policy and license terms for each work in your catalog, recorded with its author and date.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  eyebrow: "Solutions",
  title: "AI terms for your catalog",
  description:
    "Each work in a catalog can carry an AI policy and license terms. They are recorded with the work, where people and AI systems can read them.",
  cta: { label: "Register a catalog", href: "/launchpad/data-tokenization" },
  blocks: [
    { eyebrow: "AI policy", title: "Allowed, Training Only or Not Allowed", description: "Choose one of these settings when the work is registered. It becomes part of the asset's record." },
    { eyebrow: "License", title: "Terms for each work", description: "The record includes the license type, commercial use, derivatives, attribution, territory and royalty." },
    { eyebrow: "Provenance", title: "Author and date", description: `The record shows who registered the work and when. It is built for the Berne Convention, which covers ${BERNE_COUNTRIES} countries.` },
    { eyebrow: "Access", title: "Readable through the API", description: "AI agents and developers can look up a work's policy and terms with an API call." },
  ],
};

export default function ServicesAiDataPage() {
  return <ServiceDetailPage content={content} />;
}
