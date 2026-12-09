import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Heading } from "@/components/site/content";
import { LookupForm } from "@/components/site/lookup-form";
import { DarkBand, DotList, Page, RecordCard, Wide, type Hue } from "@/components/site/visuals";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "IP protection";
const description = "A Medialane record is timestamped evidence of who created a work and when, and anyone can check it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ip-protection"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const BERNE: { title: string; description: string; hue: Hue }[] = [
  { title: "Automatic protection", description: "Copyright applies from the moment a work is created, with no registration required.", hue: "rose" },
  { title: "Equal treatment", description: "Each member country protects works from the other members as it protects its own.", hue: "maeve" },
  { title: "Independent protection", description: "Protection in one country is independent of protection in the others.", hue: "purple" },
];

const RECORD = [
  {
    title: "A record outside Medialane's servers",
    description: "The record is stored on Starknet and on IPFS. It stays valid and readable if Medialane stops operating.",
    hue: "blue" as const,
  },
  {
    title: "Terms fixed at creation",
    description:
      "License terms are fixed when the asset is created. To offer different terms, the owner creates a new version with its own license, and the original terms stay on record.",
    hue: "purple" as const,
  },
  {
    title: "Evidence and the law",
    description: (
      <>
        The record is evidence of who declared the work and when. Disputes are settled under the law of each country, as they are for copyright today. Medialane
        follows the Berne Convention and the WIPO Copyright Treaty, and runs a DMCA procedure for its own interface at{" "}
        <a href="mailto:dmca@medialane.io" className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4">
          dmca@medialane.io
        </a>
        . Formal copyright registration and legal advice are outside Medialane&apos;s services.
      </>
    ),
    hue: "rose" as const,
  },
  {
    title: "Mediolano",
    description:
      "Registration runs on Mediolano, an independent registration protocol aligned with the Berne Convention that charges no fee. Mediolano is separate from Medialane's commercial services.",
    hue: "orange" as const,
  },
];

export default async function IpProtectionPage() {
  const record = await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId);

  return (
    <Page>
      <DarkBand
        heading="h1"
        hue="rose"
        title={title}
        description={
          <>
            <p>{description}</p>
            <p>A Medialane record adds evidence of authorship to copyright: who created the work and when, timestamped when the asset is created.</p>
          </>
        }
        aside={typeof record === "string" ? undefined : <RecordCard record={record} />}
      />

      <Wide className="space-y-12">
        <Heading title={`Copyright in the ${BERNE_COUNTRIES} countries of the Berne Convention`} />
        <ul className="grid gap-10 md:grid-cols-3">
          {BERNE.map((item) => (
            <li key={item.title} style={{ "--h": `var(--brand-${item.hue})` } as CSSProperties} className="space-y-3 border-t-2 border-[hsl(var(--h))] pt-6">
              <h3 className="font-display text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.description}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          <Heading title="The record and the law" />
          <DotList items={RECORD} />
        </div>
      </Wide>

      <Wide>
        <section className="panel space-y-8 p-6 sm:p-10 lg:p-14">
          <Heading title="Check a record">Paste the link of an asset on medialane.io to read its creator, license and AI policy.</Heading>
          <LookupForm />
        </section>
      </Wide>
    </Page>
  );
}
