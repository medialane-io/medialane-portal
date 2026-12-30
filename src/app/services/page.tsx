import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CircleDollarSign, Code, FileText, MonitorSmartphone, Rocket, Store, Ticket, Wallet, type LucideIcon } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { NextStep, Page, Wide, type Hue } from "@/components/site/visuals";
import { StandardGlyph } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL, DAPP_URL } from "@/lib/site";

const title = "Services";
const description =
  "Services for the registration, licensing and distribution of creative work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane services" }),
};

const SERVICES: Record<string, { name: string; does: string; href?: string }> = {
  "ip-erc721": { name: "Single works", does: "Registration of an individual work and its license." },
  "mip-erc721": { name: "Collections", does: "A group of registered works, in a contract owned by its creator." },
  "data-tokenization-erc721": { name: "Data Tokenization", does: "Registration of a whole catalog, with a record for each item.", href: "/launchpad/data-tokenization" },
  "mip-erc1155": { name: "Limited editions", does: "A work released in a set number of identical copies." },
  "drop-collection": { name: "Timed releases", does: "A collection offered for a limited time, with an optional list of approved buyers." },
  "ip-club": { name: "Memberships", does: "Membership tiers, with a card for each member." },
  "ip-sponsorship": { name: "Sponsorship", does: "Sponsorship of an existing work in exchange for a license." },
  "creator-coin": { name: "Creator coins", does: "Coins with a fixed supply and permanently locked liquidity." },
  "ip-tickets": { name: "Event tickets", does: "Tickets with a set supply and validity dates." },
  "ip-ticketing": { name: "IP Ticketing", does: "Delivery of event tickets to a list of recipients.", href: "/launchpad/ip-ticketing" },
  "pop-protocol": { name: "Proof of attendance", does: "A record that someone attended an event, claimed by the attendee and kept in their account." },
  "certificate-emission": { name: "Certificate Emission", does: "Delivery of certificates to a list of recipients.", href: "/launchpad/certificate-emission" },
  listings: { name: "Listings and offers", does: "Works listed at a fixed price, with the option to make an offer." },
  checkout: { name: "Checkout", does: "Payment for one or several works." },
};

const GROUPS: { id: string; title: string; hue: Hue; icon: LucideIcon; summary: string; intro: string; href?: string; ids: string[] }[] = [
  {
    id: "tokenization",
    title: "Tokenization",
    hue: "blue",
    icon: FileText,
    summary: "Register works as assets",
    intro: "Registration of works as digital assets.",
    href: "/tokenization",
    ids: ["ip-erc721", "mip-erc721", "data-tokenization-erc721", "mip-erc1155"],
  },
  {
    id: "monetization",
    title: "Monetization",
    hue: "orange",
    icon: CircleDollarSign,
    summary: "Releases, memberships and sponsorship",
    intro: "Monetization options for creative work.",
    href: "/monetization",
    ids: ["drop-collection", "ip-club", "ip-sponsorship", "creator-coin"],
  },
  {
    id: "tickets",
    title: "Tickets and certificates",
    hue: "maeve",
    icon: Ticket,
    summary: "Events and credentials",
    intro: "Tickets and certificates for one person or a list of recipients.",
    ids: ["ip-tickets", "ip-ticketing", "pop-protocol", "certificate-emission"],
  },
  {
    id: "marketplace",
    title: "Marketplace",
    hue: "purple",
    icon: Store,
    summary: "Listings and purchases",
    intro: "Listings, offers and purchases of registered works.",
    ids: ["listings", "checkout"],
  },
];

const ENTRY_POINTS: { icon: LucideIcon; hue: Hue; title: string; href: string; description: string }[] = [
  {
    icon: MonitorSmartphone,
    hue: "blue",
    title: "medialane.io",
    href: CONSUMER_APP_URL,
    description: "The app for creators and buyers, with sign-in by email.",
  },
  {
    icon: Wallet,
    hue: "purple",
    title: "Medialane Dapp",
    href: DAPP_URL,
    description: "The permissionless app, for people who use their own wallet.",
  },
  {
    icon: Rocket,
    hue: "maeve",
    title: "Portal Launchpad",
    href: "/launchpad",
    description: "Tools for whole catalogs and lists of recipients.",
  },
  {
    icon: Code,
    hue: "orange",
    title: "API and SDK",
    href: "/developers",
    description: "Medialane services inside an existing product or website.",
  },
];

const STANDARDS: { name: string; kind: "unique" | "edition" | "coin"; title: string; description: string }[] = [
  { name: "ERC-721", kind: "unique", title: "One of a kind", description: "Single works, certificates and sponsorship licenses." },
  { name: "ERC-1155", kind: "edition", title: "Editions", description: "Limited editions, tickets and membership cards." },
  { name: "ERC-20", kind: "coin", title: "Coins", description: "Creator coins." },
];

const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

function ServiceCard({ id }: { id: string }) {
  const { name, does, href } = SERVICES[id]!;
  return (
    <li id={id} className="surface flex scroll-mt-28 flex-col gap-3 p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold text-foreground">{name}</h3>
      <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{does}</p>
      {href ? (
        <TextLink href={href} className="mt-auto pt-2 text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">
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
                      <span className="text-sm tabular-nums text-foreground/50">{group.ids.length}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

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
              {group.ids.map((id) => (
                <ServiceCard key={id} id={id} />
              ))}
            </ul>
          </section>
        </Wide>
      ))}

      <section className="band">
        <div className="mx-auto w-full max-w-6xl space-y-14 px-5 py-20 sm:px-8 lg:py-28">
          <div className="space-y-8">
            <Heading title="Open standards">Formats that marketplaces and wallets already read.</Heading>
            <ul className="grid gap-10 md:grid-cols-3">
              {STANDARDS.map((standard) => (
                <li key={standard.name} className="space-y-3">
                  <StandardGlyph kind={standard.kind} />
                  <p className="pt-2 text-sm font-medium text-foreground/55">{standard.name}</p>
                  <h3 className="font-display text-xl font-semibold text-foreground">{standard.title}</h3>
                  <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{standard.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <Heading title="Apps and access">
              Ways to use the services. Registered works are visible in each of them.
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
          </div>
        </div>
      </section>

      <NextStep
        title="Choose a service"
        description="The team can help match a project to the right service and estimate its cost."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "See pricing", href: "/pricing" },
        ]}
      />
    </Page>
  );
}
