import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { livePricing } from "@/lib/live-data";
import { creditsLabel, groupPricing, type PriceRow } from "@/lib/pricing-groups";
import { Facts, Split, Stacked } from "@/components/site/content";
import { Page, SimpleHeader, Wide } from "@/components/site/visuals";

const title = "Pricing";
const description =
  "Launchpad services and API calls are paid with credits, bought with USDC. One credit is $0.01.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/pricing"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane pricing" }),
};

const priceRows = (rows: PriceRow[]) => rows.map((row) => ({ label: row.label, value: creditsLabel(row.credits) }));

export default async function PricingPage() {
  const pricing = await livePricing();
  const { runs, api } = groupPricing(pricing?.pricing.rules);

  return (
    <Page>
      <SimpleHeader title={title} description={description} />
      <Wide className="space-y-24 lg:space-y-32">

      {pricing && runs.length > 0 ? (
        <Split title="Launchpad" description="The price of each action in a Launchpad service, with network costs included.">
          <Facts rows={priceRows(runs)} />
        </Split>
      ) : null}

      {api.length > 0 ? (
        <Split title="API calls" description="Calls made with an API key use the same credits.">
          <Facts rows={priceRows(api)} />
        </Split>
      ) : null}

      {runs.length === 0 && api.length === 0 ? (
        <Stacked title="Prices are unavailable right now" description="The price list could not be loaded. Please try again in a moment." />
      ) : null}
      </Wide>
    </Page>
  );
}
