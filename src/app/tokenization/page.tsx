import type { Metadata } from "next";
import { ContentPage, PageIntro, Split, Stacked, Table, Text, TextLink } from "@/components/site/content";
import { AssetRecordView } from "@/components/site/lookup-form";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Tokenization";
const description = "Tokenizing a work registers it as an asset with a permanent record of its author, its creation date and its license terms.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const WAYS = [
  [<TextLink key="io" href={CONSUMER_APP_URL}>medialane.io</TextLink>, "Single works, collections, limited editions and remixes"],
  [<TextLink key="dt" href="/launchpad/data-tokenization">Data Tokenization</TextLink>, "A catalog of up to 500 items per batch, each with its own record, into an existing collection or a new one"],
  [<TextLink key="api" href="/developers">API and SDK</TextLink>, "Every kind of asset above, created from your own system"],
  ["WordPress plugin", "Posts and pages of a WordPress site, paid with a portal API key"],
];

export default async function TokenizationPage() {
  const record = await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId);

  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

      <Split title="Works of every type">
        <Text>
          <p>
            Any file can be tokenized: images, audio, video, documents, software, 3D models and datasets. An asset can stand alone or belong to a collection, and
            a work can be released as a limited edition with a set number of copies.
          </p>
          <p>A catalog or a dataset is registered in batches of up to 500 items, each item with a record of its own.</p>
        </Text>
      </Split>

      <Stacked title="The record">
        <Text>
          <p>
            The record holds the work&apos;s name, file, author, date, license and AI policy. It is stored on IPFS at an address derived from its content, so the
            record a buyer reads today is the one written at creation.
          </p>
          {typeof record === "string" ? null : <p>This is the live record of {EXAMPLE_ASSET.name}, a photograph on Medialane.</p>}
        </Text>
        {typeof record === "string" ? null : <AssetRecordView record={record} />}
      </Stacked>

      <Split title="Open standards">
        <Text>
          <p>
            Assets follow the ERC-721 and ERC-1155 token standards and the metadata format marketplaces already read. Other marketplaces, wallets and explorers
            display them, and they remain readable if Medialane stops operating.
          </p>
        </Text>
      </Split>

      <Stacked title="Where assets are created">
        <Table head={["Where", "What can be tokenized"]} rows={WAYS} />
      </Stacked>

      <Split title="Ownership">
        <Text>
          <p>
            Each asset is created directly in its owner&apos;s wallet, inside a collection contract the owner controls. From there the owner can sell it or
            license it, and anyone can check the record on the <TextLink href="/lookup">asset lookup</TextLink>.
          </p>
        </Text>
      </Split>
    </ContentPage>
  );
}
