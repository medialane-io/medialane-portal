import type { Metadata } from "next";
import { ArrowLeftRight, Bot, Clock, Coins, DoorOpen, Globe, Image as ImageIcon, Layers, Lock, ShieldCheck, Ticket, Users, Wallet } from "lucide-react";
import { Heading } from "@/components/site/content";
import { AsideHeader, Band, IconCard, Page, Steps, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Global markets";
const description =
  "Creative work and data registered on Medialane become digital assets, bought, sold and licensed on onchain markets that reach people, companies and AI agents everywhere.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/global-markets"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const ALWAYS_ON = [
  { icon: Clock, title: "Open around the clock", text: "No opening hours, holidays or settlement days." },
  { icon: Globe, title: "Buyers in every country", text: "One market, reachable from anywhere online." },
  { icon: Wallet, title: "A wallet is enough", text: "No account approval, bank or broker in between." },
  { icon: ArrowLeftRight, title: "One transaction", text: "The asset and the payment change hands together." },
];

const STEPS = [
  { title: "Register", description: "The work becomes a digital asset that records its author, date, license and AI policy." },
  { title: "List", description: "The owner sets a price, or accepts offers, and the asset is visible to buyers worldwide." },
  { title: "Trade", description: "Buyers anywhere pay and receive the asset in one transaction, and can resell it later." },
  { title: "Earn again", description: "On every resale through the marketplace, the creator receives the royalty they set." },
];

const TRADED = [
  { icon: ImageIcon, hue: "blue" as const, title: "Works and collections", description: "Photographs, art, music, video and documents, one by one or as a collection." },
  { icon: Layers, hue: "purple" as const, title: "Limited editions", description: "A set number of identical copies of a work, each owned and resold on its own." },
  { icon: ShieldCheck, hue: "rose" as const, title: "Licenses", description: "Licenses agreed through sponsorship become assets of their own, which can be transferred and resold." },
  { icon: Users, hue: "maeve" as const, title: "Memberships", description: "Club cards that give access to a creator's community, which members can resell." },
  { icon: Ticket, hue: "orange" as const, title: "Tickets", description: "Event tickets with their own supply and dates, traded like any other asset." },
  { icon: Coins, hue: "blue" as const, title: "Creator coins", description: "Fixed-supply coins with liquidity locked permanently, traded around the clock." },
  { icon: Bot, hue: "purple" as const, title: "Data for AI", description: "Datasets and catalogs whose AI policy any agent can read before it buys or licenses them." },
];

const CURRENCIES = ["USDC", "USDT", "ETH", "STRK", "WBTC"];

export default function GlobalMarketsPage() {
  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Explore the marketplace", href: CONSUMER_APP_URL },
          { label: "Monetization", href: "/monetization" },
        ]}
        aside={
          <ul className="scene-hero on-dark grid w-full max-w-[34rem] gap-6 rounded-[2rem] p-8 sm:grid-cols-2 sm:p-10">
            {ALWAYS_ON.map(({ icon: Icon, title: name, text }) => (
              <li key={name} className="space-y-2">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="font-display text-lg font-semibold leading-snug">{name}</p>
                <p className="text-[0.9375rem] leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        }
      />

      <Wide className="space-y-10">
        <Heading title="From a work to a global asset">Once registered, a work can be sold and resold by anyone, anywhere, with its terms attached.</Heading>
        <Steps steps={STEPS} />
      </Wide>

      <Wide className="space-y-10">
        <Heading title="What trades on the market">Every kind of asset Medialane creates can be listed, bought and sold.</Heading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRADED.map((item, index) => (
            <div key={item.title} className={index === 0 ? "lg:col-span-2" : undefined}>
              <IconCard {...item} />
            </div>
          ))}
        </div>
      </Wide>

      <Band
        title="One asset, many markets"
        hue="purple"
        description={
          <>
            <p>
              Assets follow open token standards, so they are not locked into one platform. The same asset can be listed on Medialane, shown on other
              marketplaces and held in any compatible wallet, and its record and license go with it.
            </p>
            <p>Prices are set in one of five currencies and shown in US dollars, so a buyer and a seller in different countries see the same price.</p>
          </>
        }
        aside={
          <ul aria-label="Currencies" className="grid w-full max-w-[30rem] grid-cols-2 gap-3 sm:grid-cols-3">
            {CURRENCIES.map((symbol) => (
              <li key={symbol} className="surface px-5 py-6 text-center font-display text-2xl font-semibold text-foreground">
                {symbol}
              </li>
            ))}
          </ul>
        }
      />

      <Wide className="space-y-10">
        <Heading title="Onchain, online and censorship resistant">
          The market runs on smart contracts on a public blockchain, not on a company&apos;s servers. What the contracts allow, they allow for everyone.
        </Heading>
        <div className="grid gap-5 md:grid-cols-3">
          <IconCard
            icon={Lock}
            hue="blue"
            title="No administrator"
            description="The marketplace contracts are fixed at deployment, with no administrator. No one can change their rules, freeze a payment or reverse a completed sale."
          />
          <IconCard
            icon={DoorOpen}
            hue="purple"
            title="Permissionless"
            description="Anyone with a wallet can create, list, buy and sell, from any country, without signing up or asking for approval."
          />
          <IconCard
            icon={ShieldCheck}
            hue="rose"
            title="Public and verifiable"
            description="Every record and every trade is public, so anyone can check who owns an asset and how it changed hands, without trusting the platform."
          />
        </div>
      </Wide>
    </Page>
  );
}
