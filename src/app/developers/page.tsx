import type { Metadata } from "next";
import { Architecture } from "@/components/site/architecture";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Split, Text, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, PhotoSplit, Wide } from "@/components/site/visuals";
import { CREATE_LISTING, LIST_COLLECTIONS, READ_ASSET } from "@/lib/code-samples";
import { apiStatus } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DAPP_URL, DOCS_URL } from "@/lib/site";

const title = "Developers";
const description =
  "Add registration, licensing and sales of creative work to any product with one public API and the open-source TypeScript SDK. No smart contracts to write, deploy or run.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/developers"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane for developers" }),
};

const REGISTRY = [
  {
    label: "TypeScript",
    code: `import { listServices } from "@medialane/sdk";

const services = listServices();`,
  },
  {
    label: "Entry",
    code: `{
  "id": "certificate-emission",
  "displayName": "Certificate Emission",
  "standard": "ERC721",
  "provenance": "MEDIALANE",
  "capabilities": ["mint", "airdrop"]
}`,
  },
];

const BUILDS = [
  { title: "Content management", uses: "Uploads, Actions, Assets", description: "Register articles, media and documents with their license as they are published, from a CMS or a digital asset manager." },
  { title: "Marketplaces and storefronts", uses: "Orders, Actions, Activity", description: "List, sell and resell works and editions inside an existing store, with settlement and royalties handled by the marketplace." },
  { title: "Licensing portals", uses: "Assets, Remix and licensing", description: "Show the terms of every work in a catalog and accept license requests and sponsorships from buyers." },
  { title: "Ticketing and credentials", uses: "Collections, Actions, Assets", description: "Issue tickets and certificates to lists of recipients, and check ownership at the door or in an app." },
  { title: "AI data pipelines", uses: "Search, Assets", description: "Filter training data by license and AI policy, and keep the provenance of every item." },
  { title: "Agent tools", uses: "Assets, Actions, Remix and licensing", description: "Give AI agents the ability to read terms, pay per call and buy licenses on their own." },
];

const BUILT_ON = [
  { title: "medialane.io", href: "", description: "The Medialane app for creating and trading assets." },
  { title: "Medialane Dapp", href: DAPP_URL, description: "The permissionless Web3 app, for people who connect a wallet they already use." },
  {
    title: "Tokenize & Protect for WordPress",
    href: "",
    description: "Registers every published post as a digital asset owned by its author, with its title, date, categories, license and AI policy on record.",
  },
  {
    title: "Cellular Automata Genesis",
    href: "https://github.com/medialane-io/cellular-automata-genesis",
    description: "A generative collection created and minted by a program that pays for its calls with credits.",
  },
];


const AREAS = [
  { title: "Assets", description: "Each asset with its metadata, license, AI policy and owner, and whether a wallet holds it." },
  { title: "Collections", description: "Collections with their supply, owner and the service that created them." },
  { title: "Orders", description: "Listings and offers, open and filled, with their prices and currencies." },
  { title: "Activity", description: "Mints, transfers, sales and offers, by asset, collection or wallet." },
  { title: "Search", description: "Assets, collections and creators found by name or by terms." },
  { title: "Creator profiles", description: "The profile of a creator and the works they created." },
  { title: "Actions", description: "Listings, offers, purchases, cancellations, mints and new collections, prepared for the owner's wallet to sign." },
  { title: "Uploads", description: "Files and metadata stored on IPFS before an asset is created." },
  { title: "Remix and licensing", description: "Derivatives with their lineage, and license requests between owners and requesters." },
  { title: "Drops, coins and sponsorship", description: "The revenue services, with their sales, claims and offers." },
];

export default async function DevelopersPage() {
  const status = await apiStatus();

  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        aside={
          <div className="w-full max-w-[36rem]">
            <CodeSample samples={LIST_COLLECTIONS} />
          </div>
        }
      />

      <Wide className="space-y-10">
        <Heading title="Integrations">The same API powers Medialane&apos;s own apps, so anything they do is available to any product.</Heading>
        <ul className="space-y-3 md:hidden">
          {BUILDS.map((build) => (
            <li key={build.title} className="rounded-[1.5rem] bg-foreground/[0.035] p-5">
              <p className="font-display text-lg font-semibold text-foreground">{build.title}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-foreground/70">{build.description}</p>
              <p className="mt-3 text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">{build.uses}</p>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-foreground/55">
                <th scope="col" className="pb-4 pr-8 font-medium">Product</th>
                <th scope="col" className="pb-4 pr-8 font-medium">Integration</th>
                <th scope="col" className="pb-4 font-medium">API areas</th>
              </tr>
            </thead>
            <tbody>
              {BUILDS.map((build, index) => (
                <tr key={build.title} className={index % 2 === 0 ? "bg-foreground/[0.035]" : undefined}>
                  <th scope="row" className="rounded-l-2xl py-5 pl-5 pr-8 align-top font-display text-lg font-semibold text-foreground">
                    {build.title}
                  </th>
                  <td className="py-5 pr-8 align-top text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{build.description}</td>
                  <td className="rounded-r-2xl py-5 pr-5 align-top text-[0.9375rem] font-medium text-[hsl(var(--brand-blue))]">{build.uses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Architecture">
          Products and agents call the API. The owner&apos;s wallet signs each action, smart contracts and decentralized storage keep the record, and the API
          reads every change back from the chain.
        </Heading>
        <Architecture />
      </Wide>

      <Wide>
        <Split title="Service registry">
          <div className="space-y-8">
            <Text>
              <p>
                The SDK&apos;s service registry lists every Medialane service with its token standard and the actions it supports, in a form code and agents can
                read. The full list is on <TextLink href="/services">Services</TextLink>.
              </p>
            </Text>
            <CodeSample samples={REGISTRY} />
          </div>
        </Split>
      </Wide>

      <Wide>
        <Split title="Reading an asset">
          <div className="space-y-8">
            <Text>
              <p>A single call returns an asset with its owner, license and AI policy. The response is shortened.</p>
            </Text>
            <CodeSample samples={READ_ASSET} />
          </div>
        </Split>
      </Wide>

      <Wide>
        <Split title="Actions signed by the owner">
          <div className="space-y-8">
            <Text>
              <p>The API prepares each action and the owner&apos;s wallet signs it. Offers, purchases and mints follow the same steps as this listing.</p>
            </Text>
            <CodeSample samples={CREATE_LISTING} />
          </div>
        </Split>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="API areas" />
        <dl className="surface grid gap-x-12 gap-y-7 p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
          {AREAS.map((area) => (
            <div key={area.title} className="space-y-1">
              <dt className="font-display text-lg font-semibold text-foreground">{area.title}</dt>
              <dd className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{area.description}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Wide>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5">
            <Heading title="API key and credits" />
            <Text>
              <p>
                An API key is created in the portal <TextLink href="/account">account</TextLink> and sent in the <code>x-api-key</code> header. Each call costs credits.
                One credit is $0.01, bought with USDC, and the <code>X-Credits-Remaining</code> header shows the balance.
              </p>
              <p>
                Prices per call are on{" "}
                <TextLink href="/pricing">Pricing</TextLink>.
              </p>
            </Text>
          </div>
          <div className="space-y-5">
            <Heading title="Integration model" />
            <Text>
              <p>
                The product keeps its own screens and accounts, and the API handles the assets. Customers create and trade with their own wallet, and the product
                reads ownership, sales and offers to show portfolios and galleries.
              </p>
              <p>
                Agencies and platforms that offer these services to their own clients can reach the team through <TextLink href="/contact">Contact</TextLink>.
              </p>
            </Text>
          </div>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Built on the API" />
        <PhotoSplit image="/img/developer-medialane.webp" photo="left">
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {BUILT_ON.map((app, index) => (
              <li key={app.title} className="space-y-3">
                <span aria-hidden style={{ background: `hsl(var(--brand-${["blue", "purple", "orange", "maeve"][index]}))` }} className="block h-2 w-12 rounded-full" />
                <p className="pt-2 font-display text-xl font-semibold leading-snug text-foreground">
                  {app.href ? (
                    <TextLink href={app.href} className="underline decoration-foreground/25 underline-offset-4">
                      {app.title}
                    </TextLink>
                  ) : (
                    app.title
                  )}
                </p>
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{app.description}</p>
              </li>
            ))}
          </ul>
        </PhotoSplit>
      </Wide>

      <Wide>
        <div className="surface flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="flex items-center gap-3 font-display text-lg font-semibold text-foreground">
            <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${status === "ok" ? "bg-emerald-500" : "bg-destructive"}`} />
            api.medialane.io: {status === "ok" ? "Working" : "Not responding"}
          </p>
          <p className="text-[0.9375rem] text-foreground/70 [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4">
            <TextLink href={`${DOCS_URL}/dev/api`}>API reference</TextLink>, <TextLink href={`${DOCS_URL}/dev/sdk`}>SDK</TextLink>,{" "}
            <TextLink href="https://github.com/medialane-io/medialane-sdk">SDK on GitHub</TextLink>
          </p>
        </div>
      </Wide>

      <NextStep
        title="Start building"
        description="Create an API key in minutes and make the first call. Credits are bought with USDC and charged per call."
        actions={[
          { label: "Create an API key", href: "/account" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
