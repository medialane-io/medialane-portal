import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Heading, Text, TextLink } from "@/components/site/content";
import { RecordCheck } from "@/components/site/lookup-form";
import { Band, NextStep, Page, PhotoSplit, Questions, Wide } from "@/components/site/visuals";
import { AuthorshipCertificate, BerneTimeline } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "IP protection";
const description = "A public, dated record that can be presented as evidence of authorship.";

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
  { label: "Covers", value: "Literary, scientific and artistic works in any form, including writing, music, photographs, film and architecture" },
  { label: "Minimum term", value: "The author's life plus 50 years. Many countries protect works longer, often life plus 70 years" },
  { label: "Moral rights", value: "The author can claim authorship and object to changes that harm their honor or reputation" },
];

const BERNE_PRINCIPLES = [
  {
    title: "Automatic protection",
    description: "Copyright applies from the moment a work is created and fixed.",
  },
  {
    title: "Equal treatment",
    description: "A member country gives works from other members the protection it gives to works by its own citizens.",
  },
  {
    title: "Independent protection",
    description: "Protection in each country is determined by the law of that country.",
  },
];

const USES = [
  { title: "Photographers and illustrators", description: "A dated record of a picture before it circulates online." },
  { title: "Musicians and producers", description: "A dated record of compositions and demos before release." },
  { title: "Writers and publishers", description: "A record of manuscripts and scripts before they are shared with editors." },
  { title: "Agencies and studios", description: "A record of the creator and license of work delivered to a client." },
  { title: "Archives and institutions", description: "A record of origin and terms for the items of a collection." },
  { title: "Researchers", description: "A dated record of papers and findings before publication." },
];

const RECORD: { title: string; description: ReactNode }[] = [
  {
    title: "Decentralized records",
    description: "The record is kept on a public blockchain and on decentralized storage, and remains readable independently of Medialane.",
  },
  {
    title: "Terms fixed at creation",
    description:
      "License terms are set at registration. The owner can offer different terms by registering a new version, and the original stays on record.",
  },
  {
    title: "Copyright notices",
    description: (
      <>
        Copyright notices about content on Medialane are received at{" "}
        <a href="mailto:dmca@medialane.io" className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4">
          dmca@medialane.io
        </a>
        .
      </>
    ),
  },
  {
    title: "Record lookup",
    description: "The record of an asset is open to the public on the lookup page.",
  },
];

const QUESTIONS = [
  {
    question: "How is a record checked?",
    answer: (
      <p>
        The <TextLink href="/lookup">asset lookup</TextLink> shows the record from the link of an asset. The API returns the same information.
      </p>
    ),
  },
  {
    question: "What does registration cost?",
    answer: (
      <p>
        Registration runs on Mediolano, an independent protocol aligned with the Berne Convention and free to use. Launchpad and API services are paid with credits, at $0.01 each. The price of each step is on <TextLink href="/pricing">Pricing</TextLink>.
      </p>
    ),
  },
];

export default function IpProtectionPage() {
  return (
    <Page>
      <Band heading="h1" hue="rose" title={title} description={<p>{description}</p>} aside={<AuthorshipCertificate />} actions={[{ label: "Look up an asset", href: "/lookup" }, { label: "Register a catalog", href: "/launchpad/data-tokenization" }]} />

      <Wide className="space-y-16">
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="space-y-6">
            <Heading title="The Berne Convention" />
            <Text>
              <p>
                The Berne Convention for the Protection of Literary and Artistic Works is the international treaty behind copyright in most of the world. It
                sets the rules member countries follow when they protect creative work, including works by authors from other countries.
              </p>
              <p>
                Under the convention, copyright exists from the moment a work is created, in the {BERNE_COUNTRIES} member countries.
              </p>
            </Text>
          </div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {BERNE_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-foreground/55">{fact.label}</dt>
                <dd className="mt-1 text-pretty text-[0.9375rem] font-medium leading-relaxed text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <BerneTimeline />
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Core principles" />
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {BERNE_PRINCIPLES.map((principle) => (
            <section key={principle.title} className="space-y-3">
              <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-foreground">{principle.title}</h3>
              <p className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/70">{principle.description}</p>
            </section>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <PhotoSplit image="/img/creators-ip.webp">
          <Heading title="The value of a record">
            A dated public record shows who registered a work and when. Creators can share it with clients, publishers and partners.
          </Heading>
        </PhotoSplit>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Sectors">Examples of uses for an authorship record.</Heading>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map((use) => (
            <div key={use.title}>
              <dt className="font-display text-lg font-semibold text-[hsl(var(--brand-rose))]">{use.title}</dt>
              <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{use.description}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="About the record" />
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {RECORD.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-xl font-semibold text-foreground">{item.title}</dt>
              <dd className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <Wide>
        <RecordCheck />
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Catalog registration"
        description="Catalogs can be registered on the Launchpad, or from an existing product through the API."
        actions={[
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
          { label: "Explore the API", href: "/developers" },
        ]}
      />
    </Page>
  );
}
