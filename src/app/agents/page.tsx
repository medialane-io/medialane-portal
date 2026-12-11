import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Split, Text, TextLink } from "@/components/site/content";
import { Page, Wide } from "@/components/site/visuals";
import { AgentExchange } from "./visuals";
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

const ACTIONS = [
  { verb: "Read", hue: "purple", description: "Look up a work's license and AI policy before using it, and search for works by their terms." },
  { verb: "Follow", hue: "blue", description: "Read mints, transfers, sales and offers, by asset, collection or wallet." },
  { verb: "Create", hue: "maeve", description: "Upload files and metadata, then mint into a collection the agent owns." },
  { verb: "Trade", hue: "orange", description: "List works, make offers and buy with the agent's own wallet." },
];

export default function AgentsPage() {
  return (
    <Page>
      <header className="scene-hero on-dark">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-36 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:pb-28 lg:pt-48">
          <div className="max-w-xl">
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-6 text-pretty text-lg leading-normal text-white/75 sm:text-xl">{description}</p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <AgentExchange />
          </div>
        </div>
      </header>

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
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {ACTIONS.map((action) => (
            <div key={action.verb}>
              <dt className="font-display text-[2.75rem] font-semibold leading-none tracking-[-0.02em]" style={{ color: `hsl(var(--brand-${action.hue}))` }}>
                {action.verb}
              </dt>
              <dd className="mt-3 max-w-md text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{action.description}</dd>
            </div>
          ))}
        </dl>
      </Wide>
    </Page>
  );
}
