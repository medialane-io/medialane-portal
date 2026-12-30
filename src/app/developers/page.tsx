import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Split, Text, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, PhotoSplit, Wide } from "@/components/site/visuals";
import { CREATE_LISTING, LIST_COLLECTIONS, READ_ASSET } from "@/lib/code-samples";
import { apiStatus } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL, DAPP_URL, DOCS_URL, WORDPRESS_PLUGIN_URL } from "@/lib/site";

const title = "Developers";
const description =
  "Registration and licensing of creative work inside other products, with a public API and an open-source TypeScript SDK.";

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
  { title: "Content management", uses: "Uploads, Actions, Assets", description: "Registration of articles and media with their license, from a CMS or a digital asset manager." },
  { title: "Marketplaces and storefronts", uses: "Orders, Actions, Activity", description: "Marketplace features inside an existing store." },
  { title: "Licensing portals", uses: "Assets, Remix and licensing", description: "A catalog with the terms of each work, and license requests from buyers." },
  { title: "Ticketing and credentials", uses: "Collections, Actions, Assets", description: "Tickets and certificates for lists of recipients, with ownership checks in an app." },
  { title: "AI data pipelines", uses: "Assets, Collections", description: "The license and AI policy of each item, available before training." },
  { title: "Agent tools", uses: "Assets, Actions, Remix and licensing", description: "License information and actions for AI agents, paid per call." },
];

const BUILT_ON = [
  { title: "medialane.io", href: CONSUMER_APP_URL, description: "The Medialane app for creators and buyers." },
  { title: "Medialane Dapp", href: DAPP_URL, description: "The permissionless app, for people who use their own wallet." },
  {
    title: "WordPress plugin",
    href: WORDPRESS_PLUGIN_URL,
    description: "Registers posts and pages from the editor. Each becomes a digital asset of its author, with its license and AI policy on record.",
  },
  {
    title: "Cellular Automata Genesis",
    href: "https://github.com/medialane-io/cellular-automata-genesis",
    description: "A generative art collection created by a program that pays for its calls with credits.",
  },
];


const AREAS = [
  { title: "Assets", description: "Each asset with its details, license, AI policy and owner, and whether a wallet holds it." },
  { title: "Collections", description: "Collections with their supply, owner and the service that created them." },
  { title: "Orders", description: "Listings and offers, open and filled, with their prices and currencies." },
  { title: "Activity", description: "New assets, transfers, sales and offers, by asset, collection or account." },
  { title: "Search", description: "Assets, collections and creators found by name." },
  { title: "Creator profiles", description: "The profile of a creator and the works they created." },
  { title: "Actions", description: "Listings, offers, purchases, cancellations, new assets and new collections, prepared for the owner's wallet to sign." },
  { title: "Uploads", description: "Files and details stored on IPFS, a decentralized storage network." },
  { title: "Remix and licensing", description: "Derivatives with their lineage, and license requests between owners and requesters." },
  { title: "Releases, coins and sponsorship", description: "Timed releases, creator coins and sponsorship deals, with their activity." },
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
        <Heading title="Integrations">Examples of products and the parts of the API they use.</Heading>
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
              <p>The API prepares each action and the owner signs it. Offers, purchases and new assets follow the same steps as this listing.</p>
            </Text>
            <CodeSample samples={CREATE_LISTING} />
          </div>
        </Split>
      </Wide>

      <Wide>
        <Split title="Service registry">
          <div className="space-y-8">
            <Text>
              <p>
                The open-source SDK lists each Medialane service with its token standard and the actions it supports. The services are described on{" "}
                <TextLink href="/services">Services</TextLink>.
              </p>
            </Text>
            <CodeSample samples={REGISTRY} />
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
                One credit is $0.01, and the <code>X-Credits-Remaining</code> header shows the balance.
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
                The product keeps its own screens, and the API handles the assets. Customers approve actions with their own Medialane account.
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
          <ul className="grid gap-y-10">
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
        description="An API key is created from the account page. Calls are paid with credits."
        actions={[
          { label: "Create an API key", href: "/account" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
