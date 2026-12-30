import type { Metadata } from "next";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { AssetMosaic } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { WORDPRESS_PLUGIN_URL } from "@/lib/site";

const title = "Tokenization";
const description =
  "Registration of creative work as digital assets, with a public record of their origin and license.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const SECTORS = [
  { name: "Photography and stock", assets: "Portfolios and single images, with a license for reuse." },
  { name: "Publishing and media", assets: "Articles and illustrations, registered from the publishing workflow." },
  { name: "Music and audio", assets: "Tracks and podcasts, released as single works or editions." },
  { name: "Archives and museums", assets: "Collections of objects and documents, with provenance for each item." },
  { name: "Research", assets: "Papers and results, with an AI policy for each item." },
  { name: "Software and 3D", assets: "Code and design files, under open-source or custom licenses." },
];

const ROUTES = ["Data Tokenization", "API and SDK", "WordPress plugin"];
const ROUTE_LINKS: Record<string, string | undefined> = { "Data Tokenization": "/launchpad/data-tokenization", "API and SDK": "/developers", "WordPress plugin": WORDPRESS_PLUGIN_URL };
const ROUTE_ROWS: { label: string; values: string[] }[] = [
  { label: "Suited to", values: ["Catalogs and archives", "Products and internal systems", "Publishers on WordPress"] },
  { label: "Input", values: ["A spreadsheet and a folder of files", "API calls from existing software", "Posts and pages, chosen in the editor"] },
  { label: "Technical effort", values: ["Guided in the portal", "Development team", "Plugin installation"] },
  { label: "Terms", values: ["One license and AI policy per batch", "Set per asset", "Set for the site, applied per post"] },
];

const RECORD_FIELDS = [
  { label: "Title and description", value: "The name of the work and a summary of its content." },
  { label: "File", value: "The work itself, stored with the record." },
  { label: "Creator", value: "The account that registered it." },
  { label: "Owner", value: "The account that holds the asset, updated when it is transferred." },
  { label: "Date", value: "The registration date." },
  { label: "License", value: "Commercial use, adaptations, credit and territory." },
  { label: "AI policy", value: "Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The creator's share of resales on the Medialane marketplace, when one is set." },
];

const QUESTIONS = [
  {
    question: "What technical knowledge is needed?",
    answer: (
      <p>
        The Launchpad works with a spreadsheet and a folder of files. Integration through the API is done by a development team.
      </p>
    ),
  },
  {
    question: "Who owns the works and the assets?",
    answer: <p>The owner keeps the rights to the work. The asset is created in the owner&apos;s account, inside a collection the owner controls.</p>,
  },
  {
    question: "How are license terms updated?",
    answer: (
      <p>
        The terms are set when the asset is created. The owner can offer different terms by registering a new version with its own license. The original stays on record.
      </p>
    ),
  },
  {
    question: "What does registration cost?",
    answer: (
      <p>
        The Launchpad and the API are paid with credits, at $0.01 each. The price of each step is on <TextLink href="/pricing">Pricing</TextLink>, and the total is shown before payment.
      </p>
    ),
  },
];

export default function TokenizationPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<AssetMosaic />} actions={[{ label: "Register a catalog", href: "/launchpad/data-tokenization" }, { label: "Contact the team", href: "/contact" }]} />

      <Wide>
        <div className="max-w-3xl space-y-6 text-pretty text-xl leading-relaxed text-foreground/80 sm:text-[1.375rem] [&_strong]:font-semibold [&_strong]:text-foreground">
          <p>
            Tokenizing a work creates a <strong>digital asset</strong> for it: a public entry that records the work&apos;s title, file,
            creator, date and license. A catalog can be registered in one operation.
          </p>
          <p>
            The record is public and permanent. It shows the creator of the work and the uses the owner allows. The owner can transfer the asset, and its license stays attached.
          </p>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="What the record contains">These fields are written at registration. The owner field is updated when the asset is transferred.</Heading>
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
        <Heading title="Registration options">Ways to register, by volume and workflow.</Heading>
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
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Open standards</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              Assets follow ERC-721 for unique works and ERC-1155 for editions, the formats that marketplaces, wallets and explorers already read.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Ownership</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              The asset is created in the owner&apos;s wallet, inside a collection the owner controls.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Decentralized storage</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              The file and its details are kept on decentralized storage, at an address derived from their content.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-[1.7rem] font-semibold leading-tight text-foreground sm:text-[2rem]">Public blockchain</h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">
              Ownership and the registration date are recorded on a public blockchain, timestamped by the network.
            </p>
          </section>
        </div>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Catalog registration"
        description="Catalogs can be registered on the Launchpad, or from an existing system through the API."
        actions={[
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
