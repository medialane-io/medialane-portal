import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { listServices } from "@medialane/sdk";
import { CodeSample } from "@/components/site/code-sample";
import { ContentPage, Facts, PageIntro, Questions, ReadMore, Rows, Split, Stacked, Steps } from "@/components/site/content";
import { CREATE_LISTING, READ_ASSET } from "@/lib/code-samples";
import { apiStatus } from "@/lib/live-data";
import { questions } from "@/lib/questions";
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
  { title: "Add credits", description: "Calls made with the key use your credits. One credit costs $0.01." },
  { title: "Choose a service", description: "The service registry describes what each service does and which actions it supports." },
  { title: "Make a call", description: "Reads return indexed data. Writes return calldata for your wallet to sign." },
];

const ACTIONS: Record<string, string> = { make_offer: "make offers", airdrop: "send to a list" };

const MEDIALANE_SERVICES = listServices()
  .filter((service) => service.provenance === "MEDIALANE")
  .map((service) => ({
    title: service.displayName,
    description: `Actions: ${service.capabilities.map((action) => ACTIONS[action] ?? action).join(", ")}`,
    note: `${service.standard.replace("ERC", "ERC-")}, ${service.id}`,
  }));

export default async function DevelopersPage() {
  const status = await apiStatus();

  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/developers.webp" primary={{ label: "Get an API key", href: "/account" }} secondary={{ label: "Read the docs", href: `${DOCS_URL}/dev` }} />
      <Stacked title="Getting started">
        <Steps steps={STEPS} />
      </Stacked>
      <Split title="Make your first call" description="This reads NY #5, a photograph on Medialane, with its license and AI policy. The response here is shortened.">
        <CodeSample samples={READ_ASSET} />
      </Split>
      <Split title="List an asset for sale" description="The API prepares an action, and the owner's wallet signs and sends it. Offers, purchases and mints follow the same steps.">
        <CodeSample samples={CREATE_LISTING} />
      </Split>
      <Stacked title="Services in the SDK" description="The service registry describes each service, its token standard and its actions. Your code can read the same list with listServices().">
        <Rows items={MEDIALANE_SERVICES} />
      </Stacked>
      <Split title="API status" description="Checked every few minutes.">
        <Facts rows={[{ label: "api.medialane.io", value: status === "ok" ? "Working" : "Not responding" }]} />
      </Split>
      <Questions items={questions("apiKey", "cost", "agentPrices")} />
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
