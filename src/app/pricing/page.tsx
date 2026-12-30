import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { livePricing } from "@/lib/live-data";
import { estimateRun, type EstimateInput } from "@/lib/launchpad/estimate";
import { costLabel, creditsLabel, groupPricing, type PriceRow } from "@/lib/pricing-groups";
import { Facts, Split, Stacked } from "@/components/site/content";
import { NextStep, Page, SimpleHeader, Wide } from "@/components/site/visuals";

const title = "Pricing";
const description =
  "Launchpad services and API calls are paid with credits. One credit is $0.01, and the total is shown before payment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/pricing"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane pricing" }),
};

const EXAMPLES: { label: string; input: EstimateInput }[] = [
  { label: "Register a catalog of 100 items", input: { service: "data-tokenization", count: 100, newCollection: true, newWallets: 0 } },
  { label: "Send 100 event tickets to existing accounts", input: { service: "tickets", count: 100, newCollection: true, newWallets: 0 } },
  { label: "Issue 100 certificates, with new accounts for the recipients", input: { service: "certificates", count: 100, newCollection: true, newWallets: 100 } },
];

const priceRows = (rows: PriceRow[]) => rows.map((row) => ({ label: row.label, value: creditsLabel(row.credits) }));

export default async function PricingPage() {
  const pricing = await livePricing();
  const { runs, api } = groupPricing(pricing?.pricing.rules);
  const examples = EXAMPLES.flatMap(({ label, input }) => {
    const estimate = pricing ? estimateRun(pricing.pricing.rules, input) : null;
    return estimate ? [{ label, value: costLabel(estimate.total) }] : [];
  });

  return (
    <Page>
      <SimpleHeader title={title} description={description} />
      <Wide className="space-y-24 lg:space-y-32">

      {examples.length > 0 ? (
        <Split title="Examples" description="Estimates for a service with a new collection. The Launchpad shows the total before payment.">
          <Facts rows={examples} />
        </Split>
      ) : null}

      {pricing && runs.length > 0 ? (
        <Split title="Launchpad" description="The price of each action in a Launchpad service, with all processing costs included.">
          <Facts rows={priceRows(runs)} />
        </Split>
      ) : null}

      {api.length > 0 ? (
        <Split title="API calls" description="Calls made with an API key use the same credits.">
          <Facts rows={priceRows(api)} />
        </Split>
      ) : null}

      <Split title="Paying for credits" description="Credits are added from the account page, with USDC, USDT, ETH or STRK.">
        <Facts rows={[{ label: "One credit", value: "$0.01" }, { label: "100 credits", value: "$1.00" }]} />
      </Split>

      {runs.length === 0 && api.length === 0 ? (
        <Stacked title="Prices are unavailable right now" description="The price list could not be loaded. Please try again in a moment." />
      ) : null}
      </Wide>
      <NextStep
        title="Plan a project"
        description="The team can estimate the cost of a catalog, an event or an integration."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Open the Launchpad", href: "/launchpad" },
        ]}
      />
    </Page>
  );
}
