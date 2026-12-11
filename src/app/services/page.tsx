import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Boxes, CircleDollarSign, Code, FileText, Layers, MonitorSmartphone, Rocket, Store, Ticket, Wallet, Zap, type LucideIcon } from "lucide-react";
import { listServices } from "@medialane/sdk";
import { Heading, TextLink } from "@/components/site/content";
import { Actions, Page, Wide, type Hue } from "@/components/site/visuals";
import { ServiceNesting, StandardGlyph } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DAPP_URL } from "@/lib/site";

const title = "Services";
const description =
  "Ready-made smart contracts for registering, selling and distributing creative work. Each service decides what kind of asset is created and what owners and buyers can do with it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane services" }),
};

const SERVICES: Record<string, { does: string; href?: string }> = {
  "mip-erc721": { does: "A collection of its own for each creator, holding registered works with their license terms." },
  "ip-erc721": { does: "One shared collection any wallet can register a work into, without creating a collection first." },
  "data-tokenization-erc721": { does: "Turns a whole catalog or dataset into digital assets, each item with its own record of author, date, license and AI policy.", href: "/launchpad/data-tokenization" },
  "mip-erc1155": { does: "Releases a work in a set number of identical copies." },
  "drop-collection": { does: "Sells a collection at a fixed price or for free, within a sale window, with an optional allowlist." },
  "ip-club": { does: "Membership tiers, with cards that members own and can resell." },
  "ip-sponsorship": { does: "Sponsorship offers on an existing work, accepted by its owner in exchange for a transferable license." },
  "creator-coin": { does: "A fixed-supply coin with its liquidity locked permanently on Ekubo." },
  "ip-tickets": { does: "Event tickets with their own supply and validity dates, redeemable at the event and resellable." },
  "ip-ticketing": { does: "Sends event tickets to a list of recipients, transferable or not.", href: "/launchpad/ip-ticketing" },
  "pop-protocol": { does: "Non-transferable proof that someone attended an event, claimed by the attendee." },
  "certificate-emission": { does: "Issues non-transferable certificates to a list of recipients.", href: "/launchpad/certificate-emission" },
  "medialane-marketplace-erc721": { does: "Listings, offers and purchases for single assets, with no marketplace fee." },
  "medialane-marketplace-erc1155": { does: "Listings, offers and purchases for editions, in any quantity, with no marketplace fee." },
};

const GROUPS: { id: string; title: string; hue: Hue; icon: LucideIcon; summary: string; intro: string; href?: string; ids: string[] }[] = [
  {
    id: "tokenization",
    title: "Tokenization",
    hue: "blue",
    icon: FileText,
    summary: "Register works and data as assets",
    intro: "Turn a work, a catalog or a dataset into assets that record their author, date, license and AI policy.",
    href: "/tokenization",
    ids: ["mip-erc721", "ip-erc721", "data-tokenization-erc721", "mip-erc1155"],
  },
  {
    id: "monetization",
    title: "Monetization",
    hue: "orange",
    icon: CircleDollarSign,
    summary: "Drops, clubs, sponsorship and coins",
    intro: "Earn from a work beyond a single sale: timed drops, paid memberships, sponsorship deals and creator coins.",
    href: "/monetization",
    ids: ["drop-collection", "ip-club", "ip-sponsorship", "creator-coin"],
  },
  {
    id: "tickets",
    title: "Tickets and certificates",
    hue: "maeve",
    icon: Ticket,
    summary: "Access, attendance and credentials",
    intro: "Issue tickets, proof of attendance and certificates that anyone can verify, to one person or to a list of recipients.",
    ids: ["ip-tickets", "ip-ticketing", "pop-protocol", "certificate-emission"],
  },
  {
    id: "marketplace",
    title: "Marketplace",
    hue: "purple",
    icon: Store,
    summary: "Buy and sell any asset",
    intro: "The contracts where assets are listed, offered on and sold. The asset and the payment change hands in one transaction.",
    ids: ["medialane-marketplace-erc721", "medialane-marketplace-erc1155"],
  },
];

const ANATOMY: { icon: LucideIcon; hue: Hue; title: string; description: string }[] = [
  {
    icon: FileText,
    hue: "blue",
    title: "Contract template",
    description: "Open-source smart contract code that defines one kind of asset: unique works, editions, drops, tickets, memberships or coins.",
  },
  {
    icon: Boxes,
    hue: "purple",
    title: "Collection",
    description: "A contract created from the template and owned by its creator. Medialane holds no control over it.",
  },
  {
    icon: Layers,
    hue: "maeve",
    title: "Assets",
    description: "Created inside the collection, with their record on a public blockchain and their metadata on decentralized storage.",
  },
  {
    icon: Zap,
    hue: "rose",
    title: "Actions",
    description: "The operations a service allows on its assets, such as list, buy, transfer, claim or redeem, described below.",
  },
];

const ENTRY_POINTS: { icon: LucideIcon; hue: Hue; title: string; href: string; description: string }[] = [
  {
    icon: MonitorSmartphone,
    hue: "blue",
    title: "medialane.io",
    href: "",
    description: "Frictionless by design for people new to blockchain: sign-in with email or a social account, a wallet created automatically, and no network fees to pay.",
  },
  {
    icon: Wallet,
    hue: "purple",
    title: "Medialane Dapp",
    href: DAPP_URL,
    description: "The permissionless Web3 app. Anyone connects a wallet they already hold and uses every service directly, with no account and no intermediary.",
  },
  {
    icon: Rocket,
    hue: "maeve",
    title: "Portal Launchpad",
    href: "/launchpad",
    description: "For work at volume: whole catalogs and datasets, event tickets and certificates sent to lists of recipients.",
  },
  {
    icon: Code,
    hue: "orange",
    title: "API and SDK",
    href: "/developers",
    description: "Every service inside an existing product, website or AI agent, through one public API and an open-source SDK.",
  },
];

const STANDARDS: { name: string; kind: string; description: string }[] = [
  { name: "ERC-721", kind: "One of a kind", description: "Every asset is unique, with its own record. Used for single works, datasets, certificates and sponsorship licenses." },
  { name: "ERC-1155", kind: "Editions", description: "One asset exists in many identical copies. Used for limited editions, tickets and membership cards." },
  { name: "ERC-20", kind: "Coins", description: "Interchangeable units, like a currency. Used for creator coins." },
];

const KIND: Record<string, string> = { ERC721: "One of a kind", ERC1155: "Editions", ERC20: "Coin" };

const ACTIONS: { key: string; label: string; meaning: string }[] = [
  { key: "mint", label: "Mint", meaning: "Create a new asset." },
  { key: "airdrop", label: "Send to a list", meaning: "Send assets to a list of recipients in one run." },
  { key: "claim", label: "Claim", meaning: "Collect an asset from a drop or an event." },
  { key: "list", label: "List", meaning: "Put an asset up for sale at a set price." },
  { key: "buy", label: "Buy", meaning: "Pay for a listed asset and receive it in the same transaction." },
  { key: "make_offer", label: "Offer", meaning: "Propose a price for an asset, which its owner can accept." },
  { key: "cancel", label: "Cancel", meaning: "Withdraw a listing or an offer." },
  { key: "transfer", label: "Transfer", meaning: "Send an asset to another wallet." },
  { key: "remix", label: "Remix", meaning: "Create a derivative that records the original it comes from." },
  { key: "license", label: "License", meaning: "Request or grant a license to use the work." },
  { key: "sponsor", label: "Sponsor", meaning: "Offer payment to an owner in exchange for a license." },
  { key: "redeem", label: "Redeem", meaning: "Use a ticket at the event it was issued for." },
  { key: "launch", label: "Launch", meaning: "Create a coin with its liquidity." },
  { key: "swap", label: "Swap", meaning: "Exchange a coin for another token." },
];

const ACTION_LABEL = new Map(ACTIONS.map((action) => [action.key, action.label]));
const REGISTRY = new Map(listServices().map((service) => [service.id, service]));
const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

function ServiceCard({ id }: { id: string }) {
  const service = REGISTRY.get(id)!;
  const { does, href } = SERVICES[id]!;
  const name = service.displayName.replace(/^Medialane /, "");
  const actions = service.capabilities.map((action) => ACTION_LABEL.get(action) ?? action);
  return (
    <li id={id} className="surface flex scroll-mt-28 flex-col gap-3 p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="font-display text-xl font-semibold text-foreground">{name}</h3>
        <span className="chip">
          {service.standard.replace("ERC", "ERC-")} · {KIND[service.standard] ?? "Token"}
        </span>
      </div>
      <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{does}</p>
      <p className="mt-auto pt-2 text-sm leading-relaxed text-foreground/55">
        <span className="font-medium text-foreground/80">Actions:</span> {actions.join(", ")}
      </p>
      {href ? (
        <TextLink href={href} className="text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">
          Open in the Launchpad
        </TextLink>
      ) : null}
    </li>
  );
}

export default function ServicesPage() {
  return (
    <Page>
      <header className="mx-auto w-full max-w-6xl px-5 pt-32 sm:px-8 lg:pt-40">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-normal text-foreground/70 sm:text-xl">{description}</p>
          </div>
          <nav aria-label="Service groups" className="surface p-3">
            <ul>
              {GROUPS.map((group) => {
                const Icon = group.icon;
                const count = group.ids.filter((id) => REGISTRY.has(id)).length;
                return (
                  <li key={group.id}>
                    <a href={`#${group.id}`} style={hueVar(group.hue)} className="flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-background">
                      <span aria-hidden className="icon-tile h-11 w-11 [&_svg]:h-5 [&_svg]:w-5">
                        <Icon strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold text-foreground">{group.title}</span>
                        <span className="block text-sm text-foreground/60">{group.summary}</span>
                      </span>
                      <span className="text-sm tabular-nums text-foreground/50">{count}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <Wide className="space-y-10">
        <Heading title="Structure of a service">
          Every service combines a contract template, a collection owned by its creator, the assets inside it and the actions those assets allow.
        </Heading>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <ServiceNesting />
          <dl className="space-y-6">
            {ANATOMY.map((part) => (
              <div key={part.title}>
                <dt className="font-display text-xl font-semibold text-foreground">{part.title}</dt>
                <dd className="mt-1 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{part.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Wide>

      {GROUPS.map((group) => (
        <Wide key={group.id}>
          <section id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-28 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-3">
                <h2 id={`${group.id}-title`} style={hueVar(group.hue)} className="flex items-center gap-3 font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem] lg:text-[2.5rem]">
                  <span aria-hidden className="h-3 w-3 rounded-full bg-[hsl(var(--h))]" />
                  {group.title}
                </h2>
                <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{group.intro}</p>
              </div>
              {group.href ? (
                <TextLink href={group.href} className="shrink-0 text-[0.9375rem] font-medium underline decoration-foreground/25 underline-offset-4">
                  About {group.title.toLowerCase()}
                </TextLink>
              ) : null}
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {group.ids
                .filter((id) => REGISTRY.has(id))
                .map((id) => (
                  <ServiceCard key={id} id={id} />
                ))}
            </ul>
          </section>
        </Wide>
      ))}

      <section className="band">
        <div className="mx-auto w-full max-w-6xl space-y-14 px-5 py-20 sm:px-8 lg:py-28">
          <div className="space-y-8">
            <Heading title="Token standards">Each service creates assets in one of three open formats, so other marketplaces and wallets can display them.</Heading>
            <ul className="grid gap-10 md:grid-cols-3">
              {STANDARDS.map((standard, index) => (
                <li key={standard.name} className="space-y-3">
                  <StandardGlyph kind={(["unique", "edition", "coin"] as const)[index]!} />
                  <p className="pt-2 text-sm font-medium text-foreground/55">{standard.name}</p>
                  <h3 className="font-display text-xl font-semibold text-foreground">{standard.kind}</h3>
                  <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{standard.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <Heading title="Actions" />
            <dl className="surface grid gap-x-10 gap-y-5 p-7 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
              {ACTIONS.map((action) => (
                <div key={action.key}>
                  <dt className="font-medium text-foreground">{action.label}</dt>
                  <dd className="mt-0.5 text-[0.9375rem] leading-relaxed text-foreground/65">{action.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-8">
            <Heading title="Apps and access">
              The same services, contracts and records behind four entry points. An asset created in one is visible and tradable in all of them.
            </Heading>
            <ul className="space-y-2">
              {ENTRY_POINTS.map((entry) => (
                <li key={entry.title} style={hueVar(entry.hue)} className="grid gap-3 rounded-[1.5rem] bg-background px-6 py-5 md:grid-cols-[3rem_14rem_minmax(0,1fr)] md:items-center md:gap-6">
                  <span aria-hidden className="icon-tile h-11 w-11 [&_svg]:h-5 [&_svg]:w-5">
                    <entry.icon strokeWidth={2} />
                  </span>
                  <span className="font-display text-xl font-semibold text-foreground">
                    {entry.href ? <TextLink href={entry.href}>{entry.title}</TextLink> : entry.title}
                  </span>
                  <span className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{entry.description}</span>
                </li>
              ))}
            </ul>
            <Actions items={[{ label: "See pricing", href: "/pricing" }]} />
          </div>
        </div>
      </section>
    </Page>
  );
}
