import type { Metadata } from "next";
import { NextStep, Page, SimpleHeader, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "Glossary";
const description = "The terms used across Medialane, explained in plain language for business readers, with the technical name for developers.";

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
          "Intellectual property whose terms are written into the work itself, in a form software can read. Anyone, or any application or AI agent, can see who created it, what its license allows, and buy it or a license to it.",
      },
      {
        term: "Digital asset",
        technical: "Token, NFT",
        meaning: "A unique, ownable record of a work on a public blockchain. Whoever holds it owns that copy of the work and can sell or transfer it.",
      },
      {
        term: "Registering a work",
        technical: "Tokenization, minting",
        meaning: "Creating the digital asset for a work, with its title, file, creator, date and license written into its record.",
      },
      {
        term: "Record",
        technical: "Metadata",
        meaning: "The details stored with an asset: its title, file, creator, creation date, license, AI policy and royalty. It is fixed when the asset is created.",
      },
      {
        term: "Berne Convention",
        meaning: `The international copyright treaty, with ${BERNE_COUNTRIES} member countries. Copyright exists from the moment a work is created, with no registration needed.`,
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
      { term: "License", meaning: "The terms under which others may use a work: commercially or not, with or without changes, with or without credit, and where." },
      { term: "AI policy", meaning: "Part of every license: whether AI systems may use the work. Allowed, Training Only or Not Allowed." },
      { term: "Royalty", meaning: "The share of each sale through the marketplace that goes back to the creator, every time the asset is resold." },
      { term: "Remix", technical: "Derivative", meaning: "A new work built on an existing one. It records the original it comes from, so its origin can always be traced." },
      { term: "Sponsorship", meaning: "A payment to the owner of a work in exchange for a license, which the sponsor receives as an asset of its own." },
      { term: "Creative Commons", meaning: "A family of standard public licenses, such as Creative Commons Attribution (CC BY) or Creative Commons Attribution-ShareAlike (CC BY-SA), that say how a work may be shared and reused." },
    ],
  },
  {
    title: "Selling and earning",
    terms: [
      { term: "Listing", meaning: "An asset put up for sale at a fixed price. Buyers can purchase it at that price or make an offer." },
      { term: "Edition", meaning: "One of a set number of identical copies of a work. Each copy is owned and resold on its own." },
      { term: "Drop", meaning: "The release of a new collection for sale, at a fixed price or for free, within a set window of time." },
      { term: "Membership", technical: "IP Club", meaning: "A card that gives access to a creator's community or content, which members own and can resell." },
      { term: "Creator coin", meaning: "A coin with a fixed supply, launched by a creator, that can be bought and sold at any time." },
      { term: "Stablecoin", meaning: "A digital currency that tracks the US dollar, such as USDC or USDT, used to set and pay prices." },
    ],
  },
  {
    title: "Technology",
    terms: [
      { term: "Blockchain", meaning: "A public, shared record of transactions that no single company controls and that cannot be changed after the fact." },
      { term: "Onchain", meaning: "Recorded on a blockchain, and so public, permanent and verifiable by anyone." },
      {
        term: "Smart contract",
        meaning: "Software that runs on a blockchain and carries out its rules automatically, such as transferring an asset and its payment together.",
      },
      { term: "Wallet", meaning: "The account that holds digital assets and approves transactions. Medialane can create one for people who do not have one." },
      { term: "Decentralized storage", technical: "IPFS", meaning: "Storage spread across many independent computers, where a file's address is derived from its content, so it cannot be changed unnoticed." },
      {
        term: "Open token standards",
        technical: "ERC-721, ERC-1155, ERC-20",
        meaning: "Shared formats for unique assets, editions and coins, so any compatible marketplace or wallet can display and trade them.",
      },
      { term: "Non-transferable", technical: "Soulbound", meaning: "An asset that stays with the person it was issued to, such as a certificate or proof of attendance." },
    ],
  },
  {
    title: "Building with Medialane",
    terms: [
      { term: "API", meaning: "The interface through which software uses Medialane's services: reading records and licenses, creating assets and trading." },
      { term: "SDK", meaning: "A software library, @medialane/sdk, that makes the API easier to use from TypeScript and JavaScript." },
      { term: "Credits", meaning: "The unit that pays for API calls and Launchpad services. One credit costs $0.01, bought with USDC." },
      { term: "AI agent", meaning: "A program that acts on its own. Agents use the same API as people, with their own wallet and credits." },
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
        title="Still have a question?"
        description="The documentation goes deeper into every topic, and the team can help with any project."
        actions={[
          { label: "Read the docs", href: "https://docs.medialane.io" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
