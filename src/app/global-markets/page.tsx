import type { Metadata } from "next";
import { Figures, Heading, Text } from "@/components/site/content";
import { Chips, DarkBand, Flow, Page, Wide } from "@/components/site/visuals";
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

const REGIONS = ["North America", "Europe", "Asia-Pacific", "Latin America", "Middle East and Africa"];
const CURRENCIES = ["USDC", "USDT", "ETH", "STRK", "WBTC"];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <Heading title={title} />
      {children}
    </div>
  );
}

export default function GlobalMarketsPage() {
  return (
    <Page>
      <DarkBand heading="h1" hue="blue" title={title} description={<p>{description}</p>}>
        <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-10 sm:px-10">
          <p className="text-center text-sm font-medium text-white/60">Funding from other networks</p>
          <Flow
            label="Funding from other networks"
            nodes={[
              { title: "Other networks", icon: "network", note: "USDC from Base, Arbitrum or Ethereum, USDT from Ethereum, ETH, Bitcoin" },
              { title: "NEAR Intents", icon: "bridge", note: "Converts them into STRK", link: "Swap" },
              { title: "Starknet", icon: "medialane", note: "Where Medialane runs", link: "STRK" },
            ]}
          />
          <p className="mx-auto max-w-xl text-center text-[0.9375rem] text-white/70">Layerswap transfers funds from exchanges and from other networks.</p>
        </div>
      </DarkBand>

      <Wide>
        <Figures
          items={[
            { value: String(BERNE_COUNTRIES), label: "Berne Convention countries" },
            { value: "5", label: "Licensing regions, plus worldwide" },
            { value: "5", label: "Currencies for prices and payment" },
          ]}
        />
      </Wide>

      <Wide>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Block title={`Copyright in ${BERNE_COUNTRIES} countries`}>
            <Text>
              <p>
                Berne copyright applies in {BERNE_COUNTRIES} countries, and each asset&apos;s license states the territory it covers: worldwide or one of five
                regions.
              </p>
            </Text>
            <Chips items={REGIONS} hue="blue" label="Regions" />
          </Block>
          <Block title="Currencies">
            <Text>
              <p>
                Prices are set in USDC, USDT, ETH, STRK or WBTC and shown in USD, so a buyer and a seller in different countries pay and receive the same
                currency.
              </p>
            </Text>
            <Chips items={CURRENCIES} hue="orange" label="Currencies" />
          </Block>
          <Block title="Open standards">
            <Text>
              <p>Because assets use open standards, they can be listed on other marketplaces and held in compatible wallets in any country.</p>
            </Text>
          </Block>
          <Block title="A public network">
            <Text>
              <p>Records live on a public network that is reachable from every country, and AI agents license and settle through the same API from anywhere.</p>
            </Text>
          </Block>
        </div>
      </Wide>
    </Page>
  );
}
