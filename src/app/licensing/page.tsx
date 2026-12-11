import type { Metadata } from "next";
import { FileCheck2, Lock, Network } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, Band, IconCard, ImageCard, NextStep, Page, PlainTerms, Questions, RecordCard, Wide } from "@/components/site/visuals";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord, type AssetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Content licensing";
const description =
  "Every asset carries its license: who may use the work, for what, and on which terms. The license is part of the asset itself, so it travels with the work wherever it goes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/licensing"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

type Rule = "yes" | "no" | "alike" | "owner";

const PRESETS: { name: string; summary: string; commercial: Rule; derivatives: Rule; attribution: Rule; isDefault?: boolean }[] = [
  {
    name: "CC BY-SA",
    isDefault: true,
    summary: "Anyone can use and adapt the work, including commercially, if they credit the creator and share adaptations under the same license.",
    commercial: "yes",
    derivatives: "alike",
    attribution: "yes",
  },
  { name: "CC BY", summary: "Anyone can use and adapt the work for any purpose, as long as they credit the creator.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  { name: "CC BY-NC", summary: "Anyone can use and adapt the work for non-commercial purposes, with credit.", commercial: "no", derivatives: "yes", attribution: "yes" },
  { name: "CC BY-ND", summary: "Anyone can share the work, including commercially, with credit, but not change it.", commercial: "yes", derivatives: "no", attribution: "yes" },
  {
    name: "CC BY-NC-SA",
    summary: "Non-commercial use and adaptation, with credit, and adaptations shared under the same license.",
    commercial: "no",
    derivatives: "alike",
    attribution: "yes",
  },
  { name: "CC BY-NC-ND", summary: "Non-commercial sharing only, with credit and without changes.", commercial: "no", derivatives: "no", attribution: "yes" },
  { name: "CC0", summary: "No rights reserved: anyone can use the work for any purpose, without credit.", commercial: "yes", derivatives: "yes", attribution: "no" },
  { name: "MIT", summary: "A permissive license common for code: use, change and sell, keeping the copyright notice.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  { name: "Apache 2.0", summary: "A permissive license for code, like MIT, that also grants the right to use any related patents.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  {
    name: "All Rights Reserved",
    summary: "No use without the owner's permission. Licenses are agreed one at a time, through license requests.",
    commercial: "no",
    derivatives: "no",
    attribution: "yes",
  },
  { name: "Custom", summary: "Terms written by the owner, with a link to their own legal text.", commercial: "owner", derivatives: "owner", attribution: "owner" },
];

const RULE_TEXT: Record<"commercial" | "derivatives" | "attribution", Record<Rule, string>> = {
  commercial: { yes: "Commercial use", no: "Non-commercial", alike: "", owner: "Set by the owner" },
  derivatives: { yes: "Adaptations allowed", no: "No adaptations", alike: "Share-alike", owner: "Set by the owner" },
  attribution: { yes: "Credit required", no: "No credit needed", alike: "", owner: "Set by the owner" },
};

const RULE_TONE: Record<Rule, string> = {
  yes: "bg-brand-blue/10 text-[hsl(var(--brand-blue))]",
  alike: "bg-brand-purple/12 text-[hsl(var(--brand-purple))]",
  no: "bg-brand-rose/12 text-[hsl(var(--brand-rose))]",
  owner: "bg-foreground/[0.06] text-foreground/75",
};

const TERMS: { label: string; value: string }[] = [
  { label: "Territory", value: "Worldwide, or one of five regions: North America, Europe, Asia-Pacific, Latin America, Middle East and Africa." },
  { label: "AI policy", value: "Whether AI systems may use the work: Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The share of each sale the marketplace pays to the creator, every time the asset changes hands there." },
  { label: "Optional terms", value: "Exclusivity, a time limit, sublicensing rules, revocability and a link to the owner's legal text." },
];

const QUESTIONS = [
  {
    question: "Which license fits which purpose?",
    answer: (
      <>
        <p>
          It depends on how the work should be used. CC BY-SA, the default, lets anyone reuse and adapt it with credit, keeping adaptations open. A
          non-commercial license (NC) stops others from making money with it. All Rights Reserved means every use needs the owner&apos;s permission, which the owner can then
          sell through license requests.
        </p>
      </>
    ),
  },
  {
    question: "Can licenses to a work be sold?",
    answer: (
      <p>
        Yes. Anyone can send the owner a license request with terms and a fee, and the owner decides whether to accept. Sponsors can also pay for a license, which they
        receive as an asset of their own.
      </p>
    ),
  },
  {
    question: "What if someone ignores the license?",
    answer: (
      <p>
        The record is public, timestamped evidence of the terms the owner set and when, which supports the owner in a dispute. Disputes are settled under the law of each
        country, as for any license. Medialane does not provide legal advice.
      </p>
    ),
  },
  {
    question: "Can a license be changed later?",
    answer: <p>No. The terms are fixed when the work is registered. To offer different terms, the owner registers a new version, and the original stays on record.</p>,
  },
];

/** The example asset's record, or its terms as written at creation if the API cannot be reached. */
function exampleRecord(live: AssetRecord | string): AssetRecord {
  if (typeof live !== "string") return live;
  return {
    name: EXAMPLE_ASSET.name,
    description: null,
    image: null,
    href: EXAMPLE_ASSET.href,
    terms: EXAMPLE_ASSET.terms.map((term) => (term.label === "AI and data mining" ? { ...term, label: "AI policy" } : term)),
  };
}

export default async function LicensingPage() {
  const record = exampleRecord(await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId));

  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Create an asset", href: CONSUMER_APP_URL },
          { label: "Look up an asset", href: "/lookup" },
        ]}
        aside={<RecordCard record={record} />}
      />

      <PlainTerms title="What a license on a work means">
        <p>
          A license is the permission an owner gives others to use a work: whether they may make money with it, change it, or must credit the creator, and
          where. Usually it sits in a contract or a line of small print that software cannot read.
        </p>
        <p>
          On Medialane <strong>every work carries its license in its own record</strong>, in the same structure every time. A person understands it at a
          glance, and an app or AI agent reads it automatically. New to the terms? See the <TextLink href="/glossary">glossary</TextLink>.
        </p>
      </PlainTerms>

      <Wide className="space-y-10">
        <Heading title="The license is part of the asset">
          Terms are not kept in a separate contract or on a website that can change. They are written into the asset when it is created.
        </Heading>
        <div className="grid gap-5 md:grid-cols-3">
          <IconCard
            icon={FileCheck2}
            hue="blue"
            title="Recorded with the work"
            description="License, AI policy, territory and royalty are stored in the asset's metadata, next to its name, file, author and date. When the asset is sold or transferred, its license goes with it."
          />
          <IconCard
            icon={Network}
            hue="purple"
            title="Decentralized information"
            description="The metadata is stored on decentralized storage and the ownership record on a public blockchain. Neither depends on a Medialane server, so the terms stay readable if the platform stops operating."
          />
          <IconCard
            icon={Lock}
            hue="rose"
            title="Immutable format"
            description="The metadata is addressed by its own content, so any change would produce a different address. The terms a buyer reads today are the ones the owner set at creation."
          />
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Choose a license">
          Each asset carries one of these presets, or custom terms. CC BY-SA is selected by default. Marketplaces, wallets and AI agents read the choice
          directly from the asset.
        </Heading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((preset) => (
            <li key={preset.name} className="surface flex flex-col gap-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-foreground">{preset.name}</h3>
                {preset.isDefault ? <span className="chip">Default</span> : null}
              </div>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{preset.summary}</p>
              <ul aria-label={`${preset.name} terms`} className="mt-auto flex flex-wrap gap-2 pt-1">
                {(["commercial", "derivatives", "attribution"] as const).map((key) => (
                  <li key={key} className={`rounded-full px-2.5 py-1 text-[0.8125rem] font-medium ${RULE_TONE[preset[key]]}`}>
                    {RULE_TEXT[key][preset[key]]}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Wide>

      <Band
        title="What every license states"
        hue="purple"
        description={<p>Beyond the preset, each asset records the terms below, so a buyer or an AI agent knows exactly what the owner granted.</p>}
        aside={
          <dl className="surface w-full max-w-[34rem] p-7 sm:p-8">
            {TERMS.map((term, index) => (
              <div key={term.label} className={index === 0 ? "" : "mt-6"}>
                <dt className="font-display text-lg font-semibold text-foreground">{term.label}</dt>
                <dd className="mt-1 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{term.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Wide className="space-y-10">
        <Heading title="Licensing deals" />
        <div className="grid gap-5 lg:grid-cols-3">
          <ImageCard
            image="/img/music.webp"
            tall
            title="Remixes"
            description="Anyone can create a derivative of an asset. The derivative records its parent and, when the parent's license requires it, the original creator's attribution, so any work can be traced back through its derivatives to its origin."
          />
          <ImageCard
            image="/img/business.webp"
            tall
            title="License requests"
            description="Anyone can propose terms and a fee to an owner. When the owner accepts, the licensed work is created for the requester. Paid commercial licenses are agreed this way, and so is permission to build on a work marked no-derivatives."
          />
          <ImageCard
            image="/img/sponsorship.webp"
            tall
            title="Sponsorship"
            description="An owner can invite sponsorship bids on a work, or a sponsor can propose terms on any work. When a deal is accepted, the payment goes to the owner and the sponsor receives the license as an asset of its own. If the sponsor later resells it, the owner earns a royalty."
          />
        </div>
      </Wide>
      <Questions items={QUESTIONS} />

      <NextStep
        title="Set the terms of every work"
        description="A license is chosen with every work registered on medialane.io. The team can advise on licensing whole catalogs."
        actions={[
          { label: "Create an asset", href: CONSUMER_APP_URL },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
