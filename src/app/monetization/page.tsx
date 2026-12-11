import type { Metadata } from "next";
import { Coins, Handshake, Layers, ShoppingBag, Ticket, Users } from "lucide-react";
import { Facts, Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, NextStep, Page, PlainTerms, Questions, Steps, UseCases, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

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

const HIGHLIGHTS = [
  { title: "Paid at once", text: "The seller is paid in the same transaction that delivers the asset." },
  { title: "Royalty included", text: "The creator's share is paid automatically on every marketplace resale." },
  { title: "Never held", text: "Medialane never holds assets or funds at any point." },
];

const SALE_STEPS = [
  { title: "List", description: "The owner sets a price in USDC, USDT, ETH, STRK or WBTC. Buyers see it in US dollars." },
  { title: "Pay", description: "The buyer pays in any of the five currencies. If it differs from the listing, it is converted within the purchase." },
  { title: "Settle", description: "The asset goes to the buyer and the payment to the seller in a single transaction. If either fails, nothing moves." },
  { title: "Earn again", description: "Each time the work is resold through the marketplace, the creator receives the royalty they set." },
];

const FEES = [
  { label: "Platform fee", value: "1% of completed sales and accepted sponsorships, paid to the Creators Fund" },
  { label: "Smart contract fees", value: "None" },
  { label: "Creator royalty", value: "Set by the creator, paid on every marketplace sale" },
  { label: "Payment", value: "Straight to the seller's wallet, in the same transaction" },
];

const QUESTIONS = [
  {
    question: "When does the seller receive the payment?",
    answer: <p>Immediately. The payment reaches the seller in the same transaction that delivers the asset to the buyer. Medialane never holds the funds.</p>,
  },
  {
    question: "Which currencies can buyers use?",
    answer: <p>USDC and USDT, which track the US dollar, and ETH, STRK and WBTC. Prices are always shown in US dollars as well.</p>,
  },
  {
    question: "How are royalties paid?",
    answer: (
      <p>
        When a collection sets a royalty, the Medialane marketplace pays it to the creator on every sale, up to a maximum the seller agrees to. Other marketplaces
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
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Start selling", href: CONSUMER_APP_URL },
          { label: "Talk to us", href: "/contact" },
        ]}
        aside={
          <div className="scene-hero on-dark w-full max-w-[32rem] rounded-[1.75rem] p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Every sale</p>
            <ul className="mt-6 space-y-5">
              {HIGHLIGHTS.map((item) => (
                <li key={item.title}>
                  <p className="font-display text-lg font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-white/70">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-7 flex flex-wrap gap-2">
              {["USDC", "USDT", "ETH", "STRK", "WBTC"].map((currency) => (
                <span key={currency} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  {currency}
                </span>
              ))}
            </p>
          </div>
        }
      />

      <PlainTerms title="How creative work earns onchain">
        <p>
          Once a work is registered, its ownership and license are on public record, so it can be sold like any other property. Software on the blockchain,
          called a smart contract, transfers the asset and the payment together, so neither side has to trust the other.
        </p>
        <p>
          The creator&apos;s royalty is part of every sale through the marketplace, so creators keep earning as their work changes hands, not only the first
          time it is sold.
        </p>
      </PlainTerms>

      <UseCases title="Ways to earn" description="Every one of these is available on medialane.io and through the API." items={WAYS} />

      <Wide className="space-y-10">
        <Heading title="How a sale works" />
        <Steps steps={SALE_STEPS} />
      </Wide>

      <Band
        title="Clear, low fees"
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
          <div className="surface w-full max-w-[34rem] p-7 sm:p-8">
            <Facts rows={FEES} />
          </div>
        }
      />

      <Wide>
        <section className="surface grid gap-6 p-8 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14 lg:p-12">
          <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem]">Built for communities</h2>
          <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/75">
            Memberships, tickets, editions and coins let a community fund a work and hold part of it, and resell that share at any time. Medialane calls this
            creator capital markets: liquidity for creative work, owned by the people who support it.
          </p>
        </section>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Start earning from creative work"
        description="List a work on medialane.io today, or talk to the team about editions, memberships and licensing at scale."
        actions={[
          { label: "Start selling", href: CONSUMER_APP_URL },
          { label: "Talk to us", href: "/contact" },
        ]}
      />
    </Page>
  );
}
