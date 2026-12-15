import type { Metadata } from "next";
import { Fragment } from "react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, Photo, Questions, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DatasetGrid, PolicySpectrum } from "./visuals";

const title = "Data for AI training";
const description =
  "Rights holders decide whether AI may use their work. AI teams get training data whose origin, license and permissions are documented item by item.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const SIDES: { title: string; image: string; tone: string; points: string[]; who: string[] }[] = [
  {
    title: "For rights holders",
    image: "/img/healthcare-data-registration-protection.webp",
    tone: "text-[hsl(var(--brand-blue))]",
    who: ["Publishers", "Media archives", "Photo and stock libraries", "Music catalogs", "Research institutions"],
    points: [
      "State an AI policy on every work, or on a whole collection at once.",
      "Keep a public, timestamped record of what was allowed and when.",
      "Offer catalogs for training on their own terms, and sell licenses directly.",
      "Receive payment for licenses straight to the owner's wallet.",
    ],
  },
  {
    title: "For AI teams",
    image: "/img/ai-datacenter.webp",
    tone: "text-[hsl(var(--brand-purple))]",
    who: ["AI labs", "Model builders", "Data pipeline teams", "AI agent builders"],
    points: [
      "Read the creator, date, license and AI policy of every item before using it.",
      "Search for works by their terms, and leave out anything not allowed.",
      "Keep documented provenance for each item in a training set.",
      "Buy licenses for restricted works, with the agreement on record.",
    ],
  },
];
const ACCESS: { name: string; href: string; text: string }[] = [
  { name: "Data Tokenization", href: "/launchpad/data-tokenization", text: "Turns a whole catalog or dataset into digital assets in one operation, with one license and AI policy for the batch." },
  { name: "API and SDK", href: "/developers", text: "Search works by license and AI policy, and filter training sets inside existing data pipelines." },
  { name: "AI agents", href: "/agents", text: "Agents read terms, pay per call with their own credits and buy licenses without a human in the loop." },
];

const QUESTIONS = [
  {
    question: "Does an AI policy stop a work from being scraped?",
    answer: (
      <p>
        No technology can stop a public file from being copied. The policy is a public, timestamped statement of what the owner allowed, which AI teams can check
        before training and which serves as evidence of the terms if they are ignored.
      </p>
    ),
  },
  {
    question: "Can one policy cover a whole catalog?",
    answer: (
      <p>
        Yes. A policy can be set per work or for a collection, and <TextLink href="/launchpad/data-tokenization">Data Tokenization</TextLink> registers a whole
        catalog under one license and one AI policy.
      </p>
    ),
  },
  {
    question: "Can the policy be changed later?",
    answer: <p>The policy is fixed once the work is registered. To offer different terms, the owner registers a new version, and the original stays on record.</p>,
  },
  {
    question: "Can AI teams read the information through software?",
    answer: (
      <p>
        Yes, through the public API, paid per call with credits. AI agents can sign in and pay for calls on their own, as described on{" "}
        <TextLink href="/agents">AI agents</TextLink>.
      </p>
    ),
  },
];

export default function AiDataPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<DatasetGrid />} />

      <Wide>
        <div className="max-w-3xl space-y-5 text-pretty text-[1.1875rem] leading-relaxed text-foreground/75 [&_strong]:font-semibold [&_strong]:text-foreground">
          <p>
            AI models learn from enormous amounts of text, images, audio and video, usually collected without knowing who made each item or whether its use was
            allowed. Rights holders lose control of their work, and AI companies carry the legal and reputational risk.
          </p>
          <p>
            <strong>With an AI policy on every item, both sides see the terms before training starts.</strong> Rights holders set them once, and AI teams read
            them through software, item by item.
          </p>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="AI policies">Every registered work carries a single AI policy, alongside its license.</Heading>
        <PolicySpectrum />
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Rights holders and AI teams">The same record serves the people who own the data and the people who train on it.</Heading>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_0.375rem_minmax(0,1fr)] md:gap-12">
          {SIDES.map((side, index) => (
            <Fragment key={side.title}>
              {index === 1 ? <span aria-hidden className="hidden rounded-full bg-gradient-to-b from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-purple))] md:block" /> : null}
              <section className={index === 0 ? "md:text-right" : ""}>
                <Photo image={side.image} className="mb-8 aspect-[3/2]" />
                <h3 className={`font-display text-[1.75rem] font-semibold ${side.tone}`}>{side.title}</h3>
                <ul className="mt-5 space-y-3">
                  {side.points.map((point) => (
                    <li key={point} className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/75">
                      {point}
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 flex flex-wrap gap-2 ${index === 0 ? "md:justify-end" : ""}`}>
                  {side.who.map((name) => (
                    <span key={name} className="rounded-full bg-foreground/[0.05] px-3 py-1 text-sm font-medium text-foreground/75">
                      {name}
                    </span>
                  ))}
                </p>
              </section>
            </Fragment>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Data access" />
        <ul className="space-y-3">
          {ACCESS.map((item) => (
            <li key={item.name} className="grid gap-2 rounded-[1.5rem] bg-foreground/[0.035] px-7 py-6 md:grid-cols-[16rem_minmax(0,1fr)] md:items-center md:gap-10">
              <TextLink href={item.href} className="font-display text-xl font-semibold text-foreground">
                {item.name}
              </TextLink>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Put AI terms on record"
        description="Register a dataset on the Launchpad, or talk to the team about licensing a catalog for AI training."
        actions={[
          { label: "Register a dataset", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
