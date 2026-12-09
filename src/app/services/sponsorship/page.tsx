import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const { title } = SERVICES["sponsorship"];
const description =
  "A sponsor pays the owner of a work and receives a license. Either side can start the deal.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/sponsorship"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "sponsorship",
  description,
  cta: { label: "Open on medialane.io", href: `${CONSUMER_APP_URL}/launchpad` },
  steps: [
    { title: "Start a deal", description: "An owner opens a work to bids, or a sponsor proposes terms for a work they like." },
    { title: "Agree on terms", description: "The terms cover the amount, the length of the license and what it allows." },
    { title: "Accept", description: "The owner accepts a bid or a proposal." },
    { title: "Settle", description: "The payment reaches the owner and the license reaches the sponsor in the same transaction." },
  ],
  example: {
    title: "a video with a sponsor",
    description: "A filmmaker opens a short video to bids, and accepts one from a brand that wants to use it.",
    image: "/img/video-creator.webp",
    rows: [
      { label: "Minimum bid", value: "300 USDC" },
      { label: "Accepted bid", value: "500 USDC" },
      { label: "License length", value: "12 months" },
      { label: "The sponsor receives", value: "A license in their wallet" },
    ],
  },
  details: [
    { title: "Open offers", description: "The owner sets a minimum bid, and anyone can bid at or above it." },
    { title: "Proposals", description: "A sponsor can propose fixed terms for a work, with an optional deadline to respond." },
    { title: "Payment", description: "It goes from the sponsor's wallet to the owner's wallet when the deal is accepted." },
    { title: "License", description: "The sponsor's license is an asset in their wallet, with its terms on record." },
  ],
  questions: [
    { question: "Can a sponsor withdraw a bid?", answer: "Yes, at any time before it is accepted." },
    { question: "What is the fee?", answer: "A 1% platform fee applies when a bid or proposal is accepted. It goes to the creators fund." },
    { question: "What if the work is sold before a proposal is answered?", answer: "The new owner decides." },
  ],
  related: ["ip", "nfteditions", "club"],
  guide: { label: "Sponsorship guide", href: `${DOCS_URL}/learn/ip-sponsorship` },
};

export default function ServicesSponsorshipPage() {
  return <ServiceDetailPage content={content} />;
}
