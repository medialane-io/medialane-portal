import type { Metadata } from "next";
import { Boxes, Camera, Code, Database, FileText, Landmark, Layers, MonitorSmartphone, Music, Newspaper } from "lucide-react";
import { Heading, Text, TextLink } from "@/components/site/content";
import { AsideHeader, IconCard, NextStep, Page, PlainTerms, Questions, RecordCard, Steps, UseCases, Wide } from "@/components/site/visuals";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Tokenization";
const description =
  "Register any work or dataset as a digital asset: a permanent, public record of who created it, when and on what terms, which its owner can license and sell.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/tokenization"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const USES = [
  { icon: Camera, hue: "blue" as const, title: "Photographers and agencies", description: "Register a portfolio with the license of each image, and sell editions or reuse rights." },
  { icon: Newspaper, hue: "purple" as const, title: "Publishers", description: "Register articles and posts as they are published, with the WordPress plugin or the API." },
  { icon: Music, hue: "maeve" as const, title: "Labels and musicians", description: "Register tracks and albums, and release them as limited editions with a royalty on resale." },
  { icon: Landmark, hue: "rose" as const, title: "Archives and museums", description: "Register an entire collection at once, with a permanent record for every object, image and document." },
  { icon: Database, hue: "orange" as const, title: "Data owners", description: "Register datasets with an AI policy, so anyone training on them knows the origin and the permissions." },
  { icon: Boxes, hue: "blue" as const, title: "Software and 3D", description: "Register code, 3D models and other digital files with an open-source or custom license." },
];

const STEPS = [
  { title: "Upload the work", description: "Add the file, a title and a description. Any file type works: image, audio, video, document, model or dataset." },
  { title: "Set the terms", description: "Choose the license, whether AI may use the work, the territory and the royalty on resales." },
  { title: "Create the asset", description: "The asset is created in the owner's wallet, and its record is stored on decentralized storage." },
  { title: "Share, license or sell", description: "Show it anywhere, sell it on the marketplace, or let others license it. Anyone can verify the record." },
];

const RECORD_FIELDS = [
  { label: "Title and description", value: "What the work is." },
  { label: "File", value: "The work itself, stored at an address derived from its content." },
  { label: "Creator", value: "The account that registered it." },
  { label: "Date", value: "When it was registered, recorded by the blockchain." },
  { label: "License", value: "Commercial use, adaptations, credit and territory." },
  { label: "AI policy", value: "Allowed, Training Only or Not Allowed." },
  { label: "Royalty", value: "The creator's share of every resale through the marketplace." },
];

const QUESTIONS = [
  {
    question: "Is technical knowledge required?",
    answer: (
      <p>
        No. On <TextLink href={CONSUMER_APP_URL}>medialane.io</TextLink> sign-in takes an email address and a wallet is created automatically. Teams that register at scale
        use the Launchpad or the API.
      </p>
    ),
  },
  {
    question: "Does Medialane own the works or the assets?",
    answer: <p>No. Each asset is created directly in the owner&apos;s wallet, inside a collection the owner controls. Medialane never holds assets or payments.</p>,
  },
  {
    question: "What happens if Medialane stops operating?",
    answer: (
      <p>
        The assets remain with their owners. The records live on a public blockchain and on decentralized storage, and they follow open standards, so other marketplaces and
        wallets keep showing them.
      </p>
    ),
  },
  {
    question: "Can a license be changed later?",
    answer: (
      <p>
        The terms are fixed when the asset is created, which is what makes the record trustworthy. To offer different terms, the owner creates a new version with its
        own license, and the original stays on record.
      </p>
    ),
  },
  {
    question: "What does it cost?",
    answer: (
      <p>
        The Launchpad and the API are paid with credits, at $0.01 each, and the price of every step is on <TextLink href="/pricing">Pricing</TextLink>. The
        total is always shown before payment.
      </p>
    ),
  },
];

export default async function TokenizationPage() {
  const record = await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId);

  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Register a work", href: CONSUMER_APP_URL },
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
        ]}
        aside={
          typeof record === "string" ? (
            <IconCard icon={Layers} hue="blue" title="A permanent record" description="Title, file, creator, date, license and AI policy, fixed at creation." />
          ) : (
            <RecordCard record={record} />
          )
        }
      />

      <PlainTerms title="What tokenization means">
        <p>
          Tokenizing a work means creating a <strong>digital asset</strong> for it: an entry on a public blockchain that records the work&apos;s title, file,
          creator, date and license. It works like a title deed for creative work.
        </p>
        <p>
          Because the record is public and cannot be changed, anyone can check who created the work and what they allow. Because the asset can be owned and
          transferred, the work can be sold or licensed like any other property, with its terms always attached.
        </p>
      </PlainTerms>

      <UseCases title="What people register" items={USES} />

      <Wide className="space-y-10">
        <Heading title="How it works">The same four steps on medialane.io, on the Launchpad and through the API.</Heading>
        <Steps steps={STEPS} />
      </Wide>

      <Wide>
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="space-y-5">
            <Heading title="What the record holds" />
            <Text>
              <p>
                Every asset carries the same record, written once at creation.
                {typeof record === "string" ? null : ` The card at the top of this page is the live record of the photograph ${EXAMPLE_ASSET.name}.`} Anyone can
                read any record on the <TextLink href="/lookup">asset lookup</TextLink>.
              </p>
            </Text>
          </div>
          <dl className="surface p-7 sm:p-8">
            {RECORD_FIELDS.map((field, index) => (
              <div key={field.label} className={`grid gap-1 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 ${index === 0 ? "" : "mt-4"}`}>
                <dt className="text-[0.9375rem] font-medium text-foreground">{field.label}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-foreground/70">{field.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Ways to register">Each route suits a different volume and workflow.</Heading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={MonitorSmartphone} hue="blue" title="medialane.io" href={CONSUMER_APP_URL} description="Single works, collections, limited editions and remixes, from a browser." />
          <IconCard
            icon={Layers}
            hue="purple"
            title="Data Tokenization"
            href="/launchpad/data-tokenization"
            description="Whole catalogs and datasets turned into digital assets at once, each item with its own record and terms."
          />
          <IconCard icon={Code} hue="maeve" title="API and SDK" href="/developers" description="Any kind of asset, created from an existing system or product." />
          <IconCard icon={FileText} hue="orange" title="WordPress plugin" description="Tokenize & Protect registers every published post as a digital asset owned by its author, with its title, date, categories, license and AI policy on record." />
        </div>
      </Wide>

      <Wide>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="surface space-y-5 p-7 sm:p-10">
            <Heading title="Works everywhere" />
            <Text>
              <p>
                Assets follow open standards (ERC-721 for unique works, ERC-1155 for editions) and the metadata format marketplaces already read. Other
                marketplaces, wallets and explorers display them, and they stay readable if Medialane stops operating.
              </p>
            </Text>
          </div>
          <div className="surface space-y-5 p-7 sm:p-10">
            <Heading title="Owned, never held" />
            <Text>
              <p>
                Each asset is created in its owner&apos;s wallet, inside a collection the owner controls. Medialane never holds it. The owner decides when to
                sell it, license it or keep it.
              </p>
            </Text>
          </div>
        </div>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Register the first work"
        description="Start with a single work on medialane.io, or register a full catalog on the Launchpad."
        actions={[
          { label: "Register a work", href: CONSUMER_APP_URL },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
