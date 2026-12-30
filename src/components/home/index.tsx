import {
  ArrowLeftRight,
  Bot,
  Briefcase,
  CircleDollarSign,
  Code,
  EyeOff,
  FileText,
  Fingerprint,
  Globe,
  Landmark,
  Music,
  Network,
  Newspaper,
  Rocket,
  Scale,
  ShieldCheck,
  Wallet,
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
  "Registration and licensing for creative work, available in the Medialane apps and through an API.";

export const HOME_DESCRIPTION =
  "Programmable IP is intellectual property with its license terms recorded in a form software can read. An application can see who created a work and what its license allows, then buy the work or request a license from the owner.";

const OUTCOMES: { icon: LucideIcon; hue: Hue; title: string; href: string; description: string }[] = [
  {
    icon: Fingerprint,
    hue: "blue",
    title: "Authorship records",
    href: "/ip-protection",
    description: "A public, dated record of the creator of each work.",
  },
  {
    icon: Scale,
    hue: "purple",
    title: "License terms",
    href: "/licensing",
    description: "Conditions for commercial use and adaptations, readable by people and software.",
  },
  {
    icon: Bot,
    hue: "maeve",
    title: "AI policy",
    href: "/ai-data",
    description: "A statement of the AI uses the owner allows, recorded with the work.",
  },
  {
    icon: CircleDollarSign,
    hue: "rose",
    title: "Monetization",
    href: "/monetization",
    description: "Services such as memberships and licensing.",
  },
];

const INDUSTRIES = [
  {
    icon: Newspaper,
    hue: "blue" as const,
    title: "Media and publishing",
    description: "Registration of articles and photographs with their license. A WordPress plugin registers posts from the editor.",
  },
  {
    icon: Music,
    hue: "purple" as const,
    title: "Music, events and entertainment",
    description: "Limited editions and memberships for labels and studios, and tickets for event promoters.",
  },
  {
    icon: Landmark,
    hue: "maeve" as const,
    title: "Institutions and education",
    description: "Registration of archives with the author and date of each object, and certificates with a public record.",
  },
  {
    icon: Bot,
    hue: "rose" as const,
    title: "AI companies",
    description: "Licensed works for AI training, with the origin and permissions of each item.",
  },
  {
    icon: Briefcase,
    hue: "orange" as const,
    title: "Agencies and studios",
    description: "A record of the creator and license of each deliverable, for studios and their clients.",
  },
  {
    icon: Code,
    hue: "blue" as const,
    title: "Platforms and developers",
    description: "Registration and licensing inside an existing product, through an API.",
  },
];

const FOUNDATIONS: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Network, title: "Decentralized", description: "Records live on a public blockchain and on decentralized storage." },
  { icon: ShieldCheck, title: "Censorship resistant", description: "Assets and ownership are kept on an open network shared by many participants." },
  { icon: EyeOff, title: "Private by design", description: "Creators keep ownership of their information, and profile details are optional." },
  { icon: ArrowLeftRight, title: "Atomic settlement", description: "Payment and ownership transfer together, in a single transaction." },
  { icon: Wallet, title: "Self-custody", description: "Assets and payments stay in the owner's wallet." },
  { icon: Code, title: "Open source", description: "The code is public and open to audit." },
];

const SERVICES: { icon: LucideIcon; hue: Hue; title: string; href: string; description: ReactNode }[] = [
  {
    icon: FileText,
    hue: "blue",
    title: "Tokenization",
    href: "/tokenization",
    description:
      "Registration of a work as a digital asset, with a public record.",
  },
  {
    icon: ShieldCheck,
    hue: "rose",
    title: "IP protection",
    href: "/ip-protection",
    description: `Public, dated evidence of the creator of a work, alongside the copyright that applies in ${BERNE_COUNTRIES} countries.`,
  },
  {
    icon: Scale,
    hue: "purple",
    title: "Content licensing",
    href: "/licensing",
    description: "Standard licenses such as Creative Commons, and paid licenses agreed with the owner.",
  },
  {
    icon: Bot,
    hue: "maeve",
    title: "Data for AI training",
    href: "/ai-data",
    description: "Works with a recorded AI policy and a traceable origin.",
  },
  {
    icon: CircleDollarSign,
    hue: "orange",
    title: "Monetization",
    href: "/monetization",
    description: "Listings, limited editions, memberships and sponsorships, with payment from the buyer to the owner.",
  },
  {
    icon: Globe,
    hue: "blue",
    title: "Global markets",
    href: "/global-markets",
    description: "An online marketplace for registered works, open to international buyers.",
  },
  {
    icon: Rocket,
    hue: "purple",
    title: "Launchpad for digital assets",
    href: "/launchpad",
    description: "Registration of whole catalogs, and delivery of tickets and certificates to a list of recipients.",
  },
];

export async function HomePage() {
  const figures = await liveFigures();
  const totals = figures
    ? [
        { value: figures.collections.toLocaleString("en-US"), label: "collections" },
        { value: figures.assets.toLocaleString("en-US"), label: "assets" },
      ]
    : [];

  return (
    <Page>
      <SceneHero
        title={HOME_TITLE}
        description={HOME_LEAD}
        actions={[
          { label: "Explore the services", href: "/services" },
          { label: "Contact the team", href: "/contact" },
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

      <Wide>
        <PhotoSplit image="/img/creator-intellectual-property-tokenization-medialane.webp">
          <h2 className="text-balance font-display text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[2.75rem]">
            Programmable IP keeps the terms of a work with the work.
          </h2>
          <div className="mt-8 space-y-5 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
            <p>
              A programmable license records the rights to a photo or a song in a form that people and applications can read.
            </p>
            <p>
              People and applications can read the license of a work, and send a purchase or a license request to its owner. The <TextLink href="/glossary">glossary</TextLink> explains the terms used here.
            </p>
          </div>
        </PhotoSplit>
      </Wide>

      <Wide>
        <ul className="grid overflow-hidden rounded-[2rem] sm:grid-cols-2 lg:grid-cols-4">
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
        <Heading title="Sectors">Examples of organizations that work with creative content.</Heading>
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
        title="The record of a work"
        hue="purple"
        description={
          <p>
            Registration creates a permanent record with the title, file, creator, date, license and AI policy of a work. The record stays with the work when it is transferred or shared.
          </p>
        }
        aside={<RecordSpecimen />}
      />

      <Wide className="space-y-12">
        <Heading title="Foundations">The principles that give each record its integrity.</Heading>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDATIONS.map((item) => (
            <li key={item.title}>
              <item.icon aria-hidden className="h-7 w-7 text-[hsl(var(--brand-purple))]" strokeWidth={1.7} />
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.description}</p>
            </li>
          ))}
        </ul>
        <p>
          <TextLink href="/infrastructure" className="text-[0.9375rem] font-medium">Open infrastructure</TextLink>
        </p>
      </Wide>

      <Wide className="space-y-12">
        <Heading title="Services">Available in the Medialane apps and through the API.</Heading>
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
                The services are available through a public API and an open-source TypeScript SDK. A product can register works and read their licenses, and pays per call with credits.
              </p>
              <p>AI agents use the same API with an account of their own.</p>
              <p>
                <TextLink href="/developers">For developers</TextLink> · <TextLink href="/agents">For AI agents</TextLink>
              </p>
            </Text>
          </div>
          <CodeSample samples={LIST_COLLECTIONS} />
        </div>
      </Wide>

      <NextStep
        title="Medialane for business and developers"
        description="The team can help plan a catalog registration or an API integration."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
