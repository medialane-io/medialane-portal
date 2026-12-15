import type { Metadata } from "next";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { AssetMosaic, LayerStack } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Tokenization";
const description =
  "Register any work or dataset as a digital asset: a permanent, public record of who created it, when and on what terms, which its owner can license and sell.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const SECTORS = [
  { name: "Photography and stock", assets: "Portfolios, series and single images, each with its own license for reuse." },
  { name: "Publishing and media", assets: "Articles, posts, illustrations and video, registered as they are published." },
  { name: "Music and audio", assets: "Tracks, albums, stems and podcasts, released as single works or editions." },
  { name: "Archives and museums", assets: "Whole collections of objects, scans and documents, with provenance per item." },
  { name: "Data and research", assets: "Datasets and research outputs with an AI policy for every item." },
  { name: "Software and 3D", assets: "Code, 3D models and design files under open-source or custom licenses." },
];

const LAYERS = [
  {
    name: "Metadata",
    text: "The file, title, description, license and AI policy form a metadata document stored on decentralized storage, at an address derived from its content. Any change would produce a different address, so the record cannot be altered unnoticed.",
  },
  {
    name: "Token",
    text: "A token created in the owner's collection, a smart contract on a public blockchain. It points to the metadata and records the owner and the registration date, timestamped by the network.",
  },
  {
    name: "Ownership",
    text: "The token sits in the owner's wallet. Holding it means owning the asset: it can be transferred, sold or licensed, and every change of ownership is recorded publicly.",
  },
];

const ROUTES = ["Data Tokenization", "API and SDK", "WordPress plugin"];
const ROUTE_LINKS: Record<string, string | undefined> = { "Data Tokenization": "/launchpad/data-tokenization", "API and SDK": "/developers" };
const ROUTE_ROWS: { label: string; values: string[] }[] = [
  { label: "Suited to", values: ["Catalogs, archives and datasets", "Products and internal systems", "Publishers on WordPress"] },
  { label: "Input", values: ["A spreadsheet and a folder of files", "API calls from existing software", "Posts and pages as they are published"] },
  { label: "Technical effort", values: ["None, guided in the portal", "Development team", "Plugin installation"] },
  { label: "Terms", values: ["One license and AI policy per batch", "Set per asset", "Set for the site, applied per post"] },
];

const RECORD_FIELDS = [
  { label: "Title and description", value: "The name of the work and a summary of its content." },
  { label: "File", value: "The work itself, stored at an address derived from its content." },
  { label: "Creator", value: "The account that registered it." },
  { label: "Owner", value: "The wallet that holds the asset, updated with every transfer." },
  { label: "Date", value: "The registration date, recorded by the blockchain." },
  { label: "License", value: "Commercial use, adaptations, credit and territory." },
  { label: "AI policy", value: "Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The creator's share of every resale through the marketplace." },
];

const QUESTIONS = [
  {
    question: "Is technical knowledge required?",
    answer: (
      <p>
        No. The Launchpad registers whole catalogs from a spreadsheet and a folder of files, without code. Development teams integrate registration into
        their own systems through the API.
      </p>
    ),
  },
  {
    question: "Does Medialane own the works or the assets?",
    answer: <p>No. Each asset is created directly in the owner&apos;s wallet, inside a collection the owner controls. Medialane never holds assets or payments.</p>,
  },
  {
    question: "Do the records depend on Medialane?",
    answer: (
      <p>
        The assets remain with their owners. The records live on a public blockchain and on decentralized storage, and they follow open standards, so other marketplaces and
        wallets keep showing them.
      </p>
    ),
  },
  {
    question: "Can a license be changed later?",
    answer: (
      <p>
        The terms are fixed when the asset is created, which is what makes the record trustworthy. To offer different terms, the owner creates a new version with its
        own license, and the original stays on record.
      </p>
    ),
  },
  {
    question: "Does registration have a cost?",
    answer: (
      <p>
        The Launchpad and the API are paid with credits, at $0.01 each, and the price of every step is on <TextLink href="/pricing">Pricing</TextLink>. The
        total is always shown before payment.
      </p>
    ),
  },
];

export default function TokenizationPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<AssetMosaic />} />

      <Wide>
        <div className="max-w-3xl space-y-6 text-pretty text-xl leading-relaxed text-foreground/80 sm:text-[1.375rem] [&_strong]:font-semibold [&_strong]:text-foreground">
          <p>
            Tokenizing a work creates a <strong>digital asset</strong> for it: an entry on a public blockchain that records the work&apos;s title, file,
            creator, date and license. It works like a title deed for creative work and data.
          </p>
          <p>
            The record is public and cannot be changed, so anyone can check who created the work and what the owner allows. The asset can be owned and
            transferred, so the work can be sold or licensed like any other property, with its terms attached.
          </p>
        </div>
      </Wide>

      <Wide>
        <section className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <LayerStack />
          <div className="space-y-8">
            <Heading title="From file to digital asset">Three linked records prove who owns a work, when it was registered and under which terms it may be used.</Heading>
            <dl className="space-y-6">
              {LAYERS.map((layer) => (
                <div key={layer.name}>
                  <dt className="font-display text-lg font-semibold text-foreground">{layer.name}</dt>
                  <dd className="mt-1 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{layer.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Asset metadata">Written when the asset is created and unchanged afterwards. Every registration includes these fields.</Heading>
        <dl className="grid gap-px overflow-hidden rounded-[1.75rem] bg-foreground/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {RECORD_FIELDS.map((field) => (
            <div key={field.label} className="bg-background p-6 sm:p-7">
              <dt className="font-display text-lg font-semibold text-foreground">{field.label}</dt>
              <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{field.value}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Assets by sector" />
        <PhotoSplit image="/img/tokenization-art.webp" photo="left" stretch={false}>
          <dl className="grid gap-y-8">
            {SECTORS.map((sector, index) => (
              <div key={sector.name} className="grid grid-cols-[0.375rem_minmax(0,1fr)] gap-5">
                <span aria-hidden className={`rounded-full ${["bg-[hsl(var(--brand-blue))]", "bg-[hsl(var(--brand-purple))]", "bg-[hsl(var(--brand-maeve))]", "bg-[hsl(var(--brand-rose))]", "bg-[hsl(var(--brand-orange))]", "bg-[hsl(var(--brand-blue))]"][index]}`} />
                <div>
                  <dt className="font-display text-xl font-semibold text-foreground">{sector.name}</dt>
                  <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{sector.assets}</dd>
                </div>
              </div>
            ))}
          </dl>
        </PhotoSplit>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Registration options">Every route produces the same kind of asset. They differ in volume and workflow.</Heading>
        <div className="space-y-3 md:hidden">
          {ROUTES.map((route, column) => (
            <section key={route} className="rounded-[1.5rem] bg-foreground/[0.035] p-6">
              <h3 className="font-display text-xl font-semibold text-foreground">
                {ROUTE_LINKS[route] ? <TextLink href={ROUTE_LINKS[route]!}>{route}</TextLink> : route}
              </h3>
              <dl className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed">
                {ROUTE_ROWS.map((row) => (
                  <div key={row.label}>
                    <dt className="font-medium text-foreground">{row.label}</dt>
                    <dd className="text-foreground/70">{row.values[column]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="hidden md:block">
          <table className="w-full border-separate border-spacing-0 text-left text-[0.9375rem] leading-relaxed">
            <thead>
              <tr>
                <td className="w-[11rem]" />
                {ROUTES.map((route) => (
                  <th key={route} scope="col" className="px-5 pb-4 align-bottom font-display text-lg font-semibold text-foreground">
                    {ROUTE_LINKS[route] ? <TextLink href={ROUTE_LINKS[route]!}>{route}</TextLink> : route}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROUTE_ROWS.map((row, index) => (
                <tr key={row.label} className={index % 2 === 0 ? "[&>*]:bg-foreground/[0.035]" : ""}>
                  <th scope="row" className="rounded-l-2xl px-5 py-4 align-top font-medium text-foreground">
                    {row.label}
                  </th>
                  {row.values.map((value, column) => (
                    <td key={column} className={`px-5 py-4 align-top text-foreground/70 ${column === row.values.length - 1 ? "rounded-r-2xl" : ""}`}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wide>

      <Wide>
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <section className="space-y-4">
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Works everywhere</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              Assets follow open standards (ERC-721 for unique works, ERC-1155 for editions) and the metadata format marketplaces already read. Other
              marketplaces, wallets and explorers display them, and they stay readable if Medialane stops operating.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Owned, never held</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              Each asset is created in its owner&apos;s wallet, inside a collection the owner controls. Medialane never holds it. The owner decides when to sell
              it, license it or keep it.
            </p>
          </section>
        </div>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Tokenization at scale"
        description="Turn catalogs and datasets into digital assets on the Launchpad, or tokenize from an existing system through the API."
        actions={[
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
