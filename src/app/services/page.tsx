import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { listServices } from "@medialane/sdk";
import { TextLink } from "@/components/site/content";
import { Chips, CompactHeader, Page, Wide, type Hue } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Services";
const description = "Every service with its token standard and its actions. Each one is also available through the API.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane services" }),
};

const SERVICES: Record<string, { does: string; href?: string }> = {
  "mip-erc721": { does: "A collection of its own for each creator, holding registered works with their license terms" },
  "ip-erc721": { does: "One shared collection any wallet can register a work into" },
  "data-tokenization-erc721": { does: "Registers a catalog or dataset in batches of up to 500 items, each with its own record", href: "/launchpad/data-tokenization" },
  "mip-erc1155": { does: "Releases a work in a set number of copies" },
  "drop-collection": { does: "Sells a collection at a fixed price or for free, within a sale window, with an optional allowlist" },
  "ip-club": { does: "Membership tiers, with cards that members own and can resell" },
  "ip-sponsorship": { does: "Sponsorship offers on an existing work, accepted by its owner for a transferable license" },
  "creator-coin": { does: "A fixed-supply coin with its liquidity locked permanently on Ekubo" },
  "ip-tickets": { does: "Event tickets with their own supply and validity dates, redeemable and resellable" },
  "ip-ticketing": { does: "Sends tickets to a list of up to 500 recipients, each transferable or not", href: "/launchpad/ip-ticketing" },
  "pop-protocol": { does: "Non-transferable proof that someone attended an event, claimed by the attendee" },
  "certificate-emission": { does: "Sends non-transferable certificates to a list of up to 500 recipients", href: "/launchpad/certificate-emission" },
  "medialane-marketplace-erc721": { does: "Listings, offers and purchases for single assets" },
  "medialane-marketplace-erc1155": { does: "Listings, offers and purchases for editions, in any quantity" },
};

const GROUPS: { title: string; hue: Hue; ids: string[] }[] = [
  { title: "Tokenization", hue: "blue", ids: ["mip-erc721", "ip-erc721", "data-tokenization-erc721", "mip-erc1155"] },
  { title: "Monetization", hue: "orange", ids: ["drop-collection", "ip-club", "ip-sponsorship", "creator-coin"] },
  { title: "Tickets and certificates", hue: "maeve", ids: ["ip-tickets", "ip-ticketing", "pop-protocol", "certificate-emission"] },
  { title: "Marketplace", hue: "purple", ids: ["medialane-marketplace-erc721", "medialane-marketplace-erc1155"] },
];

const ACTIONS: Record<string, string> = { make_offer: "offer", airdrop: "send to a list" };
const REGISTRY = new Map(listServices().map((service) => [service.id, service]));
const LISTED = GROUPS.flatMap((group) => group.ids).filter((id) => REGISTRY.has(id));

function ServiceCard({ id }: { id: string }) {
  const service = REGISTRY.get(id)!;
  const { does, href } = SERVICES[id]!;
  const name = service.displayName.replace(/^Medialane /, "");
  return (
    <li id={id} className="scroll-mt-24 space-y-4 rounded-2xl bg-background/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-lg font-semibold text-foreground">{href ? <TextLink href={href}>{name}</TextLink> : name}</h3>
        <span className="text-sm font-medium text-foreground/60">{service.standard.replace("ERC", "ERC-")}</span>
      </div>
      <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{does}</p>
      <Chips items={service.capabilities.map((action) => ACTIONS[action] ?? action)} hue="blue" label={`${name} actions`} />
    </li>
  );
}

export default function ServicesPage() {
  return (
    <Page>
      <CompactHeader title={title} description={description}>
        <Chips items={[`${LISTED.length} services`, `${GROUPS.length} groups`]} hue="purple" label="Services in numbers" />
      </CompactHeader>
      <Wide className="space-y-8">
        {GROUPS.map((group) => (
          <section key={group.title} style={{ "--h": `var(--brand-${group.hue})` } as CSSProperties} className="panel hue-border space-y-6 p-4 sm:p-8">
            <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
              <span aria-hidden className="h-3 w-3 rounded-full bg-[hsl(var(--h))]" />
              {group.title}
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {group.ids
                .filter((id) => REGISTRY.has(id))
                .map((id) => (
                  <ServiceCard key={id} id={id} />
                ))}
            </ul>
          </section>
        ))}
      </Wide>
    </Page>
  );
}
