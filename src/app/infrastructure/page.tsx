import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, Feature, PageIntro, Points, ReadMore, Split, Stacked, Steps } from "@/components/site/content";
import { DOCS_URL } from "@/lib/site";

const title = "Infrastructure";
const description = "Offer tokenization and licensing inside your own product. Your team designs the screens, and the API handles the assets.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/infrastructure"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Infrastructure" }),
};

const FEATURES = [
  {
    title: "Register and license work",
    description: "Customers can create single works, limited editions and catalogs. Each asset keeps its author, license terms and AI policy.",
    image: "/img/creator-studio.webp",
    action: { label: "IP protection", href: "/services/ip" },
  },
  {
    title: "Issue tickets and credentials",
    description: "Tickets have their own supply and validity dates, and membership cards can have tiers. Certificates and badges stay with the person who received them.",
    image: "/img/tickets.webp",
    action: { label: "Credentials for organizations", href: "/services/tokenize" },
  },
  {
    title: "Sell and earn",
    description: "Listings, offers and drops let customers sell to an audience, with creator royalties on resales. Sponsors can also pay the owner of a work for a license.",
    image: "/img/payments.webp",
    action: { label: "Limited editions and drops", href: "/services/nfteditions" },
  },
];

const CUSTOMER_STEPS = [
  { title: "Sign in", description: "Your customer uses an email address or a wallet." },
  { title: "Create", description: "They upload a file and choose its terms on a screen you design." },
  { title: "Approve", description: "They confirm with a passkey, such as Face ID or Touch ID." },
  { title: "Own", description: "The asset arrives in their wallet and can be shown in your product." },
];

const IN_YOUR_PRODUCT = [
  { title: "Files", description: "Media and metadata are uploaded to IPFS through the API." },
  { title: "Data", description: "Ownership, sales and offers can be read for portfolios and galleries." },
  { title: "Standards", description: "Assets follow open token standards, which other marketplaces and wallets can read." },
  { title: "Source code", description: "The SDK and the contracts are public on GitHub." },
];

export default function InfrastructurePage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/business.webp" primary={{ label: "Talk to us", href: "/contact" }} secondary={{ label: "Developers", href: "/developers" }} />
      {FEATURES.map((feature, index) => (
        <Feature key={feature.title} {...feature} imageSide={index % 2 === 0 ? "left" : "right"} />
      ))}
      <Stacked title="What your customer sees">
        <Steps steps={CUSTOMER_STEPS} />
      </Stacked>
      <Split title="In your product" description="How the pieces fit into an app your customers already use.">
        <Points items={IN_YOUR_PRODUCT} />
      </Split>
      <ReadMore
        links={[
          { label: "Partners", href: "/partners" },
          { label: "Developer docs", href: `${DOCS_URL}/dev` },
          { label: "Architecture", href: `${DOCS_URL}/dev/architecture` },
          { label: "SDK on GitHub", href: "https://github.com/medialane-io/medialane-sdk" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </ContentPage>
  );
}
