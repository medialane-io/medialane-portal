import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { ContentPage, Facts, PageIntro, Rows, Split, Stacked, Text, TextLink } from "@/components/site/content";
import { CREATE_LISTING, READ_ASSET } from "@/lib/code-samples";
import { apiStatus } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "Developers";
const description = "Every Medialane service is available through the public API at api.medialane.io and the open-source TypeScript SDK, @medialane/sdk.";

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

const BUILT = [
  { title: "medialane.io", description: "The Medialane app for creating and trading assets.", href: CONSUMER_APP_URL },
  { title: "starknet.medialane.io", description: "The same services for people who use their own Starknet wallet.", href: "https://starknet.medialane.io" },
  { title: "WordPress plugin", description: "Tokenizes the posts and pages of a WordPress site with a license and an AI policy, paid with a portal API key." },
  {
    title: "Cellular Automata Genesis",
    description: "A generative collection created and minted by a program that pays for its calls with credits.",
    href: "https://github.com/medialane-io/cellular-automata-genesis",
  },
];

export default async function DevelopersPage() {
  const status = await apiStatus();

  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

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

      <Split title="Reading an asset">
        <div className="space-y-8">
          <Text>
            <p>This call reads NY #5, a photograph on Medialane, with its license and AI policy. The response here is shortened.</p>
          </Text>
          <CodeSample samples={READ_ASSET} />
        </div>
      </Split>

      <Split title="Actions signed by the owner">
        <div className="space-y-8">
          <Text>
            <p>The API prepares each action and the owner&apos;s wallet signs it. Offers, purchases and mints follow the same steps as this listing.</p>
          </Text>
          <CodeSample samples={CREATE_LISTING} />
        </div>
      </Split>

      <Stacked title="API areas">
        <Rows items={AREAS} />
      </Stacked>

      <Split title="API key and credits">
        <Text>
          <p>
            An API key is created in your <TextLink href="/account">account</TextLink> and sent in the <code>x-api-key</code> header. Each call costs credits.
            One credit is $0.01, bought with USDC, and the <code>X-Credits-Remaining</code> header shows the balance.
          </p>
          <p>
            Wallets holding MDLN receive extra credits with each purchase: 1.2× from 500 MDLN, 1.5× from 2,000 and 2× from 5,000. Prices per call are on{" "}
            <TextLink href="/pricing">Pricing</TextLink>.
          </p>
        </Text>
      </Split>

      <Split title="Medialane in your product">
        <Text>
          <p>
            Your product keeps its own screens and accounts, and the API handles the assets. Customers create and trade with their own wallet, and your product
            reads ownership, sales and offers to show portfolios and galleries.
          </p>
          <p>
            Agencies and platforms that offer these services to their own clients can write to us through <TextLink href="/contact">Contact</TextLink>.
          </p>
        </Text>
      </Split>

      <Stacked title="Built on the API">
        <Rows items={BUILT} />
      </Stacked>

      <Split title="API status">
        <div className="space-y-8">
          <Facts rows={[{ label: "api.medialane.io", value: status === "ok" ? "Working" : "Not responding" }]} />
          <Text>
            <p>
              <TextLink href={`${DOCS_URL}/dev/api`}>API reference</TextLink>, <TextLink href={`${DOCS_URL}/dev/sdk`}>SDK</TextLink>,{" "}
              <TextLink href="https://github.com/medialane-io/medialane-sdk">SDK on GitHub</TextLink>
            </p>
          </Text>
        </div>
      </Split>
    </ContentPage>
  );
}
