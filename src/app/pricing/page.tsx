import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { getMedialaneClient } from "@/lib/medialane-client";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { tierRows, type MdlnTier } from "@/lib/mdln-tiers";
import { groupPricing, type PricingRule } from "@/lib/pricing-groups";
import { ContentPage, Facts, PageIntro, Questions, Rows, Split, Stacked } from "@/components/site/content";

const title = "Pricing";
const description =
  "Services are paid with credits, which you buy with USDC. One credit is one cent, and holding MDLN lowers the rate.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/pricing"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane pricing" }),
};

const SERVICE_COSTS = [
  { title: "Data Tokenization", href: "/services/data-tokenization", description: "An upload for each file, an upload for each item's metadata and a mint for each item. A new collection is added if you create one." },
  { title: "IP Ticketing", href: "/services/tickets", description: "Uploads for the artwork and metadata, a ticket type, and a wallet for each recipient who needs one. A new group is added if you create one." },
  { title: "Certificate Emission", href: "/services/certificates", description: "Uploads for the artwork and metadata, and a wallet for each recipient who needs one. A new collection is added if you create one." },
];

const QUESTIONS = [
  { question: "When do I see the total?", answer: "The Launchpad shows the total for a run before you pay." },
  { question: "What happens to credits a run does not use?", answer: "They are refunded to your balance when the run ends or is cancelled." },
  { question: "Do AI agents pay the same prices?", answer: "Yes. The same price list applies to people and agents." },
  { question: "What does medialane.io cost?", answer: "Creating and listing on medialane.io is free. A 1% fee applies to completed sales and goes to the creators fund." },
];

interface PricingResponse {
  creditsPerUsdc: number;
  mdln?: { tiers: MdlnTier[] };
  pricing: { default: number; rules: PricingRule[] };
}

const livePricing = unstable_cache(
  async (): Promise<PricingResponse | null> => {
    try {
      return await getMedialaneClient().api.portal.pricing();
    } catch {
      return null;
    }
  },
  ["pricing"],
  { revalidate: 300 },
);

const priceRows = (rows: { label: string; credits: number }[]) =>
  rows.map((row) => ({ label: row.label, value: `${row.credits} ${row.credits === 1 ? "credit" : "credits"}` }));

export default async function PricingPage() {
  const pricing = await livePricing();
  const mdln = pricing ? tierRows(pricing.mdln?.tiers, pricing.creditsPerUsdc) : [];
  const { runs, api } = groupPricing(pricing?.pricing.rules);

  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/payments.jpg" primary={{ label: "Open the Launchpad", href: "/launchpad" }} secondary={{ label: "Your account", href: "/account" }} />

      {runs.length > 0 ? (
        <Split title="Launchpad" description="The price of each action in a run.">
          <Facts rows={priceRows(runs)} />
        </Split>
      ) : null}

      {runs.length > 0 ? (
        <Stacked title="What a run includes">
          <Rows items={SERVICE_COSTS} />
        </Stacked>
      ) : null}

      {api.length > 0 ? (
        <Split title="API calls" description="Calls made with your key use the same credits.">
          <Facts rows={priceRows(api)} />
        </Split>
      ) : null}

      {runs.length === 0 && api.length === 0 ? (
        <Stacked title="Prices are unavailable right now" description="The price list could not be loaded. Please try again in a moment." />
      ) : null}

      {mdln.length > 0 ? (
        <Split title="MDLN discount" description="The rate depends on how much MDLN your wallet holds when you deposit.">
          <Facts rows={mdln.map((tier) => ({ label: tier.range, value: tier.rate }))} />
        </Split>
      ) : null}

      <Questions items={QUESTIONS} />
    </ContentPage>
  );
}
