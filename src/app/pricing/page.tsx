import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { tierRows } from "@/lib/mdln-tiers";
import { livePricing } from "@/lib/live-data";
import { creditsLabel, groupPricing, type PriceRow } from "@/lib/pricing-groups";
import { CostCalculator } from "@/components/site/cost-calculator";
import { ContentPage, Facts, PageIntro, Questions, Split, Stacked } from "@/components/site/content";

const title = "Pricing";
const description =
  "Services are paid with credits, which you buy with USDC. One credit is one cent, and holding MDLN lowers the rate.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/pricing"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane pricing" }),
};

const QUESTIONS = [
  { question: "When do I see the total?", answer: "The Launchpad shows the total for a run before you pay." },
  { question: "Who needs a wallet?", answer: "Recipients who are new to Medialane. People who already have an account receive the asset in the wallet they have." },
  { question: "What happens to credits a run does not use?", answer: "They are refunded to your balance when the run ends or is cancelled." },
  { question: "Do AI agents pay the same prices?", answer: "Yes. The same price list applies to people and agents." },
  { question: "What does medialane.io cost?", answer: "Creating and listing on medialane.io is free. A 1% fee applies to completed sales and goes to the creators fund." },
];

const priceRows = (rows: PriceRow[]) => rows.map((row) => ({ label: row.label, value: creditsLabel(row.credits) }));

export default async function PricingPage() {
  const pricing = await livePricing();
  const mdln = pricing ? tierRows(pricing.mdln?.tiers, pricing.creditsPerUsdc) : [];
  const { runs, api } = groupPricing(pricing?.pricing.rules);

  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/payments.webp" primary={{ label: "Open the Launchpad", href: "/launchpad" }} secondary={{ label: "Your account", href: "/account" }} />

      {pricing && runs.length > 0 ? (
        <>
          <Stacked title="Estimate a run" description="Choose a Launchpad service and its size to see what it costs.">
            <CostCalculator rules={pricing.pricing.rules} />
          </Stacked>
          <Split title="Launchpad" description="The price of each action in a run, with network costs included.">
            <Facts rows={priceRows(runs)} />
          </Split>
        </>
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
