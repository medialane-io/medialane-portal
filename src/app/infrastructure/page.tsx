import type { Metadata } from "next";
import { Bot, Building2, Code, Database, DoorOpen, EyeOff, Lock, Percent, ShieldCheck, Store, Vote, type LucideIcon } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, Page, Wide, type Hue } from "@/components/site/visuals";
import { OpenRings } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DOCS_URL } from "@/lib/site";

const title = "Open infrastructure";
const description =
  "Medialane is open infrastructure for programmable IP: services, an API and open protocols that any app, company or AI agent can build on, not only Medialane's own apps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/infrastructure"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const LAYERS: { name: string; hue: Hue; items: string; text: string; href: string; link: string }[] = [
  {
    name: "Apps",
    hue: "blue",
    items: "medialane.io, Medialane Dapp, Launchpad, WordPress plugin and partner products",
    text: "The entry points for creating, registering and trading. Medialane's own apps are one way in, and any product can be another.",
    href: "/launchpad",
    link: "Launchpad",
  },
  {
    name: "Services",
    hue: "purple",
    items: "Tokenization, licensing, monetization, tickets and certificates, marketplace",
    text: "Ready-made building blocks for each job, from registering a single work to selling memberships or issuing certificates to a list.",
    href: "/services",
    link: "All services",
  },
  {
    name: "API and SDK",
    hue: "maeve",
    items: "api.medialane.io and @medialane/sdk",
    text: "Every service through one public API and an open-source TypeScript SDK, paid per call with credits, for people and AI agents alike.",
    href: "/developers",
    link: "For developers",
  },
  {
    name: "Protocols",
    hue: "rose",
    items: "Registration, marketplace, drops, clubs, sponsorship and coins",
    text: "Open smart contracts that do the work underneath. Anyone can call them directly, and registration runs on Mediolano, an independent protocol.",
    href: DOCS_URL,
    link: "Documentation",
  },
];

const BUILDERS: { icon: LucideIcon; hue: Hue; title: string; description: string; href?: string }[] = [
  {
    icon: Building2,
    hue: "blue",
    title: "Businesses and institutions",
    description: "Use the apps to register work, set its license and sell it, or run a whole catalog through the Launchpad.",
  },
  {
    icon: Code,
    hue: "purple",
    title: "Developers",
    description: "Put registration, licensing and sales inside their own product with the API, without building contracts of their own.",
    href: "/developers",
  },
  {
    icon: Bot,
    hue: "maeve",
    title: "AI agents",
    description: "Hold their own wallet and credits, read the license of every asset, and pay for what they use at the same prices as anyone.",
    href: "/agents",
  },
  {
    icon: Store,
    hue: "rose",
    title: "Marketplaces and wallets",
    description: "Display and trade Medialane assets as they are, because every asset follows open token standards.",
  },
];

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Code, title: "Open source", description: "All contracts and apps are open source under the MIT license, so anyone can read, audit and reuse them." },
  { icon: DoorOpen, title: "Permissionless", description: "Anyone can create, list, buy or build on the platform without asking permission." },
  { icon: Percent, title: "Fee-free protocols", description: "The contracts charge no fees, and registration on Mediolano is free." },
  { icon: Lock, title: "Fixed rules", description: "The marketplace and factory contracts are fixed at deployment, with no administrator, so their rules stay as written." },
  { icon: Database, title: "The chain is the record", description: "Medialane's database is built from the public chain and can be rebuilt from it at any time." },
  { icon: EyeOff, title: "Minimal personal data", description: "Ownership and trade history are public because they prove ownership. Everything else is kept to a minimum." },
  { icon: ShieldCheck, title: "Proven transactions", description: "Every transaction is verified with cryptographic proofs, without a trusted setup." },
];

export default function InfrastructurePage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<OpenRings />} />

      <Wide className="space-y-12">
        <Heading title="Open layers">
          Each layer works on its own and is open to anyone. Use the apps, integrate the services into a product, or build directly on the protocols.
        </Heading>
        <dl className="space-y-3">
          {LAYERS.map((layer) => (
            <div key={layer.name} className="grid gap-4 rounded-[1.75rem] bg-foreground/[0.035] p-7 md:grid-cols-[14rem_minmax(0,1fr)_10rem] md:items-start md:gap-10">
              <dt className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
                <span aria-hidden className="h-4 w-4 shrink-0 rounded-full" style={{ background: `hsl(var(--brand-${layer.hue}))` }} />
                {layer.name}
              </dt>
              <dd className="space-y-2">
                <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/80">{layer.text}</p>
                <p className="text-pretty text-sm leading-relaxed text-foreground/55">{layer.items}</p>
              </dd>
              <dd className="md:text-right">
                <TextLink href={layer.href} className="text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">
                  {layer.link}
                </TextLink>
              </dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Ecosystem" />
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BUILDERS.map((builder) => (
            <li key={builder.title}>
              <builder.icon aria-hidden className="h-7 w-7" style={{ color: `hsl(var(--brand-${builder.hue}))` }} strokeWidth={1.8} />
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-foreground">
                {builder.href ? <TextLink href={builder.href}>{builder.title}</TextLink> : builder.title}
              </h3>
              <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{builder.description}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Band title="Open by design" hue="blue" description={<p>The infrastructure stays open because of how it is built, not because of a promise.</p>}>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map(({ icon: Icon, title: name, description: text }) => (
            <li key={name} className="flex gap-4">
              <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--brand-blue))]" strokeWidth={2} />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-foreground">{name}</h3>
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Wide>
        <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="space-y-4">
            <Heading title="Governed by its community">
              The Medialane DAO governs the platform. It sets the platform fee and chooses which services the official apps display, and fees go to the
              Creators Fund.
            </Heading>
          </div>
          <TextLink href={`${DOCS_URL}/dao`} className="btn btn-ghost">
            <Vote aria-hidden className="h-4 w-4" />
            About the DAO
          </TextLink>
        </section>
      </Wide>
    </Page>
  );
}
