import type { Metadata } from "next";
import Image from "next/image";
import { CONTROL, ContentPage, Facts, Heading, MoreLink, PageIntro, ReadMore, Stacked } from "@/components/site/content";
import { parseAssetLink } from "@/lib/asset-link";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord, type AssetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Look up an asset";
const description = "Paste the link of an asset on medialane.io to see its creator, license and AI policy.";
const exampleHref = `/lookup?asset=${encodeURIComponent(EXAMPLE_ASSET.href)}`;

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

function Result({ record }: { record: AssetRecord }) {
  return (
    <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-foreground/[0.06]">
        {record.image ? <Image src={record.image} alt={record.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" /> : null}
      </div>
      <div className="min-w-0 space-y-7 break-words">
        <Heading title={record.name}>{record.description}</Heading>
        <Facts rows={record.terms} />
        <MoreLink label="View this asset" href={record.href} />
      </div>
    </section>
  );
}

export default async function LookupPage(props: Props) {
  const link = await linkFrom(props);
  const result = link ? await lookUp(link) : null;

  return (
    <ContentPage>
      <div className="space-y-10">
        <PageIntro title={title} description={description} />
        <form action="/lookup" className="max-w-3xl space-y-4">
          <label htmlFor="asset" className="text-[0.9375rem] font-medium text-foreground">
            Asset link
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="asset" name="asset" type="text" inputMode="url" required defaultValue={link} placeholder="https://medialane.io/asset/starknet/..." className={CONTROL} />
            <button type="submit" className="h-12 shrink-0 rounded-full bg-foreground px-6 text-[0.9375rem] font-medium text-background transition-opacity hover:opacity-85">
              Look up
            </button>
          </div>
          {typeof result === "string" ? (
            <p role="alert" className="text-destructive">
              {result}
            </p>
          ) : null}
          {result === null ? <MoreLink label="Try it with NY #5, a photograph" href={exampleHref} /> : null}
        </form>
      </div>
      {result !== null && typeof result !== "string" ? <Result record={result} /> : null}
      <Stacked title="Reading the record" description="The creator chooses the terms when the asset is created. Assets created on another platform show the terms that platform recorded, if any." />
      <ReadMore
        links={[
          { label: "What an asset records", href: "/platform" },
          { label: "Examples", href: "/examples" },
          { label: "Read records through the API", href: "/developers" },
        ]}
      />
    </ContentPage>
  );
}
