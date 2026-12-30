import type { Metadata } from "next";
import { Coins, Handshake, Layers, ShoppingBag, Ticket, Users } from "lucide-react";
import { Heading } from "@/components/site/content";
import { AsideHeader, Band, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { SaleSplit, SettlementLanes } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Monetization";
const description =
  "Services for creators and owners to monetize their work.";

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
    title: "Listings and offers",
    description: "Works listed at a fixed price, with the option to receive offers. Buyers can pay for several works in one checkout.",
  },
  {
    icon: Layers,
    hue: "purple" as const,
    title: "Editions and releases",
    description: "A set number of copies of a work, or a collection offered for a limited time.",
  },
  {
    icon: Users,
    hue: "maeve" as const,
    title: "Memberships",
    description: "Membership cards with access to reserved content. Members can offer their card for resale.",
  },
  {
    icon: Ticket,
    hue: "orange" as const,
    title: "Tickets",
    description: "Event tickets with a set supply and validity dates.",
  },
  {
    icon: Handshake,
    hue: "rose" as const,
    title: "Licenses and sponsorship",
    description: "Paid licenses agreed with the owner, and sponsorships in exchange for a license.",
  },
  {
    icon: Coins,
    hue: "blue" as const,
    title: "Creator coins",
    description: "Coins with a fixed supply and permanently locked liquidity.",
  },
];

const QUESTIONS = [
  {
    question: "When does the owner receive the payment?",
    answer: <p>In the same transaction that delivers the asset to the buyer.</p>,
  },
  {
    question: "Which currencies are accepted?",
    answer: <p>Payments are made in digital currencies: USDC, USDT, ETH, STRK and WBTC. Prices are also shown in US dollars.</p>,
  },
  {
    question: "How do creator royalties work?",
    answer: (
      <p>
        A creator can set a royalty for a collection. The Medialane marketplace applies it to sales, up to a maximum the seller agrees to. 
      </p>
    ),
  },
  {
    question: "Where else can works be listed?",
    answer: <p>Assets follow open standards, so owners can list them on other marketplaces and hold them in any compatible wallet.</p>,
  },
];

export default function MonetizationPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<SaleSplit />} actions={[{ label: "Contact the team", href: "/contact" }, { label: "Explore the API", href: "/developers" }]} />

      <Wide>
        <PhotoSplit image="/img/payments-marketplace-monetization.webp">
          <div className="space-y-5 text-pretty text-[1.1875rem] leading-relaxed text-foreground/75">
            <p>
              A registered work has its owner and license on public record. The owner can list it on the marketplace or receive license requests.
            </p>
            <p>Creators can also set a royalty for resales on the Medialane marketplace, within the limit the seller accepts.</p>
          </div>
        </PhotoSplit>
      </Wide>

      <Wide className="space-y-12">
        <Heading title="Revenue models">Options for offering a registered work, also available through the API.</Heading>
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
        <Heading title="Atomic settlement">Payment and ownership transfer together, in a single transaction.</Heading>
        <SettlementLanes />
      </Wide>

      <Band
        title="Fees"
        hue="orange"
        description={<p>The smart contracts are free to use. Monetization services in the Medialane apps have a 1% fee, which goes to the Creators Fund.</p>}
      />

      <Wide>
        <section className="max-w-4xl">
          <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem]">Communities</h2>
          <p className="mt-4 text-balance font-display text-[1.5rem] font-medium leading-snug text-foreground/80 sm:text-[1.85rem]">
            Memberships and editions are ways for a community to support a creator.
          </p>
        </section>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Monetization for businesses and platforms"
        description="The team can help plan a release or an integration with an existing product."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
