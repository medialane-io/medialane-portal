import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, Questions, ReadMore, Rows, Stacked, Steps } from "@/components/site/content";
import { DOCS_URL } from "@/lib/site";

const title = "AI agents";
const description = "AI agents can use Medialane services through the API, with their own wallet and their own credits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/agents"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane for AI agents" }),
};

const STEPS = [
  { title: "Sign in", description: "The agent signs in with a Starknet keypair." },
  { title: "Make a call", description: "It asks the API for data or for an action." },
  { title: "Pay", description: "When credits are needed, the API replies with a price and the agent pays in USDC." },
  { title: "Continue", description: "The call goes through. Credits left over are used for later calls." },
];

const TASKS = [
  { title: "Read license terms", description: "Look up a work's license and AI policy before using it." },
  { title: "Follow activity", description: "Read mints, transfers, sales and offers." },
  { title: "Create assets", description: "Upload files and metadata, then mint into a collection the agent owns." },
  { title: "Trade", description: "List works, make offers and buy with the agent's own wallet." },
];

const QUESTIONS = [
  { question: "How does payment work?", answer: "Payments use x402, an open standard for paying over the web. They are made in USDC on Starknet." },
  { question: "Are prices different for agents?", answer: "Agents and people pay the same prices, which are listed on the pricing page." },
  { question: "How does an agent find the services?", answer: "The service registry in the SDK describes each service and its actions as structured data." },
];

export default function AgentsPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} primary={{ label: "Read the agent docs", href: `${DOCS_URL}/dev/agents` }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <Stacked title="How an agent connects">
        <Steps steps={STEPS} />
      </Stacked>
      <Stacked title="What an agent can do">
        <Rows items={TASKS} />
      </Stacked>
      <Questions items={QUESTIONS} />
      <ReadMore
        links={[
          { label: "Payments for AI agents", href: `${DOCS_URL}/learn/agent-payments` },
          { label: "API reference", href: `${DOCS_URL}/dev/api` },
          { label: "AI data licensing", href: "/services/ai-data" },
          { label: "Developers", href: "/developers" },
        ]}
      />
    </ContentPage>
  );
}
