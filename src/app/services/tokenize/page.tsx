import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { DOCS_URL } from "@/lib/site";

const { title } = SERVICES["tokenize"];
const description =
  "Issue certificates, tickets and membership cards to the people in your organization. Each person holds theirs in their own wallet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/tokenize"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "tokenize",
  description,
  cta: { label: "Talk to us", href: "/contact" },
  steps: [
    { title: "Choose a credential", description: "Certificates stay with one person. Tickets and membership cards can be passed on." },
    { title: "Prepare the list", description: "Collect the email addresses of the people who will receive it." },
    { title: "Issue", description: "Send it from the Launchpad, or from your own product through the API." },
    { title: "Share", description: "People sign in to medialane.io with their email to see what they received." },
  ],
  example: {
    title: "an association's yearly credentials",
    description: "An association recognizes the 120 people who completed its program this year. In this example, everyone on the list needs a wallet.",
    image: "/img/business.webp",
    rows: [
      { label: "Credential", value: "Certificate" },
      { label: "Recipients", value: "120" },
      { label: "Collection", value: "One for each year" },
      { label: "Each person receives", value: "A certificate in their own wallet" },
    ],
    run: { service: "certificates", count: 120, newCollection: true, newWallets: 120 },
  },
  details: [
    { title: "Schools and training", description: "Certificates for courses and graduations, with one collection for each program." },
    { title: "Events", description: "Tickets with validity dates, sent to a list of recipients." },
    { title: "Associations and clubs", description: "Membership cards with tiers and optional end dates." },
    { title: "Your own product", description: "The API can issue credentials inside your app, with screens you design." },
  ],
  questions: [
    { question: "Do recipients need a wallet?", answer: "A wallet is created for anyone on a Launchpad list who needs one." },
    { question: "Who approves what is issued?", answer: "You do, with the passkey on your wallet." },
    { question: "What does it cost?", answer: "Each action has a price in credits, listed on the pricing page. The Launchpad shows the total before you pay." },
  ],
  related: ["certificates", "tickets", "club"],
  guide: { label: "Certificate Emission guide", href: `${DOCS_URL}/learn/certificate-emission` },
};

export default function ServicesTokenizePage() {
  return <ServiceDetailPage content={content} />;
}
