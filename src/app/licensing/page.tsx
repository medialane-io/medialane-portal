import type { Metadata } from "next";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, ImageCard, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { TermSheet } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Content licensing";
const description =
  "License terms recorded with each work, from Creative Commons presets to custom conditions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/licensing"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

type Rule = "yes" | "no" | "alike" | "owner" | "agreed";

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
  { name: "Creative Commons Attribution-NoDerivatives (CC BY-ND)", summary: "Sharing of the unchanged work, including commercially, with credit.", commercial: "yes", derivatives: "no", attribution: "yes" },
  {
    name: "Creative Commons Attribution-NonCommercial-ShareAlike (CC BY-NC-SA)",
    summary: "Non-commercial use and adaptation, with credit, and adaptations shared under the same license.",
    commercial: "no",
    derivatives: "alike",
    attribution: "yes",
  },
  { name: "Creative Commons Attribution-NonCommercial-NoDerivatives (CC BY-NC-ND)", summary: "Non-commercial sharing of the unchanged work, with credit.", commercial: "no", derivatives: "no", attribution: "yes" },
  { name: "Creative Commons Zero, Public Domain (CC0)", summary: "Use of the work for any purpose. Credit is optional.", commercial: "yes", derivatives: "yes", attribution: "no" },
  { name: "MIT", summary: "A permissive license common for code, with the copyright notice kept.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  { name: "Apache License 2.0", summary: "A permissive license for code, like MIT, that also grants the right to use any related patents.", commercial: "yes", derivatives: "yes", attribution: "yes" },
  {
    name: "All Rights Reserved",
    summary: "Use with the owner's permission, agreed through license requests.",
    commercial: "agreed",
    derivatives: "agreed",
    attribution: "agreed",
  },
  { name: "Custom", summary: "Terms written by the owner, with a link to their own legal text.", commercial: "owner", derivatives: "owner", attribution: "owner" },
];

const RULE_TEXT: Record<"commercial" | "derivatives" | "attribution", Record<Rule, string>> = {
  commercial: { yes: "Commercial use", no: "Non-commercial", alike: "", owner: "Set by the owner", agreed: "By agreement" },
  derivatives: { yes: "Adaptations allowed", no: "No adaptations", alike: "Share-alike", owner: "Set by the owner", agreed: "By agreement" },
  attribution: { yes: "Credit required", no: "Credit optional", alike: "", owner: "Set by the owner", agreed: "By agreement" },
};

const RULE_DOT: Record<Rule, string> = {
  yes: "bg-[hsl(var(--brand-blue))]",
  alike: "bg-[hsl(var(--brand-purple))]",
  no: "bg-[hsl(var(--brand-rose))]",
  owner: "bg-foreground/30",
  agreed: "bg-foreground/30",
};

const ASSET_PROPERTIES = [
  {
    word: "Attached to the work",
    text: "The license is part of the asset's record and stays with it after a transfer.",
  },
  {
    word: "Immutable",
    text: "The terms stay as the owner set them at registration.",
  },
  {
    word: "Decentralized",
    text: "Terms and ownership are kept on decentralized storage and a public blockchain.",
  },
  {
    word: "Machine-readable",
    text: "People, marketplaces and AI agents read the same terms.",
  },
];

const TERMS: { label: string; value: string }[] = [
  { label: "Territory", value: "Worldwide, or one of five regions: North America, Europe, Asia-Pacific, Latin America, Middle East and Africa." },
  { label: "AI policy", value: "Whether AI systems may use the work: Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The share of a resale on the Medialane marketplace that goes to the creator, when one is set." },
  { label: "Optional terms", value: "Exclusivity, a time limit, sublicensing rules, revocability and a link to the owner's legal text." },
];

const QUESTIONS = [
  {
    question: "How is a license chosen?",
    answer: (
      <>
        <p>
          The choice depends on the uses the owner wants to allow. Creative Commons Attribution-ShareAlike (CC BY-SA), the default, allows reuse and adaptation with credit, under the same license. Non-commercial licenses (NC) allow use outside commercial activity. With All Rights Reserved, uses are agreed with the owner through license requests.
        </p>
      </>
    ),
  },
  {
    question: "How are paid licenses agreed?",
    answer: (
      <p>
        An interested party sends the owner a license request with terms and a fee, and the owner can accept or decline it. Sponsors can also pay for a license, which they receive as a digital asset.
      </p>
    ),
  },
  {
    question: "How are license terms updated?",
    answer: <p>The owner can offer different terms by registering a new version of the work. The original stays on record.</p>,
  },
];

export default function LicensingPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<TermSheet />} actions={[{ label: "Register a catalog", href: "/launchpad/data-tokenization" }, { label: "Contact the team", href: "/contact" }]} />

      <Wide>
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <p className="text-balance font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-[2.25rem]">
            A license is the permission an owner gives others to use a work, with conditions such as credit or territory.
          </p>
          <div className="space-y-5 text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 lg:pt-2 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
            <p>Medialane records these conditions in the same structure for each work.</p>
            <p>
              People can read them on the page of the asset, and applications through the API. The <TextLink href="/glossary">glossary</TextLink> explains the terms used here.
            </p>
          </div>
        </section>
      </Wide>

      <Wide>
        <section className="scene-hero on-dark rounded-[2rem] p-8 sm:p-12">
          <h2 className="max-w-2xl font-display text-[1.7rem] font-semibold leading-tight sm:text-[2.2rem]">The license is part of the asset</h2>
          <p className="mt-3 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-white/70">
            The terms are written into the record at registration.
          </p>
          <dl className="mt-10 grid gap-10 md:grid-cols-2">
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
          An asset carries one of these presets or custom terms. Creative Commons Attribution-ShareAlike (CC BY-SA) is selected by default.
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
        <Heading title="Further terms">Additional terms recorded with the license.</Heading>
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
            description="A new work based on an existing one. Its record names the original and, when the license requires it, credits the creator."
          />
          <ImageCard
            image="/img/business.webp"
            tall
            title="License requests"
            description="A proposal of terms and a fee, sent to the owner. When the owner accepts, the licensed work is created for the requester."
          />
          <ImageCard
            image="/img/sponsorship.webp"
            tall
            title="Sponsorship"
            description="A sponsor and an owner agree terms for a work. The sponsor pays the owner and receives a license as a digital asset."
          />
        </div>
      </Wide>
      <Questions items={QUESTIONS} />

      <NextStep
        title="Licensing for catalogs and products"
        description="License terms can be set for a whole catalog on the Launchpad, or managed through the API."
        actions={[
          { label: "Contact the team", href: "/contact" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
