import {
  Award,
  Bot,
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
import { Band, IconCard, NextStep, Page, PlainTerms, RecordCard, SceneHero, UseCases, Wide, type Hue } from "@/components/site/visuals";
import { LIST_COLLECTIONS } from "@/lib/code-samples";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord, liveFigures } from "@/lib/live-data";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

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
    title: "Music and entertainment",
    description: "Release limited editions, sell memberships to fans and receive a royalty each time a work is resold.",
  },
  {
    icon: Landmark,
    hue: "maeve" as const,
    title: "Archives and cultural institutions",
    description: "Register entire collections at once, each object with its author, date and terms on record.",
  },
  {
    icon: Bot,
    hue: "rose" as const,
    title: "AI and data companies",
    description: "Source training data whose origin and AI permissions are documented item by item, or license proprietary datasets.",
  },
  {
    icon: Award,
    hue: "orange" as const,
    title: "Events and education",
    description: "Send tickets and certificates to whole lists of people at once. Anyone can verify them, and recipients need no prior account.",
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
  const [figures, record] = await Promise.all([liveFigures(), assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId)]);
  const totals = figures
    ? [
        { value: figures.collections.toLocaleString("en-US"), label: "collections" },
        { value: figures.assets.toLocaleString("en-US"), label: "assets registered" },
      ]
    : [];

  return (
    <Page>
      <SceneHero
        title={HOME_TITLE}
        description={HOME_LEAD}
        actions={[
          { label: "Start creating", href: CONSUMER_APP_URL },
          { label: "Build with the API", href: "/developers" },
        ]}
      >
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

      <PlainTerms title="What programmable IP means">
        <p>
          Today the rights to a photo, a song or a dataset live in contracts, emails and spreadsheets. Software cannot read them, so works get copied without
          credit and licensing takes weeks.
        </p>
        <p>
          <strong>Programmable IP writes the terms into the work itself.</strong> Anyone, and any application or AI agent, can see who created a work, when,
          and what its license allows. They can then buy the work or a license to it, and the payment goes straight to the owner.
        </p>
        <p>
          New terms are unfamiliar? The <TextLink href="/glossary">glossary</TextLink> explains every one in plain language.
        </p>
      </PlainTerms>

      <Wide>
        <div className="grid gap-5 md:grid-cols-3">
          {OUTCOMES.map((outcome) => (
            <IconCard key={outcome.title} {...outcome} />
          ))}
        </div>
      </Wide>

      <UseCases
        title="Who uses Medialane"
        description="Any organization that creates, owns or licenses content or data, and any product that wants to work with it."
        items={INDUSTRIES}
      />

      <Band
        title="One record, carried by the work"
        hue="purple"
        description={
          <>
            <p>
              When a work is registered, its record is written once and never changes: the title, the file, the creator, the date, the license and the AI
              policy. It is stored on decentralized networks, outside Medialane&apos;s servers, and goes with the work wherever it is sold or shared.
            </p>
            {typeof record === "string" ? null : <p>This is the live record of the photograph {EXAMPLE_ASSET.name}, read from the network as this page loads.</p>}
          </>
        }
        aside={typeof record === "string" ? undefined : <RecordCard record={record} />}
      />

      <Wide className="space-y-10">
        <Heading title="Services">Everything Medialane offers, each available in the apps and through the API.</Heading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <div key={service.title} className={index === 0 ? "md:col-span-2" : index === SERVICES.length - 1 ? "lg:col-span-2" : undefined}>
              <IconCard {...service} />
            </div>
          ))}
        </div>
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
        title="Put creative work on record"
        description="Create on medialane.io in minutes, register a catalog on the Launchpad, or talk to the team about a project."
        actions={[
          { label: "Start creating", href: CONSUMER_APP_URL },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
