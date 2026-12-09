import type { Metadata } from "next";
import { Coins, Handshake, Layers, PackageOpen, Ticket, Users, type LucideIcon } from "lucide-react";
import { Heading, Text } from "@/components/site/content";
import { BigFigure, Chips, DotList, Flow, GlowHeader, IconCard, Page, Photo, Stage, Wide, type Hue } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Monetization";
const description = "Owners earn from their work through sales, licenses and revenue services, and payment goes directly to them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/monetization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const CURRENCIES = ["USDC", "USDT", "ETH", "STRK", "WBTC"];

const MARKETPLACE = [
  {
    title: "Listings and offers",
    description:
      "Owners list assets at a fixed price. Buyers purchase a listing or make an offer on any asset, and owners can reply with a counter-offer. Several assets can be bought in one checkout, and editions can be bought in any quantity up to the remaining supply.",
    hue: "orange" as const,
  },
  {
    title: "Payment",
    description:
      "Prices are set in USDC, USDT, ETH, STRK or WBTC and shown in USD. A buyer holding a different one of these currencies can still pay, and the conversion happens within the purchase.",
    hue: "rose" as const,
  },
  {
    title: "Royalties",
    description: "When a collection sets a royalty, the marketplace pays it to the creator on every sale, up to a maximum the seller agrees to.",
    hue: "maeve" as const,
  },
];

const REVENUE_SERVICES: { icon: LucideIcon; hue: Hue; title: string; description: string }[] = [
  { icon: Layers, hue: "blue", title: "Limited editions", description: "Releases a work in a set number of copies." },
  {
    icon: PackageOpen,
    hue: "orange",
    title: "Collection Drop",
    description: "Sells a new collection at a fixed price or for free, within a sale window, with an optional allowlist.",
  },
  { icon: Users, hue: "purple", title: "IP Club", description: "Membership tiers, with cards that members own and can resell." },
  { icon: Ticket, hue: "maeve", title: "IP Tickets", description: "Event tickets with their own supply and validity dates, which holders can resell." },
  { icon: Handshake, hue: "rose", title: "IP Sponsorship", description: "Paid sponsorship licenses on existing works." },
  { icon: Coins, hue: "blue", title: "Coin", description: "A fixed-supply coin launched with its liquidity locked permanently on Ekubo." },
];

export default function MonetizationPage() {
  return (
    <Page>
      <GlowHeader title={title} description={description} hue="orange">
        <Chips items={CURRENCIES} hue="orange" label="Currencies" />
      </GlowHeader>

      <Wide className="space-y-14">
        <Stage hue="orange" className="px-6 py-12 sm:px-12 lg:py-16">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-[1.9rem] font-semibold leading-[1.1] sm:text-[2.4rem]">Settlement</h2>
            <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              The asset and the payment change hands in the same transaction, from buyer to seller. If either transfer fails, the whole sale is reversed. Assets
              and funds move directly between the two parties.
            </p>
          </div>
          <Flow
            label="A sale on the marketplace"
            nodes={[
              { title: "Buyer", icon: "user", note: "Pays in one of five currencies" },
              { title: "Marketplace contract", icon: "contract", link: "Payment", note: "Transfers the asset and the payment together" },
              { title: "Seller", icon: "wallet", link: "Payment", note: "Receives the payment, the creator the royalty" },
            ]}
          />
        </Stage>
        <section className="grid items-center gap-10 pt-6 lg:grid-cols-2 lg:gap-20">
          <Photo image="/img/editions.webp" />
          <div className="space-y-9">
            <Heading title="Marketplace" />
            <DotList items={MARKETPLACE} />
          </div>
        </section>
      </Wide>

      <Wide>
        <BigFigure value="1%">A 1% fee on completed sales and accepted sponsorships goes to the Creators Fund. The contracts are fee-free.</BigFigure>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Revenue services">Each service is available on medialane.io and through the API.</Heading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVENUE_SERVICES.map((service) => (
            <IconCard key={service.title} {...service} />
          ))}
        </div>
      </Wide>

      <Wide>
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            <Heading title="Exclusive content for owners" />
            <Text>
              <p>A digital asset created on the platform can also offer exclusive content, such as a file, a video or a link, visible only to its owners.</p>
            </Text>
          </div>
          <Photo image="/img/clubs.webp" />
        </section>
      </Wide>
    </Page>
  );
}
