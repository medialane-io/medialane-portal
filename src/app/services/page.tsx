import type { Metadata } from "next";
import { listServices } from "@medialane/sdk";
import { ContentPage, PageIntro, Stacked, Table, TextLink } from "@/components/site/content";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Services";
const description = "Every Medialane service, with its token standard, its actions and where it runs. Each one is also available through the API.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane services" }),
};

type Where = "portal" | "io";

const SERVICES: Record<string, { does: string; where: Where; href?: string }> = {
  "mip-erc721": { does: "A collection of its own for each creator, holding registered works with their license terms", where: "io" },
  "ip-erc721": { does: "One shared collection any wallet can register a work into", where: "io" },
  "data-tokenization-erc721": { does: "Registers a catalog or dataset in batches of up to 500 items, each with its own record", where: "portal", href: "/launchpad/data-tokenization" },
  "mip-erc1155": { does: "Releases a work in a set number of copies", where: "io" },
  "drop-collection": { does: "Sells a collection at a fixed price or for free, within a sale window, with an optional allowlist", where: "io" },
  "ip-club": { does: "Membership tiers, with cards that members own and can resell", where: "io" },
  "ip-sponsorship": { does: "Sponsorship offers on an existing work, accepted by its owner for a transferable license", where: "io" },
  "creator-coin": { does: "A fixed-supply coin with its liquidity locked permanently on Ekubo", where: "io" },
  "ip-tickets": { does: "Event tickets with their own supply and validity dates, redeemable and resellable", where: "io" },
  "ip-ticketing": { does: "Sends tickets to a list of up to 500 recipients, each transferable or not", where: "portal", href: "/launchpad/ip-ticketing" },
  "pop-protocol": { does: "Non-transferable proof that someone attended an event, claimed by the attendee", where: "io" },
  "certificate-emission": { does: "Sends non-transferable certificates to a list of up to 500 recipients", where: "portal", href: "/launchpad/certificate-emission" },
  "medialane-marketplace-erc721": { does: "Listings, offers and purchases for single assets", where: "io" },
  "medialane-marketplace-erc1155": { does: "Listings, offers and purchases for editions, in any quantity", where: "io" },
};

const GROUPS = [
  { title: "Tokenization", ids: ["mip-erc721", "ip-erc721", "data-tokenization-erc721", "mip-erc1155"] },
  { title: "Monetization", ids: ["drop-collection", "ip-club", "ip-sponsorship", "creator-coin"] },
  { title: "Tickets and certificates", ids: ["ip-tickets", "ip-ticketing", "pop-protocol", "certificate-emission"] },
  { title: "Marketplace", ids: ["medialane-marketplace-erc721", "medialane-marketplace-erc1155"] },
];

const ACTIONS: Record<string, string> = { make_offer: "offer", airdrop: "send to a list" };
const REGISTRY = new Map(listServices().map((service) => [service.id, service]));

function row(id: string) {
  const service = REGISTRY.get(id)!;
  const { does, where, href } = SERVICES[id]!;
  const name = (
    <span id={id} className="scroll-mt-24">
      {href ? <TextLink href={href}>{service.displayName}</TextLink> : service.displayName}
    </span>
  );
  const place = where === "portal" ? <TextLink href="/launchpad">Portal Launchpad</TextLink> : <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink>;
  return [
    name,
    does,
    service.standard.replace("ERC", "ERC-"),
    service.capabilities.map((action) => ACTIONS[action] ?? action).join(", "),
    <span key="where">{place}, API</span>,
  ];
}

export default function ServicesPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />
      {GROUPS.map((group) => (
        <Stacked key={group.title} title={group.title}>
          <Table head={["Service", "What it does", "Standard", "Actions", "Where it runs"]} rows={group.ids.filter((id) => REGISTRY.has(id)).map(row)} />
        </Stacked>
      ))}
    </ContentPage>
  );
}
