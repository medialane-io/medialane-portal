import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BookOpen, Camera, Database, FileCheck, Globe, Landmark, Music, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { Heading, Text, TextLink } from "@/components/site/content";
import { RecordCheck } from "@/components/site/lookup-form";
import { Band, IconCard, NextStep, Page, Questions, RecordCard, UseCases, Wide, type Hue } from "@/components/site/visuals";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { assetRecord } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

const title = "IP protection";
const description = "A Medialane record is timestamped evidence of who created a work and when, and anyone can check it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ip-protection"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const BERNE_FACTS: { label: string; value: string }[] = [
  { label: "Adopted", value: "1886, in Bern, Switzerland" },
  { label: "Administered by", value: "WIPO, the World Intellectual Property Organization" },
  { label: "Members", value: `${BERNE_COUNTRIES} countries` },
  { label: "Covers", value: "Literary, scientific and artistic works in any form: writing, music, images, photographs, film, choreography, architecture and more" },
  { label: "Minimum term", value: "The author's life plus 50 years. Many countries protect works longer, often life plus 70 years" },
  { label: "Moral rights", value: "The author can claim authorship and object to changes that harm their honor or reputation" },
];

const BERNE_PRINCIPLES = [
  {
    icon: ShieldCheck,
    hue: "rose" as const,
    title: "Automatic protection",
    description: "Copyright applies from the moment a work is created and fixed. No registration, notice or fee is needed for the work to be protected.",
  },
  {
    icon: Globe,
    hue: "purple" as const,
    title: "Equal treatment",
    description: "Each member country protects works from the other members as it protects works by its own citizens, under its own copyright law.",
  },
  {
    icon: Scale,
    hue: "blue" as const,
    title: "Independent protection",
    description: "Protection in one country does not depend on protection in the work's country of origin, or in any other member.",
  },
];

const USES = [
  { icon: Camera, hue: "blue" as const, title: "Photographers and illustrators", description: "Prove a picture was theirs, and when, before it circulates online without credit." },
  { icon: Music, hue: "purple" as const, title: "Musicians and producers", description: "Record compositions and recordings before release, demos included, with the date fixed." },
  { icon: BookOpen, hue: "maeve" as const, title: "Writers and publishers", description: "Put manuscripts, articles and scripts on record when they are shared with editors or studios." },
  { icon: FileCheck, hue: "rose" as const, title: "Agencies and studios", description: "Document who created each deliverable for a client, and under which license it was handed over." },
  { icon: Landmark, hue: "orange" as const, title: "Archives and institutions", description: "Give every item of a collection a verifiable record of origin and terms." },
  { icon: Database, hue: "blue" as const, title: "Data owners", description: "Establish ownership of datasets before they are licensed, shared or offered for AI training." },
];

const RECORD: { icon: LucideIcon; hue: Hue; title: string; description: ReactNode }[] = [
  {
    icon: Globe,
    title: "A record on a public network",
    description: "The record is stored on a public blockchain and on decentralized storage. It stays valid and readable if the platform stops operating.",
    hue: "blue" as const,
  },
  {
    icon: ShieldCheck,
    title: "Terms fixed at creation",
    description:
      "License terms are fixed when the asset is created. To offer different terms, the owner creates a new version with its own license, and the original terms stay on record.",
    hue: "purple" as const,
  },
  {
    icon: Scale,
    title: "Evidence and the law",
    description: (
      <>
        The record is evidence of who declared the work and when. Disputes are settled under the law of each country, as they are for copyright today. The platform
        follows the Berne Convention and the WIPO Copyright Treaty, and runs a DMCA procedure for its own interface at{" "}
        <a href="mailto:dmca@medialane.io" className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4">
          dmca@medialane.io
        </a>
        . Formal copyright registration and legal advice are outside its services.
      </>
    ),
    hue: "rose" as const,
  },
  {
    icon: Landmark,
    title: "Mediolano",
    description:
      "Registration runs on Mediolano, an independent registration protocol aligned with the Berne Convention that charges no fee. Mediolano is separate from the platform's commercial services.",
    hue: "orange" as const,
  },
];

const QUESTIONS = [
  {
    question: "Is a Medialane record a copyright registration?",
    answer: (
      <p>
        No. Copyright already exists from the moment a work is created. A Medialane record is evidence of who declared the work and when, not a filing with a
        national copyright office. Where a country requires registration, for example before a lawsuit, that step is still needed.
      </p>
    ),
  },
  {
    question: "Would the record hold up in a dispute?",
    answer: (
      <p>
        It is timestamped by a public blockchain, cannot be altered and can be checked by anyone, which makes it strong evidence of authorship and date. How
        evidence is weighed is decided under the law of each country. For legal matters, consult an intellectual property lawyer.
      </p>
    ),
  },
  {
    question: "Who can check a record?",
    answer: (
      <p>
        Anyone, without an account. Paste the link of an asset into the <TextLink href="/lookup">asset lookup</TextLink>, or read it through the API.
      </p>
    ),
  },
  {
    question: "What does registration cost?",
    answer: <p>Registration runs on Mediolano, an independent protocol that charges no fee. Launchpad and API services are paid with credits.</p>,
  },
];

export default async function IpProtectionPage() {
  const record = await assetRecord(EXAMPLE_ASSET.contract, EXAMPLE_ASSET.tokenId);

  return (
    <Page>
      <Band
        heading="h1"
        hue="rose"
        title={title}
        description={<p>{description}</p>}
        aside={typeof record === "string" ? undefined : <RecordCard record={record} />}
      />

      <Wide>
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="space-y-6">
            <Heading title="What the Berne Convention is" />
            <Text>
              <p>
                The Berne Convention for the Protection of Literary and Artistic Works is the international treaty behind copyright in most of the world.
                It sets the rules member countries follow when they protect creative work, including works by authors from other countries.
              </p>
              <p>
                Its central idea is that creators should not have to register or file anything to own the rights to their work. Copyright exists as soon as
                the work does, in all {BERNE_COUNTRIES} member countries at once.
              </p>
            </Text>
          </div>
          <dl className="surface p-7 sm:p-8">
            {BERNE_FACTS.map((fact, index) => (
              <div key={fact.label} className={`grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6 ${index === 0 ? "" : "mt-5"}`}>
                <dt className="text-[0.9375rem] font-medium text-foreground">{fact.label}</dt>
                <dd className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Its three principles" />
        <div className="grid gap-5 md:grid-cols-3">
          {BERNE_PRINCIPLES.map((item) => (
            <IconCard key={item.title} {...item} />
          ))}
        </div>
      </Wide>

      <Band
        title="Why a record still matters"
        hue="blue"
        description={
          <>
            <p>
              Copyright is automatic, but proving it is not. When a work is copied or its authorship is disputed, the creator has to show that they made it,
              and when. Without evidence, that comes down to drafts, emails and file dates that are easy to question.
            </p>
            <p>
              A Medialane record is that evidence, made at the moment of registration: the work&apos;s author, its creation date and its license, stored on a
              public network where anyone can check them and no one can change them afterwards.
            </p>
            <p>
              Some countries add their own steps. In the United States, for example, a US work must be registered with the Copyright Office before its owner
              can sue for infringement. A Medialane record does not replace those national procedures.
            </p>
          </>
        }
      />

      <UseCases title="When a record helps" description="Anyone who creates, commissions or holds creative work and data." items={USES} />

      <Wide className="space-y-10">
        <Heading title="The record and the law" />
        <div className="grid gap-5 md:grid-cols-2">
          {RECORD.map((item) => (
            <IconCard key={item.title} icon={item.icon} hue={item.hue} title={item.title} description={item.description} />
          ))}
        </div>
      </Wide>

      <Wide>
        <RecordCheck />
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Put authorship on record"
        description="Register a work on medialane.io in minutes, or a whole catalog on the Launchpad."
        actions={[
          { label: "Register a work", href: CONSUMER_APP_URL },
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
        ]}
      />
    </Page>
  );
}
