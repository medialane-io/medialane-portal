import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { ContentPage, PageIntro, Rows, Split, Stacked, Steps, Text, TextLink } from "@/components/site/content";
import { AGENT_CALL, AGENT_PAYMENT, AGENT_PRICES } from "@/lib/code-samples";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DOCS_URL } from "@/lib/site";

const title = "AI agents";
const description = "AI agents use Medialane services through the API with their own wallet and their own credits, at the same prices as anyone else.";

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
  { title: "Continue", description: "The call goes through, and credits left over pay for later calls." },
];

const TASKS = [
  { title: "Read license terms", description: "Look up a work's license and AI policy before using it, and search for works by their terms." },
  { title: "Follow activity", description: "Read mints, transfers, sales and offers." },
  { title: "Create assets", description: "Upload files and metadata, then mint into a collection the agent owns." },
  { title: "Trade", description: "List works, make offers and buy with the agent's own wallet." },
];

export default function AgentsPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />
      <Stacked title="Connection and payment">
        <Steps steps={STEPS} />
      </Stacked>
      <Split title="Price list">
        <div className="space-y-8">
          <Text>
            <p>The price list is public. It names the token to pay with and the address to send it to.</p>
          </Text>
          <CodeSample samples={AGENT_PRICES} />
        </div>
      </Split>
      <Split title="A call without credits">
        <div className="space-y-8">
          <Text>
            <p>
              A call with enough credits returns data. When credits run out, the reply carries the price, in millionths of a USDC, so 10000 is one credit.
            </p>
          </Text>
          <CodeSample samples={AGENT_CALL} />
        </div>
      </Split>
      <Split title="Payment with x402">
        <div className="space-y-8">
          <Text>
            <p>
              The agent sends USDC from its own wallet, then repeats the call with proof of payment. Paying for more than one call leaves credits for the next
              ones. The full exchange is in the <TextLink href={`${DOCS_URL}/learn/agent-payments`}>agent payments guide</TextLink>.
            </p>
          </Text>
          <CodeSample samples={AGENT_PAYMENT} />
        </div>
      </Split>
      <Stacked title="Agent actions">
        <Rows items={TASKS} />
      </Stacked>
    </ContentPage>
  );
}
