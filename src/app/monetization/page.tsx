import type { Metadata } from "next";
import { ContentPage, PageIntro, Rows, Split, Stacked, Table, Text } from "@/components/site/content";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Monetization";
const description = "Owners earn from their work through sales, licenses and revenue services, and payment goes directly to them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/monetization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const MARKETPLACE = [
  {
    title: "Listings and offers",
    description:
      "Owners list assets at a fixed price. Buyers purchase a listing or make an offer on any asset, and owners can reply with a counter-offer. Several assets can be bought in one checkout, and editions can be bought in any quantity up to the remaining supply.",
  },
  {
    title: "Payment",
    description:
      "Prices are set in USDC, USDT, ETH, STRK or WBTC and shown in USD. A buyer holding a different one of these currencies can still pay, and the conversion happens within the purchase.",
  },
  {
    title: "Settlement",
    description:
      "The asset and the payment change hands in the same transaction, from buyer to seller. If either transfer fails, the whole sale is reversed. Assets and funds move directly between the two parties.",
  },
  {
    title: "Royalties",
    description: "When a collection sets a royalty, the marketplace pays it to the creator on every sale, up to a maximum the seller agrees to.",
  },
  {
    title: "Fees",
    description: "A 1% fee on completed sales and accepted sponsorships goes to the Creators Fund. The contracts are fee-free.",
  },
];

const REVENUE = [
  ["Limited editions", "Releases a work in a set number of copies"],
  ["Collection Drop", "Sells a new collection at a fixed price or for free, within a sale window, with an optional allowlist"],
  ["IP Club", "Membership tiers, with cards that members own and can resell"],
  ["IP Tickets", "Event tickets with their own supply and validity dates, which holders can resell"],
  ["IP Sponsorship", "Paid sponsorship licenses on existing works"],
  ["Coin", "A fixed-supply coin launched with its liquidity locked permanently on Ekubo"],
];

export default function MonetizationPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

      <Stacked title="Marketplace">
        <Rows items={MARKETPLACE} />
      </Stacked>

      <Stacked
        title="Revenue services"
        description="These run on medialane.io and through the API. With them a community can fund a work and hold part of it, which Medialane calls creator capital markets."
      >
        <Table head={["Service", "What it does"]} rows={REVENUE} />
      </Stacked>

      <Split title="Holder-only content">
        <Text>
          <p>A collection can include a file, a video or a link that only holders of its assets can open.</p>
        </Text>
      </Split>
    </ContentPage>
  );
}
