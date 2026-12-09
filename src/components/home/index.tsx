import { Bot, CircleDollarSign, FileText, Globe, Rocket, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { CodeSample } from "@/components/site/code-sample";
import type { ReactNode } from "react";
import { Heading, Text, TextLink } from "@/components/site/content";
import { Band, Chips, Flow, IconCard, Page, Photo, RaysHero, RecordCard, Stage, Wide, type Hue } from "@/components/site/visuals";
import { LIST_COLLECTIONS } from "@/lib/code-samples";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord, liveFigures } from "@/lib/live-data";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

export const HOME_TITLE = "Programmable IP provider";
export const HOME_DESCRIPTION =
  "Programmable IP is intellectual property whose license terms are recorded with the work, in a form software reads and acts on. An application can read who created a work and what its license allows, then buy the work or a license to it, with payment going directly to the owner.";

const SERVICES: { icon: LucideIcon; hue: Hue; title: string; href: string; description: ReactNode }[] = [
  {
    icon: FileText,
    hue: "blue",
    title: "Tokenization",
    href: "/tokenization",
    description:
      "Any file can be registered as an asset: images, audio, video, documents, software, 3D models and datasets. The asset records its name, file, author, date, license and AI policy when it is created, and it follows the ERC-721 or ERC-1155 standard, so other marketplaces and wallets display it.",
  },
  {
    icon: ShieldCheck,
    hue: "rose",
    title: "IP protection",
    href: "/ip-protection",
    description: `Copyright applies automatically in the ${BERNE_COUNTRIES} countries of the Berne Convention. Each asset's record adds timestamped evidence of who created a work and when, stored on a public network and on IPFS.`,
  },
  {
    icon: Scale,
    hue: "purple",
    title: "Content licensing",
    href: "/licensing",
    description:
      "Every asset carries one of 11 license presets or custom terms, with its territory, AI policy and royalty. Owners agree paid licenses through license requests and sponsorship, and each derivative records its lineage.",
  },
  {
    icon: Bot,
    hue: "maeve",
    title: "Data for AI training",
    href: "/ai-data",
    description:
      "Each asset states whether AI systems may use it: Allowed, Training Only or Not Allowed. Anyone assembling training data can read the origin and terms of every item, and AI agents query them through the API.",
  },
  {
    icon: CircleDollarSign,
    hue: "orange",
    title: "Monetization",
    href: "/monetization",
    description:
      "Owners sell on the marketplace through listings and offers priced in USDC, USDT, ETH, STRK or WBTC, and the asset and the payment change hands in one transaction. Revenue services add limited editions, drops, memberships, tickets, sponsorship and coins.",
  },
  {
    icon: Globe,
    hue: "blue",
    title: "Global markets",
    href: "/global-markets",
    description:
      "Assets trade on other marketplaces and sit in compatible wallets in any country. Funds arrive from other networks through NEAR Intents and Layerswap.",
  },
  {
    icon: Rocket,
    hue: "purple",
    title: "Launchpad for digital assets",
    href: "/launchpad",
    description: (
      <>
        Data Tokenization registers up to 500 items per batch, while IP Ticketing and Certificate Emission send tickets and certificates to up to 500 recipients
        at a time. The Launchpad on <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink> covers single works, editions, drops, clubs and coins.
      </>
    ),
  },
];

export async function HomePage() {
  const [figures, record] = await Promise.all([liveFigures(), assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId)]);
  const totals = figures
    ? [`${figures.collections.toLocaleString("en-US")} collections`, `${figures.assets.toLocaleString("en-US")} assets`, "Live since March 2026"]
    : ["Live since March 2026"];

  return (
    <Page>
      <RaysHero title={HOME_TITLE} description={HOME_DESCRIPTION}>
        <div className="flex justify-center">
          <Chips items={totals} hue="purple" label="Medialane today" />
        </div>
      </RaysHero>

      <Wide>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <div key={service.title} className={index === 0 ? "md:col-span-2" : index === SERVICES.length - 1 ? "lg:col-span-2" : undefined}>
              <IconCard {...service} />
            </div>
          ))}
        </div>
      </Wide>

      <Band
        title="Terms recorded with the work"
        hue="purple"
        description={
          <>
            <p>
              A royalty set by the creator is paid on every resale, and an AI agent can check a dataset&apos;s AI policy before training on it. This works for
              any creative work or dataset, one at a time or as a whole catalog.
            </p>
            {typeof record === "string" ? null : <p>This is the live record of the photograph {EXAMPLE_ASSET.name}.</p>}
          </>
        }
        aside={
          <div className="w-full max-w-[36rem]">
            <Photo image="/img/registration.webp" className="aspect-[4/3] sm:w-[88%]" />
            {typeof record === "string" ? null : (
              <div className="relative -mt-16 ml-auto w-[94%] sm:-mt-32 sm:w-[86%]">
                <RecordCard record={record} />
              </div>
            )}
          </div>
        }
      />

      <Wide className="space-y-12">
        <Stage hue="blue" className="px-6 py-12 sm:px-10">
          <Flow
            label="Medialane through the API"
            nodes={[
              { title: "Your product", icon: "app" },
              { title: "Medialane services", icon: "medialane", link: "API" },
              { title: "AI agents", icon: "agent", link: "API" },
            ]}
          />
        </Stage>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="space-y-6">
            <Heading title="API and SDK" />
            <Text>
              <p>
                Every service is available through the public API and the TypeScript SDK, paid per call with credits. AI agents hold their own wallet
                and pay for calls in USDC.
              </p>
              <p>
                <TextLink href="/developers">Developers</TextLink>, <TextLink href="/agents">AI agents</TextLink>
              </p>
            </Text>
          </div>
          <CodeSample samples={LIST_COLLECTIONS} />
        </div>
      </Wide>

      <Wide>
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Photo image="/img/payments.webp" />
          <div className="space-y-6">
            <Heading title="Open infrastructure" />
            <Text>
            <p>
              Medialane runs on Starknet, where every transaction is proven and verified on Ethereum. The marketplace contracts are fee-free and fixed at
              deployment, assets and payments move directly between users, and the code is open source.
            </p>
            <p>
              <TextLink href="/infrastructure">Open infrastructure</TextLink>
            </p>
            </Text>
          </div>
        </section>
      </Wide>
    </Page>
  );
}
