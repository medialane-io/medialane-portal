import type { Metadata } from "next";
import { Coins, Handshake, Layers, ShoppingBag, Ticket, Users } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { SaleSplit, SettlementLanes } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Monetization";
const description =
  "Earn from creative work and data in more ways than a single sale: editions, drops, memberships, tickets, licenses, sponsorships and coins, with payment straight to the owner.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/monetization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const WAYS = [
  {
    icon: ShoppingBag,
    hue: "blue" as const,
    title: "Sales and offers",
    description: "List a work at a fixed price, or accept offers from buyers. Buyers can bundle several works in one checkout.",
  },
  {
    icon: Layers,
    hue: "purple" as const,
    title: "Editions and drops",
    description: "Release a set number of copies, or a new collection within a sale window, at a fixed price or for free, with an optional allowlist.",
  },
  {
    icon: Users,
    hue: "maeve" as const,
    title: "Memberships",
    description: "Sell membership tiers. Members own their cards, can resell them, and unlock content only owners can open.",
  },
  {
    icon: Ticket,
    hue: "orange" as const,
    title: "Tickets",
    description: "Sell event tickets with their own supply and validity dates. Holders can resell them on the marketplace.",
  },
  {
    icon: Handshake,
    hue: "rose" as const,
    title: "Licenses and sponsorship",
    description: "Agree paid licenses directly with buyers, or accept sponsorship of a work in exchange for a license the sponsor owns.",
  },
  {
    icon: Coins,
    hue: "blue" as const,
    title: "Creator coins",
    description: "Launch a coin with a fixed supply and permanently locked liquidity, so supporters can buy and sell it at any time.",
  },
];

const SALE_FACTS = [
  { title: "Listing", description: "The owner sets a price in USDC, USDT, ETH, STRK or WBTC. Buyers see it in US dollars." },
  { title: "Payment", description: "The buyer pays in any of the five currencies. If it differs from the listing, it is converted within the purchase." },
  { title: "Settlement", description: "The asset goes to the buyer and the payment to the seller in a single transaction. If either fails, nothing moves." },
  { title: "Resale", description: "Each time the work is resold through the marketplace, the creator receives the royalty they set." },
];

const FEES = [
  { label: "Platform fee", value: "1% of completed sales and accepted sponsorships, paid to the Creators Fund" },
  { label: "Smart contract fees", value: "None" },
  { label: "Creator royalty", value: "Set by the creator, paid on every marketplace sale" },
  { label: "Payment", value: "Straight to the seller's wallet, in the same transaction" },
];

const QUESTIONS = [
  {
    question: "Is the seller paid immediately?",
    answer: <p>Yes. The payment reaches the seller in the same transaction that delivers the asset to the buyer. Medialane never holds the funds.</p>,
  },
  {
    question: "Are several currencies accepted?",
    answer: <p>Yes: USDC and USDT, which track the US dollar, and ETH, STRK and WBTC. Prices are always shown in US dollars as well.</p>,
  },
  {
    question: "Are royalties paid automatically?",
    answer: (
      <p>
        On the Medialane marketplace, yes. When a collection sets a royalty, the marketplace pays it to the creator on every sale, up to a maximum the seller agrees to. Other marketplaces
        decide for themselves whether to pay it.
      </p>
    ),
  },
  {
    question: "Can works also be sold on other marketplaces?",
    answer: <p>Yes. Assets follow open standards, so their owners can also list them on other marketplaces and hold them in any compatible wallet.</p>,
  },
];

export default function MonetizationPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<SaleSplit />} />

      <Wide>
        <PhotoSplit image="/img/payments-marketplace-monetization.webp">
          <div className="space-y-5 text-pretty text-[1.1875rem] leading-relaxed text-foreground/75">
            <p>
              Once a work is registered, its ownership and license are on public record, so it can be sold like any other property. A smart contract, software
              on the blockchain, transfers the asset and the payment together, so neither side has to trust the other.
            </p>
            <p>The creator&apos;s royalty is part of every marketplace sale, so creators keep earning as their work changes hands, not only on the first sale.</p>
          </div>
        </PhotoSplit>
      </Wide>

      <Wide className="space-y-12">
        <Heading title="Revenue models">Every model is available through the API.</Heading>
        <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {WAYS.map((way) => (
            <li key={way.title} className="flex gap-5">
              <span
                aria-hidden
                style={{ background: `hsl(var(--brand-${way.hue}))` }}
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white"
              >
                <way.icon className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-foreground">{way.title}</h3>
                <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{way.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Settlement of a sale">The asset and the payment cross in a single transaction. If either side fails, nothing moves.</Heading>
        <SettlementLanes />
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {SALE_FACTS.map((fact) => (
            <div key={fact.title}>
              <dt className="font-display text-lg font-semibold text-foreground">{fact.title}</dt>
              <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{fact.description}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Band
        title="Fees"
        hue="orange"
        description={
          <>
            <p>
              The smart contracts charge nothing. A 1% platform fee on completed sales and accepted sponsorships goes to the Creators Fund, which supports
              creators on Medialane.
            </p>
            <p>
              Launchpad services and API calls are paid separately with credits, listed on <TextLink href="/pricing">Pricing</TextLink>.
            </p>
          </>
        }
        aside={
          <dl className="grid w-full max-w-[34rem] gap-3 sm:grid-cols-2">
            {FEES.map((fee) => (
              <div key={fee.label} className="rounded-2xl bg-background p-5">
                <dt className="text-sm text-foreground/55">{fee.label}</dt>
                <dd className="mt-1 text-pretty font-medium leading-snug text-foreground">{fee.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Wide>
        <section className="max-w-4xl">
          <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem]">Built for communities</h2>
          <p className="mt-4 text-balance font-display text-[1.5rem] font-medium leading-snug text-foreground/80 sm:text-[1.85rem]">
            Memberships, tickets, editions and coins let a community fund a work and hold part of it, and resell that share at any time. Medialane calls this
            creator capital markets: liquidity for creative work, owned by the people who support it.
          </p>
        </section>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Monetization for businesses and platforms"
        description="Editions, memberships, tickets and licensing at scale, or marketplace features inside an existing product through the API."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
