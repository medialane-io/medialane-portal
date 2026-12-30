import type { Metadata } from "next";
import { ArrowLeftRight, Bot, Building2, Code, DoorOpen, EyeOff, Globe, Lock, Network, Percent, ShieldCheck, Store, Vote, type LucideIcon } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, Page, Wide, type Hue } from "@/components/site/visuals";
import { OpenRings } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DOCS_URL } from "@/lib/site";

const title = "Open infrastructure";
const description =
  "Open protocols, services and an API for programmable IP, available to apps, companies and AI agents.";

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
    text: "Interfaces for registering, licensing and listing works.",
    href: "/launchpad",
    link: "Launchpad",
  },
  {
    name: "Services",
    hue: "purple",
    items: "Tokenization, licensing, monetization, tickets and certificates, marketplace",
    text: "Functions such as catalog registration, memberships and certificates.",
    href: "/services",
    link: "All services",
  },
  {
    name: "API and SDK",
    hue: "maeve",
    items: "api.medialane.io and @medialane/sdk",
    text: "The same services for other software and AI agents, through a public API and an open-source SDK.",
    href: "/developers",
    link: "For developers",
  },
  {
    name: "Protocols",
    hue: "rose",
    items: "Registration, marketplace, drops, clubs, sponsorship and coins",
    text: "Open smart contracts, available to call directly. Registration runs on Mediolano, an independent protocol.",
    href: DOCS_URL,
    link: "Documentation",
  },
];

const BUILDERS: { icon: LucideIcon; hue: Hue; title: string; description: string; href?: string }[] = [
  { icon: Building2, hue: "blue", title: "Businesses and institutions", description: "Registration and licensing of works in the apps, and of whole catalogs in the Launchpad." },
  { icon: Code, hue: "purple", title: "Developers", description: "Registration and licensing inside their own products, through the API.", href: "/developers" },
  { icon: Bot, hue: "maeve", title: "AI agents", description: "Access to license information, with a wallet and credits of their own.", href: "/agents" },
  { icon: Store, hue: "rose", title: "Marketplaces and wallets", description: "Display and trade of Medialane assets, through open token standards." },
];

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Network, title: "Decentralized", description: "Records live on a public blockchain and on decentralized storage." },
  { icon: Globe, title: "Censorship resistant", description: "Assets and ownership are kept on an open network shared by many participants." },
  { icon: EyeOff, title: "Private by design", description: "Creators keep ownership of their information, and personal data is kept to a minimum." },
  { icon: ArrowLeftRight, title: "Atomic settlement", description: "Payment and ownership transfer together, in a single transaction." },
  { icon: DoorOpen, title: "Permissionless", description: "The protocols are open for anyone to use and build on." },
  { icon: Lock, title: "Immutable contracts", description: "Marketplace rules are fixed at deployment and stay as written." },
  { icon: ShieldCheck, title: "Proven transactions", description: "Transactions are verified with cryptographic proofs." },
  { icon: Percent, title: "Zero-fee protocols", description: "The smart contracts are free to use, and registration on Mediolano is free." },
  { icon: Code, title: "Open source", description: "The code is public and open to audit." },
];

export default function InfrastructurePage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<OpenRings />} actions={[{ label: "Explore the API", href: "/developers" }, { label: "See the services", href: "/services" }]} />

      <Wide className="space-y-12">
        <Heading title="Open layers">
          Each layer is open and works on its own, from the protocols to the apps.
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

      <Band title="Open by design" hue="blue" description={<p>The principles that give each record its integrity.</p>}>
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
              The Medialane DAO governs the platform and chooses the services shown in the official apps.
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
