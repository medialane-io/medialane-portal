import type { Metadata } from "next";
import { Activity, FilePlus2, Repeat, ScrollText } from "lucide-react";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Split, Text, TextLink } from "@/components/site/content";
import { Band, IconCard, Page, Steps, Wide } from "@/components/site/visuals";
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

export default function AgentsPage() {
  return (
    <Page>
      <Band heading="h1" hue="maeve" title={title} description={<p>{description}</p>}>
        <Steps
          steps={[
            { title: "Sign in", description: "The agent signs in with its own keypair. No account form and no human approval." },
            { title: "Make a call", description: "It asks the API for data, such as a work's license, or for an action, such as a purchase." },
            { title: "Pay", description: "When credits are needed, the API replies with a price and the agent pays in USDC." },
            { title: "Continue", description: "The call goes through, and leftover credits pay for later calls." },
          ]}
        />
      </Band>

      <Wide>
        <Split title="Price list">
          <div className="space-y-8">
            <Text>
              <p>The price list is public. It names the token to pay with and the address to send it to.</p>
            </Text>
            <CodeSample samples={AGENT_PRICES} />
          </div>
        </Split>
      </Wide>
      <Wide>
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
      </Wide>
      <Wide>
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
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Agent actions" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={ScrollText} hue="purple" title="Read license terms" description="Look up a work's license and AI policy before using it, and search for works by their terms." />
          <IconCard icon={Activity} hue="blue" title="Follow activity" description="Read mints, transfers, sales and offers." />
          <IconCard icon={FilePlus2} hue="maeve" title="Create assets" description="Upload files and metadata, then mint into a collection the agent owns." />
          <IconCard icon={Repeat} hue="orange" title="Trade" description="List works, make offers and buy with the agent's own wallet." />
        </div>
      </Wide>
    </Page>
  );
}
