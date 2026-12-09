import type { Metadata } from "next";
import { Heading, Split, Text, TextLink } from "@/components/site/content";
import { Chips, DarkBand, Flow, Page, PhotoHero, Stage, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Data for AI training";
const description = "Every asset states what AI systems may do with it, so training data comes with the origin and terms of each item.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const POLICIES = [
  { name: "Allowed", hue: "--brand-blue" },
  { name: "Training Only", hue: "--brand-purple" },
  { name: "Not Allowed", hue: "--brand-rose" },
];

export default function AiDataPage() {
  return (
    <Page>
      <PhotoHero image="/img/ai-data.webp" title={title} description={description} />

      <Wide>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="space-y-6">
            <Heading title="AI policy" />
            <Text>
              <p>
                Each asset carries one of three AI policies. The policy is set per work or for a whole collection, and it is fixed once the asset exists.
              </p>
            </Text>
          </div>
          <Stage hue="purple" className="px-6 py-12 sm:px-10">
            <ul aria-label="AI policies" className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              {POLICIES.map((policy) => (
                <li
                  key={policy.name}
                  style={{ background: `hsl(var(${policy.hue}))` }}
                  className="rounded-full px-6 py-3 text-center font-display text-lg font-semibold text-white shadow-[0_14px_40px_-14px_rgba(0,0,0,0.7)]"
                >
                  {policy.name}
                </li>
              ))}
            </ul>
          </Stage>
        </div>
      </Wide>

      <Wide>
        <Split title="Origin and terms of every item">
          <div className="space-y-6">
            <Text>
              <p>
                Anyone assembling training data can read, for every item, who created it, when, under which license and with which AI policy. The record is
                public and can be checked on the <TextLink href="/lookup">asset lookup</TextLink> or through the API.
              </p>
            </Text>
            <Chips items={["Creator", "Creation date", "License", "AI policy"]} hue="purple" label="Read for every item" />
          </div>
        </Split>
      </Wide>

      <Wide>
        <div className="panel grid gap-6 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20 lg:p-14">
          <Heading title="Catalogs and datasets" />
          <Text>
            <p>
              <TextLink href="/launchpad/data-tokenization">Data Tokenization</TextLink> registers a catalog or dataset in batches of up to 500 items, with one
              license and one AI policy for the batch. Each item becomes an asset in the owner&apos;s collection.
            </p>
          </Text>
        </div>
      </Wide>

      <DarkBand
        title="AI agents"
        hue="purple"
        description={
          <>
            <p>
              Agents query assets, licenses and AI policies through the API and can search for works by their terms. An agent holds its own wallet and pays for
              each call with credits bought in USDC through the x402 standard, at the same price as anyone else.
            </p>
            <p>
              With the same API an agent can create assets and trade on the marketplace. The calls and payments are on <TextLink href="/agents">AI agents</TextLink>.
            </p>
          </>
        }
        aside={
          <Flow
            label="An agent reading terms"
            nodes={[
              { title: "AI agent", icon: "agent" },
              { title: "Medialane API", icon: "medialane", link: "Query" },
              { title: "License and AI policy", icon: "file", link: "Reply" },
            ]}
          />
        }
      />
    </Page>
  );
}
