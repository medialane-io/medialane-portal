import type { Metadata } from "next";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, ImageCard, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { TermSheet } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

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
    name: "Creative Commons Attribution-ShareAlike (CC BY-SA)",
    isDefault: true,
    summary: "Anyone can use and adapt the work, including commercially, if they credit the creator and share adaptations under the same license.",
    commercial: "yes",
    derivatives: "alike",
    attribution: "yes",
  },
  { name: "Creative Commons Attribution (CC BY)", summary: "Anyone can use and adapt the work for any purpose, as long as they credit the creator.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  { name: "Creative Commons Attribution-NonCommercial (CC BY-NC)", summary: "Anyone can use and adapt the work for non-commercial purposes, with credit.", commercial: "no", derivatives: "yes", attribution: "yes" },
  { name: "Creative Commons Attribution-NoDerivatives (CC BY-ND)", summary: "Anyone can share the work, including commercially, with credit, but not change it.", commercial: "yes", derivatives: "no", attribution: "yes" },
  {
    name: "Creative Commons Attribution-NonCommercial-ShareAlike (CC BY-NC-SA)",
    summary: "Non-commercial use and adaptation, with credit, and adaptations shared under the same license.",
    commercial: "no",
    derivatives: "alike",
    attribution: "yes",
  },
  { name: "Creative Commons Attribution-NonCommercial-NoDerivatives (CC BY-NC-ND)", summary: "Non-commercial sharing only, with credit and without changes.", commercial: "no", derivatives: "no", attribution: "yes" },
  { name: "Creative Commons Zero, Public Domain (CC0)", summary: "No rights reserved: anyone can use the work for any purpose, without credit.", commercial: "yes", derivatives: "yes", attribution: "no" },
  { name: "MIT", summary: "A permissive license common for code: use, change and sell, keeping the copyright notice.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  { name: "Apache License 2.0", summary: "A permissive license for code, like MIT, that also grants the right to use any related patents.", commercial: "yes", derivatives: "yes", attribution: "yes" },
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

const RULE_DOT: Record<Rule, string> = {
  yes: "bg-[hsl(var(--brand-blue))]",
  alike: "bg-[hsl(var(--brand-purple))]",
  no: "bg-[hsl(var(--brand-rose))]",
  owner: "bg-foreground/30",
};

const ASSET_PROPERTIES = [
  {
    word: "Recorded",
    text: "License, AI policy, territory and royalty are stored in the asset's metadata, next to its name, file, author and date. When the asset is sold or transferred, its license goes with it.",
  },
  {
    word: "Decentralized",
    text: "The metadata is stored on decentralized storage and the ownership record on a public blockchain. Neither depends on a Medialane server, so the terms stay readable if the platform stops operating.",
  },
  {
    word: "Immutable",
    text: "The metadata is addressed by its own content, so any change would produce a different address. The terms a buyer reads today are the ones the owner set at creation.",
  },
];

const TERMS: { label: string; value: string }[] = [
  { label: "Territory", value: "Worldwide, or one of five regions: North America, Europe, Asia-Pacific, Latin America, Middle East and Africa." },
  { label: "AI policy", value: "Whether AI systems may use the work: Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The share of each sale the marketplace pays to the creator, every time the asset changes hands there." },
  { label: "Optional terms", value: "Exclusivity, a time limit, sublicensing rules, revocability and a link to the owner's legal text." },
];

const QUESTIONS = [
  {
    question: "Is one license right for every work?",
    answer: (
      <>
        <p>
          No. The choice depends on how the work should be used. Creative Commons Attribution-ShareAlike (CC BY-SA), the default, lets anyone reuse and adapt it with credit, keeping adaptations open. A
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
    question: "Is there recourse if a license is ignored?",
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

export default function LicensingPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<TermSheet />} />

      <Wide>
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <p className="text-balance font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-[2.25rem]">
            A license is the permission an owner gives others to use a work: whether they may earn from it, change it or must credit the creator, and where.
          </p>
          <div className="space-y-5 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 lg:pt-2 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
            <p>Usually that permission sits in a contract or a line of small print that software cannot read.</p>
            <p>
              On Medialane every work carries its license in its own record, in the same structure every time. A person understands it at a glance, and an app or
              AI agent reads it automatically. The <TextLink href="/glossary">glossary</TextLink> explains each term.
            </p>
          </div>
        </section>
      </Wide>

      <Wide>
        <section className="scene-hero on-dark rounded-[2rem] p-8 sm:p-12">
          <h2 className="max-w-2xl font-display text-[1.7rem] font-semibold leading-tight sm:text-[2.2rem]">The license is part of the asset</h2>
          <p className="mt-3 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-white/70">
            Terms are not kept in a separate contract or on a website that can change. They are written into the asset when it is created.
          </p>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {ASSET_PROPERTIES.map((property) => (
              <div key={property.word}>
                <dt className="font-display text-[1.6rem] font-semibold">{property.word}</dt>
                <dd className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-white/70">{property.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="License presets">
          Each asset carries one of these presets, or custom terms. Creative Commons Attribution-ShareAlike (CC BY-SA) is selected by default. Marketplaces, wallets and AI agents read the choice
          directly from the asset.
        </Heading>
        <ul className="space-y-3 md:hidden">
          {PRESETS.map((preset) => (
            <li key={preset.name} className="rounded-[1.5rem] bg-foreground/[0.03] p-5">
              <p className="flex items-center gap-2.5">
                <span className="font-display text-lg font-semibold text-foreground">{preset.name}</span>
                {preset.isDefault ? <span className="chip">Default</span> : null}
              </p>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-foreground/60">{preset.summary}</p>
              <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
                {(["commercial", "derivatives", "attribution"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2 text-foreground/80">
                    <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${RULE_DOT[preset[key]]}`} />
                    {RULE_TEXT[key][preset[key]]}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <table className="w-full border-separate border-spacing-y-1.5 text-left text-[0.9375rem]">
            <thead>
              <tr className="text-sm text-foreground/55">
                <th scope="col" className="px-5 pb-2 font-medium">Preset</th>
                <th scope="col" className="px-4 pb-2 font-medium">Commercial use</th>
                <th scope="col" className="px-4 pb-2 font-medium">Adaptations</th>
                <th scope="col" className="px-4 pb-2 font-medium">Credit</th>
              </tr>
            </thead>
            <tbody>
              {PRESETS.map((preset) => (
                <tr key={preset.name} className="[&>*]:bg-foreground/[0.03]">
                  <th scope="row" className="max-w-[26rem] rounded-l-2xl px-5 py-4 align-top font-normal">
                    <span className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-semibold text-foreground">{preset.name}</span>
                      {preset.isDefault ? <span className="chip">Default</span> : null}
                    </span>
                    <span className="mt-1 block text-pretty text-sm leading-relaxed text-foreground/60">{preset.summary}</span>
                  </th>
                  {(["commercial", "derivatives", "attribution"] as const).map((key, index) => (
                    <td key={key} className={`px-4 py-4 align-top ${index === 2 ? "rounded-r-2xl" : ""}`}>
                      <span className="flex items-center gap-2 text-foreground/80">
                        <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${RULE_DOT[preset[key]]}`} />
                        {RULE_TEXT[key][preset[key]]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Further terms">Beyond the preset, each asset records these terms, so a buyer or an AI agent knows exactly what the owner granted.</Heading>
        <PhotoSplit image="/img/streaming-content-gamer.webp">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {TERMS.map((term) => (
              <div key={term.label} className="border-l-4 border-[hsl(var(--brand-purple))] pl-5">
                <dt className="font-display text-lg font-semibold text-foreground">{term.label}</dt>
                <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{term.value}</dd>
              </div>
            ))}
          </dl>
        </PhotoSplit>
      </Wide>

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
        title="Licensing for catalogs and products"
        description="Set terms across a whole catalog on the Launchpad, or read and grant licenses from a product through the API."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
