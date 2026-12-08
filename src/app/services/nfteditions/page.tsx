import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "Limited editions and drops";
const description =
  "Release a work in a set number of copies, or open a new collection to an audience for a set period.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/nfteditions"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  title,
  description,
  cta: { label: "Create on medialane.io", href: `${CONSUMER_APP_URL}/launchpad` },
  image: "/img/editions.webp",
  steps: [
    { title: "Choose a format", description: "Use a limited edition for copies of one work, or a drop for a release with its own page." },
    { title: "Add the work", description: "Upload the artwork and choose the license terms." },
    { title: "Set the supply", description: "Decide how many copies or items will exist. A drop also has a price and dates." },
    { title: "Release", description: "List the copies on the marketplace, or share the drop page with your audience." },
  ],
  details: [
    { title: "Limited editions", description: "Collectors can buy one or more copies from a listing and resell them later." },
    { title: "Drops", description: "Collectors mint from the drop page, free or at the price you set. Payment goes to the creator's wallet." },
    { title: "Limits", description: "A drop can limit how many items each wallet mints." },
    { title: "Allowlists", description: "A drop can be open to everyone or to a list of wallets, which receive personal claim links." },
  ],
  questions: [
    { question: "Can a drop's price change after launch?", answer: "The sale terms are fixed at launch. The creator can still update the list of who can mint." },
    { question: "Who pays the platform fee on a drop?", answer: "The collector. It is added to the price and shown before they confirm." },
    { question: "Can editions earn royalties?", answer: "Yes. The creator can set a royalty that applies when a copy is resold on the marketplace." },
  ],
  links: [
    { label: "NFT Drop guide", href: `${DOCS_URL}/learn/collection-drop` },
    { label: "Limited editions guide", href: `${DOCS_URL}/learn/ip-collection-1155` },
    { label: "How it works", href: "/platform" },
    { label: "Developers", href: "/developers" },
  ],
};

export default function ServicesNftEditionsPage() {
  return <ServiceDetailPage content={content} />;
}
