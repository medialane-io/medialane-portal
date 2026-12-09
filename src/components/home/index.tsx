import type { ReactNode } from "react";
import { CodeSample } from "@/components/site/code-sample";
import { ContentPage, Figures, PageIntro, Split, Text, TextLink } from "@/components/site/content";
import { LIST_COLLECTIONS } from "@/lib/code-samples";
import { liveFigures } from "@/lib/live-data";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

export const HOME_TITLE = "Programmable IP provider";
export const HOME_DESCRIPTION =
  "Programmable IP is intellectual property whose license terms are recorded with the work, in a form software reads and acts on. An application can read who created a work and what its license allows, then buy the work or a license to it, with payment going directly to the owner.";

function Subject({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <Split title={title}>
      <Text>
        {children}
        <p>
          <TextLink href={href}>{title}</TextLink>
        </p>
      </Text>
    </Split>
  );
}

export async function HomePage() {
  const figures = await liveFigures();

  return (
    <ContentPage>
      <div className="space-y-10">
        <PageIntro title={HOME_TITLE} description={HOME_DESCRIPTION} />
        <Text>
          <p>
            A royalty set by the creator is paid on every resale, and an AI agent can check a dataset&apos;s AI policy before training on it. Medialane provides
            this for any creative work or dataset, one at a time or as a whole catalog.
          </p>
          <p>
            Each Medialane service is available through the API, so businesses and developers build them into their own products and AI agents call them
            directly. The portal&apos;s Launchpad registers catalogs and sends tickets and certificates to lists of recipients. Medialane has been live since
            March 2026.
          </p>
        </Text>
      </div>

      <Subject title="Tokenization" href="/tokenization">
        <p>
          Any file can be registered as an asset: images, audio, video, documents, software, 3D models and datasets. The asset records its name, file, author,
          date, license and AI policy when it is created, and it follows the ERC-721 or ERC-1155 standard, so other marketplaces and wallets display it.
        </p>
        {figures ? (
          <Figures
            items={[
              { value: figures.collections.toLocaleString("en-US"), label: "Collections on Medialane" },
              { value: figures.assets.toLocaleString("en-US"), label: "Assets on Medialane" },
            ]}
          />
        ) : null}
      </Subject>

      <Subject title="IP protection" href="/ip-protection">
        <p>
          Copyright applies automatically in the {BERNE_COUNTRIES} countries of the Berne Convention. A Medialane record adds timestamped evidence of who
          created a work and when. It is stored on a public network and on IPFS, where it stays valid independently of Medialane&apos;s servers.
        </p>
      </Subject>

      <Subject title="Content licensing" href="/licensing">
        <p>
          Every asset carries one of 11 license presets or custom terms, along with its territory, AI policy and royalty. The terms are standard metadata, which
          marketplaces display and software reads. Owners agree paid licenses through license requests and sponsorship, and each derivative records its lineage
          back to the original work.
        </p>
      </Subject>

      <Subject title="Data for AI training" href="/ai-data">
        <p>
          Each asset states whether AI systems may use it: Allowed, Training Only or Not Allowed. Anyone assembling training data can read the origin and terms of
          every item, and AI agents query them through the API.
        </p>
      </Subject>

      <Subject title="Monetization" href="/monetization">
        <p>
          Owners sell on the Medialane marketplace through listings and offers priced in USDC, USDT, ETH, STRK or WBTC, and the asset and the payment change hands
          in one transaction. Revenue services add limited editions, drops, memberships, tickets, sponsorship and coins.
        </p>
      </Subject>

      <Subject title="Launchpad for digital assets" href="/launchpad">
        <p>
          The portal&apos;s Launchpad works from a catalog or a list of recipients. Data Tokenization registers up to 500 items per batch, while IP Ticketing and
          Certificate Emission send tickets and certificates to up to 500 recipients at a time. The Launchpad on{" "}
          <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink> covers single works, editions, drops, clubs and coins.
        </p>
      </Subject>

      <Subject title="Global markets" href="/global-markets">
        <p>
          Assets follow open standards, so they trade on other marketplaces and sit in compatible wallets in any country. Buyers and sellers settle in stablecoins
          and major cryptocurrencies, and funds arrive from other networks through NEAR Intents and Layerswap.
        </p>
      </Subject>

      <Split title="API and SDK">
        <div className="space-y-8">
          <Text>
            <p>
              Every Medialane service is available through the public API and the TypeScript SDK, paid per call with credits. AI agents hold their own wallet and
              pay for calls in USDC.
            </p>
            <p>
              <TextLink href="/developers">Developers</TextLink>, <TextLink href="/agents">AI agents</TextLink>
            </p>
          </Text>
          <CodeSample samples={LIST_COLLECTIONS} />
        </div>
      </Split>

      <Subject title="Open infrastructure" href="/infrastructure">
        <p>
          Medialane runs on Starknet, where every transaction is proven and verified on Ethereum. The marketplace contracts are fee-free and fixed at deployment,
          assets and payments move directly between users, and the code is open source.
        </p>
      </Subject>
    </ContentPage>
  );
}
