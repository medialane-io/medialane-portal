import type { Metadata } from "next";
import Image from "next/image";
import { Code, FileText, Layers, MonitorSmartphone } from "lucide-react";
import { Heading, Text, TextLink } from "@/components/site/content";
import { Chips, GlowHeader, IconCard, Page, RecordCard, Stage, Wide } from "@/components/site/visuals";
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

const FILE_TYPES = ["Images", "Audio", "Video", "Documents", "Software", "3D models", "Datasets"];

export default async function TokenizationPage() {
  const record = await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId);

  return (
    <Page>
      <GlowHeader title={title} description={description} hue="blue">
        <Chips items={FILE_TYPES} hue="blue" label="Files that can be tokenized" />
      </GlowHeader>

      <Wide>
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image src="/img/organizations.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="space-y-6">
            <Heading title="Works of every type" />
            <Text>
              <p>
                Any file can be tokenized. An asset can stand alone or belong to a collection, and a work can be released as a limited edition with a set number
                of copies.
              </p>
              <p>A catalog or a dataset is registered in batches of up to 500 items, each item with a record of its own.</p>
            </Text>
          </div>
        </section>
      </Wide>

      <Wide>
        <Stage hue="blue" className="px-6 py-14 sm:px-12 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[1.9rem] font-semibold leading-[1.1] sm:text-[2.4rem]">The record</h2>
            <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-white/75">
              The record holds the work&apos;s name, file, author, date, license and AI policy. It is stored on IPFS at an address derived from its content, so
              the record a buyer reads today is the one written at creation.
              {typeof record === "string" ? null : ` This is the live record of ${EXAMPLE_ASSET.name}, a photograph on Medialane.`}
            </p>
          </div>
          {typeof record === "string" ? null : (
            <div className="mt-12 flex justify-center">
              <RecordCard record={record} />
            </div>
          )}
        </Stage>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Where assets are created" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={MonitorSmartphone} hue="blue" title="medialane.io" href={CONSUMER_APP_URL} description="Single works, collections, limited editions and remixes." />
          <IconCard
            icon={Layers}
            hue="purple"
            title="Data Tokenization"
            href="/launchpad/data-tokenization"
            description="A catalog of up to 500 items per batch, each with its own record, into an existing collection or a new one."
          />
          <IconCard icon={Code} hue="maeve" title="API and SDK" href="/developers" description="Every kind of asset above, created from your own system." />
          <IconCard icon={FileText} hue="orange" title="WordPress plugin" description="Posts and pages of a WordPress site, paid with a portal API key." />
        </div>
      </Wide>

      <Wide>
        <div className="grid gap-12 border-t border-foreground/10 pt-16 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5">
            <Heading title="Open standards" />
            <Text>
              <p>
                Assets follow the ERC-721 and ERC-1155 token standards and the metadata format marketplaces already read. Other marketplaces, wallets and
                explorers display them, and they remain readable if Medialane stops operating.
              </p>
            </Text>
          </div>
          <div className="space-y-5">
            <Heading title="Ownership" />
            <Text>
              <p>
                Each asset is created directly in its owner&apos;s wallet, inside a collection contract the owner controls. From there the owner can sell it or
                license it, and anyone can check the record on the <TextLink href="/lookup">asset lookup</TextLink>.
              </p>
            </Text>
          </div>
        </div>
      </Wide>
    </Page>
  );
}
