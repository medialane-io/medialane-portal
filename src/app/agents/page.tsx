import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { AGENT_CALL, AGENT_PAYMENT, AGENT_PRICES } from "@/lib/code-samples";
import { questions } from "@/lib/questions";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, Questions, ReadMore, Rows, Split, Stacked, Steps } from "@/components/site/content";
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

export default function AgentsPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/ai-data.webp" primary={{ label: "Read the agent docs", href: `${DOCS_URL}/dev/agents` }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <Stacked title="How an agent connects">
        <Steps steps={STEPS} />
      </Stacked>
      <Split title="Read the prices" description="The price list is public. It also says which token to pay with and where to send it.">
        <CodeSample samples={AGENT_PRICES} />
      </Split>
      <Split title="Make a call" description="A call with enough credits returns data. When credits run out, the reply has the price. The amount is in millionths of a USDC, so 10000 is one credit.">
        <CodeSample samples={AGENT_CALL} />
      </Split>
      <Split title="Pay and continue" description="The agent sends USDC from its own wallet, then repeats the call with proof of payment. Paying for more than one call leaves credits for the next ones.">
        <CodeSample samples={AGENT_PAYMENT} />
      </Split>
      <Stacked title="What an agent can do">
        <Rows items={TASKS} />
      </Stacked>
      <Questions items={questions("agentPayment", "agentPrices", "agentServices")} />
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
