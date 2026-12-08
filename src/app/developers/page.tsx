import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, ReadMore, Rows, Stacked, Steps } from "@/components/site/content";
import { DOCS_URL } from "@/lib/site";

const title = "Developers";
const description = "An API and a typed SDK for creating assets, reading onchain data and trading on the marketplace.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/developers"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Developers" }),
};

const STEPS = [
  { title: "Get a key", description: "Sign in with your email and create an API key from your account." },
  { title: "Add credits", description: "Top up with USDC. Calls made with the key use these credits." },
  { title: "Choose a service", description: "The service registry describes what each service does and which actions it supports." },
  { title: "Make a call", description: "Reads return indexed data. Writes return calldata for your wallet to sign." },
];

const ENDPOINTS = [
  { title: "Metadata", description: "Upload and resolve metadata, including license terms and AI policy." },
  { title: "Collections and tokens", description: "Create collections, mint assets and read who owns them." },
  { title: "Activity", description: "Read mints, transfers, sales, offers and cancellations." },
  { title: "Marketplace orders", description: "Query listings and offers, and prepare trades for a wallet to sign." },
  { title: "Tickets and clubs", description: "Issue tickets and membership cards, and check who holds them." },
  { title: "Sponsorship", description: "Work with sponsorship offers, bids and licenses." },
  { title: "Coins", description: "Deploy fixed-supply coins and follow them after launch." },
];

export default function DevelopersPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/developers.webp" primary={{ label: "Read the docs", href: `${DOCS_URL}/dev` }} secondary={{ label: "Get an API key", href: "/account" }} />
      <Stacked title="Getting started">
        <Steps steps={STEPS} />
      </Stacked>
      <Stacked title="What the API covers">
        <Rows items={ENDPOINTS} />
      </Stacked>
      <ReadMore
        links={[
          { label: "API reference", href: `${DOCS_URL}/dev/api` },
          { label: "SDK", href: `${DOCS_URL}/dev/sdk` },
          { label: "SDK on GitHub", href: "https://github.com/medialane-io/medialane-sdk" },
          { label: "AI agents", href: "/agents" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />
    </ContentPage>
  );
}
