import {
  Bot,
  Briefcase,
  CircleDollarSign,
  Code,
  FileText,
  Fingerprint,
  Globe,
  Landmark,
  Music,
  Newspaper,
  Rocket,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Text, TextLink } from "@/components/site/content";
import { Band, NextStep, Page, PhotoSplit, SceneHero, Wide, type Hue } from "@/components/site/visuals";
import { RecordSpecimen } from "./visuals";
import { LIST_COLLECTIONS } from "@/lib/code-samples";
import { liveFigures } from "@/lib/live-data";
import { BERNE_COUNTRIES } from "@/lib/site";

export const HOME_TITLE = "Programmable IP provider";
const HOME_LEAD =
  "Prove who owns creative work and data, set its license, and get paid for it. Through ready-made apps, or one API for products and AI agents.";

export const HOME_DESCRIPTION =
  "Programmable IP is intellectual property whose license terms are recorded with the work, in a form software reads and acts on. An application can read who created a work and what its license allows, then buy the work or a license to it, with payment going directly to the owner.";

const OUTCOMES: { icon: LucideIcon; hue: Hue; title: string; href: string; description: string }[] = [
  {
    icon: Fingerprint,
    hue: "blue",
    title: "Prove authorship",
    href: "/ip-protection",
    description: "Every work gets a permanent, public record of who created it and when, which anyone can check and no one can alter.",
  },
  {
    icon: Scale,
    hue: "purple",
    title: "Set the terms",
    href: "/licensing",
    description: "Choose how each work may be used, commercially, in remixes or by AI, in a license that people and software can read.",
  },
  {
    icon: CircleDollarSign,
    hue: "rose",
    title: "Get paid",
    href: "/monetization",
    description: "Sell works, editions, memberships, tickets and licenses. Payment goes straight to the owner, with a royalty on every resale.",
  },
];

const INDUSTRIES = [
  {
    icon: Newspaper,
    hue: "blue" as const,
    title: "Media and publishing",
    description: "Register articles, photographs and video with their license, and sell reuse rights directly. The Tokenize & Protect plugin for WordPress registers every post as it is published.",
  },
  {
    icon: Music,
    hue: "purple" as const,
    title: "Music, events and entertainment",
    description: "Labels, studios and promoters release limited editions, sell memberships and event tickets, and receive a royalty each time a work is resold.",
  },
  {
    icon: Landmark,
    hue: "maeve" as const,
    title: "Institutions and education",
    description: "Register archives and collections with each object's author, date and terms, and issue certificates anyone can verify.",
  },
  {
    icon: Bot,
    hue: "rose" as const,
    title: "AI and data companies",
    description: "Source training data whose origin and AI permissions are documented item by item, or license proprietary datasets.",
  },
  {
    icon: Briefcase,
    hue: "orange" as const,
    title: "Agencies and studios",
    description: "Document who created each deliverable and under which license it was handed over, and offer Medialane services to clients.",
  },
  {
    icon: Code,
    hue: "blue" as const,
    title: "Platforms and developers",
    description: "Add registration, licensing and sales to any product through one API, without building or running smart contracts.",
  },
];

const SERVICES: { icon: LucideIcon; hue: Hue; title: string; href: string; description: ReactNode }[] = [
  {
    icon: FileText,
    hue: "blue",
    title: "Tokenization",
    href: "/tokenization",
    description:
      "Register any work, from images, audio and video to documents and datasets, as a digital asset with its author, date and license on permanent record. Assets follow open standards, so other marketplaces and wallets display them.",
  },
  {
    icon: ShieldCheck,
    hue: "rose",
    title: "IP protection",
    href: "/ip-protection",
    description: `Copyright applies automatically in ${BERNE_COUNTRIES} countries. A Medialane record adds public, timestamped evidence of who created a work and when.`,
  },
  {
    icon: Scale,
    hue: "purple",
    title: "Content licensing",
    href: "/licensing",
    description: "A license on every work, from Creative Commons to all rights reserved, plus paid licenses and sponsorships agreed directly with buyers.",
  },
  {
    icon: Bot,
    hue: "maeve",
    title: "Data for AI training",
    href: "/ai-data",
    description: "Each work states whether AI may use it. AI teams get data with a traceable origin and clear permissions.",
  },
  {
    icon: CircleDollarSign,
    hue: "orange",
    title: "Monetization",
    href: "/monetization",
    description: "Sales, editions, drops, memberships, tickets, sponsorships and creator coins, paid in stablecoins or crypto, straight to the owner.",
  },
  {
    icon: Globe,
    hue: "blue",
    title: "Global markets",
    href: "/global-markets",
    description: "Reach buyers in every country, around the clock, on open markets that no intermediary can close.",
  },
  {
    icon: Rocket,
    hue: "purple",
    title: "Launchpad for digital assets",
    href: "/launchpad",
    description: "Register a whole catalog, or send tickets and certificates to a list of recipients, from the portal in a few steps.",
  },
];

export async function HomePage() {
  const figures = await liveFigures();
  const totals = figures
    ? [
        { value: figures.collections.toLocaleString("en-US"), label: "collections" },
        { value: figures.assets.toLocaleString("en-US"), label: "assets registered" },
      ]
    : [];

  return (
    <Page>
      <SceneHero title={HOME_TITLE} description={HOME_LEAD}>
        {totals.length ? (
          <dl aria-label="Medialane today" className="flex justify-center gap-12 sm:gap-20">
            {totals.map((item) => (
              <div key={item.label} className="flex flex-col-reverse items-center gap-1">
                <dt className="text-sm text-white/60">{item.label}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </SceneHero>

      <Wide>
        <PhotoSplit image="/img/creator-intellectual-property-tokenization-medialane.webp">
          <h2 className="text-balance font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[2.75rem]">
            Programmable IP writes the terms of a work into the work itself.
          </h2>
          <div className="mt-8 space-y-5 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
            <p>
              Today the rights to a photo, a song or a dataset live in contracts, emails and spreadsheets. Software cannot read them, so works get copied without
              credit and licensing takes weeks.
            </p>
            <p>
              With programmable IP, anyone, and any application or AI agent, can see who created a work, when, and what its license allows, then buy the work or a
              license to it with payment going straight to the owner. The <TextLink href="/glossary">glossary</TextLink> explains every term.
            </p>
          </div>
        </PhotoSplit>
      </Wide>

      <Wide>
        <ul className="grid overflow-hidden rounded-[2rem] md:grid-cols-3">
          {OUTCOMES.map((outcome) => (
            <li key={outcome.title} style={{ background: `hsl(var(--brand-${outcome.hue}))` }} className="flex flex-col gap-4 p-8 text-white sm:p-10">
              <outcome.icon aria-hidden className="h-8 w-8" strokeWidth={1.8} />
              <a href={outcome.href} className="font-display text-[1.75rem] font-semibold leading-tight underline-offset-4 hover:underline">
                {outcome.title}
              </a>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-white/85">{outcome.description}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide className="space-y-12">
        <Heading title="Sectors">Businesses of every size, institutions, independent professionals, developers and AI agents that work with content and data.</Heading>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((sector) => (
            <li key={sector.title}>
              <sector.icon aria-hidden style={{ color: `hsl(var(--brand-${sector.hue}))` }} className="h-8 w-8" strokeWidth={1.7} />
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{sector.title}</h3>
              <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{sector.description}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Band
        title="One record, carried by the work"
        hue="purple"
        description={
          <p>
            When a work is registered, its record is written once and never changes: the title, the file, the creator, the date, the license and the AI policy.
            It is stored on decentralized networks, outside Medialane&apos;s servers, and goes with the work wherever it is sold or shared.
          </p>
        }
        aside={<RecordSpecimen />}
      />

      <Wide className="space-y-12">
        <Heading title="Services">Everything Medialane offers, each available in the apps and through the API.</Heading>
        <ul className="grid gap-x-16 gap-y-9 md:grid-cols-2">
          {SERVICES.map((service) => (
            <li key={service.title} className="grid grid-cols-[0.875rem_minmax(0,1fr)] gap-4">
              <span aria-hidden style={{ background: `hsl(var(--brand-${service.hue}))` }} className="mt-2.5 h-3.5 w-3.5 rounded-[0.3rem]" />
              <div>
                <TextLink href={service.href} className="font-display text-[1.5rem] font-semibold leading-tight text-foreground">
                  {service.title}
                </TextLink>
                <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="space-y-6">
            <Heading title="For developers and AI agents" />
            <Text>
              <p>
                Everything above is available through one public API and an open-source TypeScript SDK. A product can register works, read licenses and
                sell assets without building contracts of its own, paying per call with credits.
              </p>
              <p>AI agents use the same API with their own account, read the terms of every work before using it, and pay for what they use.</p>
              <p>
                <TextLink href="/developers">For developers</TextLink> · <TextLink href="/agents">For AI agents</TextLink> ·{" "}
                <TextLink href="/infrastructure">Open infrastructure</TextLink>
              </p>
            </Text>
          </div>
          <CodeSample samples={LIST_COLLECTIONS} />
        </div>
      </Wide>

      <NextStep
        title="Medialane for business and developers"
        description="The Launchpad for catalogs, events and certificates, one API for products and AI agents, and a team to plan each integration."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
