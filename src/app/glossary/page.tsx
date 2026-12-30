import type { Metadata } from "next";
import { NextStep, Page, SimpleHeader, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "Glossary";
const description = "Definitions of the terms used across Medialane.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/glossary"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

type Term = { term: string; technical?: string; meaning: string };

const GROUPS: { title: string; terms: Term[] }[] = [
  {
    title: "Ownership and rights",
    terms: [
      {
        term: "Programmable IP",
        meaning:
          "Intellectual property with its license terms recorded in a form software can read.",
      },
      {
        term: "Digital asset",
        meaning: "A public record of a work that a person or company can hold and transfer. The rights to use the work are the ones its license grants.",
      },
      {
        term: "Registering a work",
        technical: "Tokenization",
        meaning: "Creating the digital asset for a work, with a public record of its details.",
      },
      {
        term: "Record",
        meaning: "The details stored with an asset, such as its title, creator, date and license.",
      },
      {
        term: "Berne Convention",
        meaning: `The international copyright treaty, with ${BERNE_COUNTRIES} member countries. Under the convention, copyright exists from the moment a work is created.`,
      },
      {
        term: "Collection",
        meaning: "A group of assets released together, such as a photo series, an album or an archive. Each collection belongs to its creator.",
      },
    ],
  },
  {
    title: "Licensing",
    terms: [
      { term: "License", meaning: "The conditions under which others may use a work, such as credit, territory or commercial use." },
      { term: "AI policy", meaning: "The part of a license that covers use by AI systems. Allowed, Training Only or Not Allowed." },
      { term: "Royalty", meaning: "The share of a resale on the Medialane marketplace that goes to the creator, when the creator sets one." },
      { term: "Remix", technical: "Derivative", meaning: "A new work based on an existing one, with the original named in its record." },
      { term: "Sponsorship", meaning: "A payment to the owner of a work in exchange for a license, which the sponsor receives as a digital asset." },
      { term: "Creative Commons", meaning: "A family of standard public licenses, such as Creative Commons Attribution (CC BY) or Creative Commons Attribution-ShareAlike (CC BY-SA), that say how a work may be shared and reused." },
    ],
  },
  {
    title: "Monetization",
    terms: [
      { term: "Listing", meaning: "An asset offered on the marketplace at a fixed price. Buyers can purchase it at that price or make an offer." },
      { term: "Edition", meaning: "One of a set number of identical copies of a work. Each copy has its own owner." },
      { term: "Timed release", meaning: "The release of a new collection, at a fixed price or for free, within a set window of time." },
      { term: "Membership", technical: "IP Club", meaning: "A card that gives access to a creator's community or content, held by the member." },
      { term: "Digital currency", meaning: "The form of payment used on Medialane, such as USDC, which tracks the US dollar." },
    ],
  },
  {
    title: "Accounts and records",
    terms: [
      { term: "Account", meaning: "The place where a person or company holds digital assets and approves actions on them." },
      { term: "Public record", meaning: "An entry on a public blockchain, open for anyone to read." },
      { term: "Decentralized storage", meaning: "A network of independent computers that keeps files at an address derived from their content." },
      { term: "Atomic settlement", meaning: "An exchange in which payment and ownership transfer together, in a single transaction." },
      { term: "Self-custody", meaning: "Assets and payments held in the owner's own wallet." },
      { term: "Censorship resistance", meaning: "The strength of a record kept on an open network shared by many participants." },
      { term: "Personal asset", meaning: "An asset that stays with the person it was issued to, such as a certificate." },
    ],
  },
  {
    title: "Building with Medialane",
    terms: [
      { term: "API", meaning: "The interface through which other software uses Medialane's services." },
      { term: "SDK", meaning: "A software library, @medialane/sdk, for using the API from TypeScript and JavaScript." },
      { term: "Credits", meaning: "The unit that pays for API calls and Launchpad services. One credit costs $0.01." },
      { term: "AI agent", meaning: "A program that carries out tasks for a person or company. Agents can use the API with their own account and credits." },
    ],
  },
];

export default function GlossaryPage() {
  return (
    <Page>
      <SimpleHeader title={title} description={description} />
      <Wide className="space-y-16">
        <nav aria-label="Glossary sections" className="flex flex-wrap justify-center gap-2">
          {GROUPS.map((group) => (
            <a key={group.title} href={`#${group.title.toLowerCase().replace(/\s+/g, "-")}`} className="chip transition-opacity hover:opacity-85">
              {group.title}
            </a>
          ))}
        </nav>
        {GROUPS.map((group) => (
          <section key={group.title} id={group.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-28 space-y-6">
            <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem]">{group.title}</h2>
            <dl className="grid gap-4 md:grid-cols-2">
              {group.terms.map((item) => (
                <div key={item.term} className="surface p-6 sm:p-7">
                  <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-xl font-semibold text-foreground">{item.term}</span>
                    {item.technical ? <span className="text-sm text-foreground/50">{item.technical}</span> : null}
                  </dt>
                  <dd className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </Wide>
      <NextStep
        title="More information"
        description="The documentation covers these topics in more detail, and the team can help with specific questions."
        actions={[
          { label: "Read the docs", href: "https://docs.medialane.io" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
