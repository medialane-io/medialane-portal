import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AppWindow, Blocks, Bot, Building2, Code, Database, DoorOpen, EyeOff, FileCode2, Lock, Percent, ShieldCheck, Store, Vote, type LucideIcon } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, IconCard, Page, Wide, type Hue } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "Open infrastructure";
const description =
  "Medialane is open infrastructure for programmable IP: services, an API and open protocols that any app, company or AI agent can build on, not only Medialane's own apps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/infrastructure"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const LAYERS: { name: string; hue: Hue; icon: LucideIcon; items: string; text: string; href: string; link: string }[] = [
  {
    name: "Apps",
    hue: "blue",
    icon: AppWindow,
    items: "medialane.io · Medialane Dapp · Launchpad · WordPress plugin · partner products",
    text: "Where people create, register and trade. Medialane's own apps are one way in, and any product can be another.",
    href: CONSUMER_APP_URL,
    link: "medialane.io",
  },
  {
    name: "Services",
    hue: "purple",
    icon: Blocks,
    items: "Tokenization · licensing · monetization · tickets and certificates · marketplace",
    text: "Ready-made building blocks for each job, from registering a single work to selling memberships or issuing certificates to a list.",
    href: "/services",
    link: "All services",
  },
  {
    name: "API and SDK",
    hue: "maeve",
    icon: Code,
    items: "api.medialane.io · @medialane/sdk",
    text: "Every service through one public API and an open-source TypeScript SDK, paid per call with credits, for people and AI agents alike.",
    href: "/developers",
    link: "For developers",
  },
  {
    name: "Protocols",
    hue: "rose",
    icon: FileCode2,
    items: "Registration · marketplace · drops · clubs · sponsorship · coins",
    text: "Open smart contracts that do the work underneath. Anyone can call them directly, and registration runs on Mediolano, an independent protocol.",
    href: DOCS_URL,
    link: "Documentation",
  },
];

const BUILDERS = [
  {
    icon: Building2,
    hue: "blue" as const,
    title: "Creators and companies",
    description: "Use the apps to register work, set its license and sell it, or run a whole catalog through the Launchpad.",
  },
  {
    icon: Code,
    hue: "purple" as const,
    title: "Developers",
    description: "Put registration, licensing and sales inside their own product with the API, without building contracts of their own.",
    href: "/developers",
  },
  {
    icon: Bot,
    hue: "maeve" as const,
    title: "AI agents",
    description: "Hold their own wallet and credits, read the license of every asset, and pay for what they use at the same prices as anyone.",
    href: "/agents",
  },
  {
    icon: Store,
    hue: "rose" as const,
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
  { icon: ShieldCheck, title: "Proven transactions", description: "Every transaction is proven and verified on Ethereum, without a trusted setup." },
];

const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

export default function InfrastructurePage() {
  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Build with the API", href: "/developers" },
          { label: "Explore services", href: "/services" },
        ]}
        aside={
          <ol aria-label="The Medialane stack" className="w-full max-w-[32rem] space-y-2.5">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <li key={layer.name} style={hueVar(layer.hue)} className="surface flex items-center gap-4 p-4 sm:p-5">
                  <span aria-hidden className="icon-tile h-11 w-11 [&_svg]:h-5 [&_svg]:w-5">
                    <Icon strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold text-foreground">{layer.name}</span>
                    <span className="block truncate text-sm text-foreground/60">{layer.items}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        }
      />

      <Wide className="space-y-10">
        <Heading title="Four layers, all open">
          Each layer works on its own and is open to anyone. Use the apps, integrate the services into a product, or build directly on the protocols.
        </Heading>
        <div className="grid gap-5 md:grid-cols-2">
          {LAYERS.map((layer) => (
            <div key={layer.name} className="surface flex flex-col gap-4 p-7 sm:p-8">
              <p className="text-sm font-medium text-foreground/55">{layer.items}</p>
              <h3 className="font-display text-2xl font-semibold text-foreground">{layer.name}</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{layer.text}</p>
              <TextLink href={layer.href} className="mt-auto pt-2 text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">
                {layer.link} →
              </TextLink>
            </div>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Who builds on it" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BUILDERS.map((builder) => (
            <IconCard key={builder.title} {...builder} />
          ))}
        </div>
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
