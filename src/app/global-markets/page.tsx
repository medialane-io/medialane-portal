import type { Metadata } from "next";
import { ArrowLeftRight, Bot, Clock, Coins, Globe, Image as ImageIcon, Layers, ShieldCheck, Ticket, Users, Wallet } from "lucide-react";
import { Heading } from "@/components/site/content";
import { AsideHeader, Band, Page, PhotoSplit, Wide } from "@/components/site/visuals";
import { AlwaysOpenDial } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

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

const TRADED: { icon: typeof Bot; hue: string; title: string; description: string; kind: string }[] = [
  { icon: ImageIcon, hue: "blue", title: "Works and collections", description: "Photographs, art, music, video and documents, one by one or as a collection." , kind: "One of a kind" },
  { icon: Layers, hue: "purple", title: "Limited editions", description: "A set number of identical copies of a work, each owned and resold on its own." , kind: "Edition" },
  { icon: ShieldCheck, hue: "rose", title: "Licenses", description: "Licenses agreed through sponsorship become assets of their own, which can be transferred and resold." , kind: "One of a kind" },
  { icon: Users, hue: "maeve", title: "Memberships", description: "Club cards that give access to a creator's community, which members can resell." , kind: "Edition" },
  { icon: Ticket, hue: "orange", title: "Tickets", description: "Event tickets with their own supply and dates, traded like any other asset." , kind: "Edition" },
  { icon: Coins, hue: "blue", title: "Creator coins", description: "Fixed-supply coins with liquidity locked permanently, traded around the clock." , kind: "Coin" },
  { icon: Bot, hue: "purple", title: "Data for AI", description: "Datasets and catalogs whose AI policy any agent can read before it buys or licenses them." , kind: "One of a kind" },
];

const CURRENCIES = ["USDC", "USDT", "ETH", "STRK", "WBTC"];

const PROPERTIES = [
  {
    title: "No administrator",
    text: "The marketplace contracts are fixed at deployment, with no administrator. No one can change their rules, freeze a payment or reverse a completed sale.",
  },
  { title: "Permissionless", text: "Anyone with a wallet can create, list, buy and sell, from any country, without signing up or asking for approval." },
  {
    title: "Public and verifiable",
    text: "Every record and every trade is public, so anyone can check who owns an asset and how it changed hands, without trusting the platform.",
  },
];

export default function GlobalMarketsPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<AlwaysOpenDial />} />

      <Wide>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ALWAYS_ON.map(({ icon: Icon, title: name, text }) => (
            <li key={name} className="flex gap-4">
              <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-[hsl(var(--brand-blue))]" strokeWidth={1.8} />
              <div>
                <p className="font-display text-lg font-semibold leading-snug text-foreground">{name}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-foreground/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide className="space-y-10">
        <PhotoSplit image="/img/content-creator-video.webp">
          <Heading title="Assets on the market">Every kind of asset Medialane creates can be listed, bought and sold.</Heading>
        </PhotoSplit>
        <ul className="space-y-3 md:hidden">
          {TRADED.map(({ icon: Icon, hue, title: name, description: text, kind }) => (
            <li key={name} className="rounded-[1.5rem] bg-foreground/[0.035] p-5">
              <p className="flex items-center gap-3">
                <span aria-hidden style={{ background: `hsl(var(--brand-${hue}))` }} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white">
                  <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
                </span>
                <span className="font-display text-lg font-semibold text-foreground">{name}</span>
                <span className="ml-auto text-sm font-medium text-foreground/60">{kind}</span>
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/70">{text}</p>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <table className="w-full border-separate border-spacing-y-1.5 text-left">
            <thead>
              <tr className="text-sm text-foreground/55">
                <th scope="col" className="px-5 pb-2 font-medium">Asset</th>
                <th scope="col" className="px-5 pb-2 font-medium">Description</th>
                <th scope="col" className="px-5 pb-2 font-medium">Traded as</th>
              </tr>
            </thead>
            <tbody>
              {TRADED.map(({ icon: Icon, hue, title: name, description: text, kind }) => (
                <tr key={name} className="[&>*]:bg-foreground/[0.035]">
                  <th scope="row" className="whitespace-nowrap rounded-l-2xl px-5 py-4 align-middle">
                    <span className="flex items-center gap-3">
                      <span aria-hidden style={{ background: `hsl(var(--brand-${hue}))` }} className="grid h-9 w-9 place-items-center rounded-xl text-white">
                        <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
                      </span>
                      <span className="font-display text-lg font-semibold text-foreground">{name}</span>
                    </span>
                  </th>
                  <td className="px-5 py-4 align-middle text-[0.9375rem] leading-relaxed text-foreground/70">{text}</td>
                  <td className="whitespace-nowrap rounded-r-2xl px-5 py-4 align-middle text-[0.9375rem] font-medium text-foreground">{kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
          <ul aria-label="Currencies" className="grid w-full max-w-[34rem] grid-cols-5 gap-2 rounded-[2rem] bg-background p-3">
            {CURRENCIES.map((symbol, index) => (
              <li
                key={symbol}
                style={{ background: `hsl(var(${["--brand-blue", "--brand-purple", "--brand-maeve", "--brand-rose", "--brand-orange"][index]}))` }}
                className="grid aspect-[3/4] place-items-center rounded-[1.4rem] font-display text-lg font-semibold text-white sm:text-xl"
              >
                {symbol}
              </li>
            ))}
          </ul>
        }
      />

      <Wide className="space-y-12">
        <Heading title="Onchain, online and censorship resistant">
          The market runs on smart contracts on a public blockchain, not on a company&apos;s servers. The contracts apply the same rules to everyone.
        </Heading>
        <dl className="space-y-10">
          {PROPERTIES.map((property) => (
            <div key={property.title} className="grid gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
              <dt className="font-display text-[1.75rem] font-semibold leading-tight text-foreground sm:text-[2rem]">{property.title}</dt>
              <dd className="max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 md:pt-2">{property.text}</dd>
            </div>
          ))}
        </dl>
      </Wide>
    </Page>
  );
}
