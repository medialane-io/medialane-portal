import type { Metadata } from "next";
import { Stacked, Text, TextLink } from "@/components/site/content";
import { Page, SimpleHeader, Wide } from "@/components/site/visuals";
import { AssetRecordView, LookupForm } from "@/components/site/lookup-form";
import { parseAssetLink } from "@/lib/asset-link";
import { assetRecord, type AssetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Look up an asset";
const description = "Paste the link of an asset on medialane.io to read its record: the creator, the license and the AI policy.";

interface Props {
  searchParams: Promise<{ asset?: string | string[] }>;
}

const linkFrom = async ({ searchParams }: Props): Promise<string> => {
  const { asset } = await searchParams;
  return (Array.isArray(asset) ? asset[0] : asset)?.trim() ?? "";
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return {
    title,
    description,
    alternates: canonical("/lookup"),
    ...((await linkFrom(props)) ? { robots: { index: false } } : {}),
    ...buildSocialMetadata({ title, description, imageAlt: title }),
  };
}

async function lookUp(link: string): Promise<AssetRecord | string> {
  const asset = parseAssetLink(link);
  if (!asset) return "Paste the link of an asset page on medialane.io.";
  const record = await assetRecord(asset.contract, asset.tokenId);
  if (record === "missing") return "No asset was found at this link.";
  if (record === "unavailable") return "The record could not be loaded. Try again in a moment.";
  return record;
}

export default async function LookupPage(props: Props) {
  const link = await linkFrom(props);
  const result = link ? await lookUp(link) : null;

  return (
    <Page>
      <SimpleHeader title={title} description={description} />
      <Wide narrow>
        <div className="surface p-6 sm:p-10">
          <LookupForm link={link} problem={typeof result === "string" ? result : null} />
        </div>
      </Wide>
      {result !== null && typeof result !== "string" ? (
        <Wide>
          <AssetRecordView record={result} />
        </Wide>
      ) : null}
      <Wide>
      <Stacked title="Reading the record">
        <Text>
          <p>
            The creator sets the terms when the asset is created, and they stay as recorded. Assets created on another platform show the terms that platform
            recorded, when it recorded any.
          </p>
          <p>
            Applications read the same record through the <TextLink href="/developers">API</TextLink>.
          </p>
        </Text>
      </Stacked>
      </Wide>
    </Page>
  );
}
