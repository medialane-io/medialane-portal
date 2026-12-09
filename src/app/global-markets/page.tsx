import type { Metadata } from "next";
import { ContentPage, PageIntro, Rows, Split, Stacked, Text } from "@/components/site/content";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "Global markets";
const description = "Assets, licenses and payments work across borders, on open standards and a public network.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/global-markets"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const FUNDING = [
  {
    title: "NEAR Intents",
    description: "Converts USDC from Base, Arbitrum or Ethereum, USDT from Ethereum, ETH, or Bitcoin into STRK on Starknet.",
  },
  {
    title: "Layerswap",
    description: "Transfers funds from exchanges and from other networks.",
  },
];

export default function GlobalMarketsPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

      <Split title={`Copyright in ${BERNE_COUNTRIES} countries`}>
        <Text>
          <p>
            Berne copyright applies in {BERNE_COUNTRIES} countries, and each asset&apos;s license states the territory it covers: worldwide or one of five
            regions.
          </p>
        </Text>
      </Split>

      <Split title="Open standards">
        <Text>
          <p>Because assets use open standards, they can be listed on other marketplaces and held in compatible wallets in any country.</p>
        </Text>
      </Split>

      <Split title="Currencies">
        <Text>
          <p>
            Prices are set in USDC, USDT, ETH, STRK or WBTC and shown in USD, so a buyer and a seller in different countries pay and receive the same currency.
          </p>
        </Text>
      </Split>

      <Stacked title="Funding from other networks">
        <Rows items={FUNDING} />
      </Stacked>

      <Split title="A public network">
        <Text>
          <p>Records live on a public network that is reachable from every country, and AI agents license and settle through the same API from anywhere.</p>
        </Text>
      </Split>
    </ContentPage>
  );
}
