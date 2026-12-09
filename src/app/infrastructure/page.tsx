import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, Points, ReadMore, Rows, Split, Stacked } from "@/components/site/content";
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
  { title: "Collections and editions", description: "Single works, limited editions and catalogs, with license terms and an AI policy." },
  { title: "Drops", description: "Releases with a price, a supply and dates. An allowlist is optional." },
  { title: "Tickets", description: "Event tickets with their own supply and validity dates." },
  { title: "Memberships", description: "Membership cards with tiers, which members can resell." },
  { title: "Certificates and badges", description: "Non-transferable records of a course, an event or a contribution." },
  { title: "Sponsorship", description: "Sponsors pay the owner of a work and receive a license." },
  { title: "Coins", description: "Fixed-supply coins with permanently locked liquidity." },
  { title: "Marketplace", description: "Listings, offers and counter-offers, with creator royalties on resales." },
];

const IN_YOUR_PRODUCT = [
  { title: "Accounts", description: "Customers can sign in with an email address or a wallet." },
  { title: "Approvals", description: "Customers approve actions from their own wallet, using a passkey such as Face ID or Touch ID." },
  { title: "Files", description: "Media and metadata are uploaded to IPFS through the API." },
  { title: "Data", description: "Ownership, sales and offers can be read for portfolios and galleries." },
  { title: "Standards", description: "Assets follow open token standards, which other marketplaces and wallets can read." },
  { title: "Source code", description: "The SDK and the contracts are public on GitHub." },
];

export default function InfrastructurePage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/business.webp" primary={{ label: "Talk to us", href: "/contact" }} secondary={{ label: "Developers", href: "/developers" }} />
      <Stacked title="Features you can add">
        <Rows items={FEATURES} />
      </Stacked>
      <Split title="In your product" description="How the pieces fit into an app your customers already use.">
        <Points items={IN_YOUR_PRODUCT} />
      </Split>
      <ReadMore
        links={[
          { label: "Developer docs", href: `${DOCS_URL}/dev` },
          { label: "Architecture", href: `${DOCS_URL}/dev/architecture` },
          { label: "SDK on GitHub", href: "https://github.com/medialane-io/medialane-sdk" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </ContentPage>
  );
}
