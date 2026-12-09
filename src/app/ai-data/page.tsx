import type { Metadata } from "next";
import { ContentPage, PageIntro, Split, Text, TextLink } from "@/components/site/content";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Data for AI training";
const description = "Every asset states what AI systems may do with it, so training data comes with the origin and terms of each item.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

export default function AiDataPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

      <Split title="AI policy">
        <Text>
          <p>
            Each asset carries one of three AI policies: Allowed, Training Only or Not Allowed. The policy is set per work or for a whole collection, and it is
            fixed once the asset exists.
          </p>
        </Text>
      </Split>

      <Split title="Origin and terms of every item">
        <Text>
          <p>
            Anyone assembling training data can read, for every item, who created it, when, under which license and with which AI policy. The record is public
            and can be checked on the <TextLink href="/lookup">asset lookup</TextLink> or through the API.
          </p>
        </Text>
      </Split>

      <Split title="Catalogs and datasets">
        <Text>
          <p>
            <TextLink href="/launchpad/data-tokenization">Data Tokenization</TextLink> registers a catalog or dataset in batches of up to 500 items, with one
            license and one AI policy for the batch. Each item becomes an asset in the owner&apos;s collection.
          </p>
        </Text>
      </Split>

      <Split title="AI agents">
        <Text>
          <p>
            Agents query assets, licenses and AI policies through the API and can search for works by their terms. An agent holds its own wallet and pays for
            each call with credits bought in USDC through the x402 standard, at the same price as anyone else.
          </p>
          <p>
            With the same API an agent can create assets and trade on the marketplace. The calls and payments are on <TextLink href="/agents">AI agents</TextLink>.
          </p>
        </Text>
      </Split>
    </ContentPage>
  );
}
